import { doc, getDoc } from 'firebase/firestore';
import { useCallback, useEffect, useState } from 'react';

import { obtenerDb } from '@/servicios/firebase';
import { estadoPorError, type ConId, type EstadoDatos } from './useColeccion';
import { useConexion } from './useConexion';

/** Lee un documento. Si no existe, el estado es «noExiste». */
export function useDocumento<T>(coleccion: string, id: string | undefined) {
  const { conectado } = useConexion();
  const [estado, setEstado] = useState<EstadoDatos>('cargando');
  const [dato, setDato] = useState<ConId<T> | null>(null);
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    if (!conectado) {
      setEstado('sinConexion');
      setDato(null);
      return;
    }
    if (!id) {
      setEstado('noExiste');
      return;
    }
    let vigente = true;
    setEstado('cargando');
    getDoc(doc(obtenerDb(), coleccion, id))
      .then((resultado) => {
        if (!vigente) return;
        if (!resultado.exists()) {
          setEstado('noExiste');
          return;
        }
        setDato({ ...(resultado.data() as T), id: resultado.id });
        setEstado('listo');
      })
      .catch((error) => vigente && setEstado(estadoPorError(error)));
    return () => {
      vigente = false;
    };
  }, [coleccion, id, conectado, intento]);

  const reintentar = useCallback(() => setIntento((n) => n + 1), []);
  return { estado, dato, reintentar };
}
