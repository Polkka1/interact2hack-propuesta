import { collection, getDocs } from 'firebase/firestore';
import { useCallback, useEffect, useState } from 'react';

import { obtenerDb } from '@/servicios/firebase';
import { useConexion } from './useConexion';

export type EstadoDatos = 'cargando' | 'listo' | 'error' | 'sinConexion' | 'noExiste';

export type ConId<T> = T & { id: string };

export function estadoPorError(error: unknown): EstadoDatos {
  return (error as { code?: string })?.code === 'unavailable' ? 'sinConexion' : 'error';
}

/**
 * Lee una colección completa con sus estados (cargando, listo, error, sin conexión). Sin conexión no devuelve
 * datos guardados (PRD S8) y vuelve a cargar sola cuando regresa la conexión.
 */
export function useColeccion<T>(nombre: string) {
  const { conectado } = useConexion();
  const [estado, setEstado] = useState<EstadoDatos>('cargando');
  const [datos, setDatos] = useState<ConId<T>[]>([]);
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    if (!conectado) {
      setEstado('sinConexion');
      setDatos([]);
      return;
    }
    let vigente = true;
    setEstado('cargando');
    getDocs(collection(obtenerDb(), nombre))
      .then((resultado) => {
        if (!vigente) return;
        setDatos(resultado.docs.map((d) => ({ ...(d.data() as T), id: d.id })));
        setEstado('listo');
      })
      .catch((error) => vigente && setEstado(estadoPorError(error)));
    return () => {
      vigente = false;
    };
  }, [nombre, conectado, intento]);

  const reintentar = useCallback(() => setIntento((n) => n + 1), []);
  return { estado, datos, reintentar };
}
