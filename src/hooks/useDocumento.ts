import { doc, getDoc } from 'firebase/firestore';
import { useCallback, useEffect, useState } from 'react';

import { escucharCambios } from '@/servicios/cambios';
import { obtenerDb } from '@/servicios/firebase';
import { claveColeccion, claveDocumento, guardar, leerGuardado } from '@/servicios/guardado';
import { estadoPorError, type ConId, type EstadoDatos } from './useColeccion';
import { useConexion } from './useConexion';

/** Lo último guardado del documento, o el mismo documento dentro de la colección guardada. */
async function buscarGuardado<T>(coleccion: string, id: string) {
  const propio = await leerGuardado<ConId<T>>(claveDocumento(coleccion, id));
  if (propio) return propio;
  const lista = await leerGuardado<ConId<T>[]>(claveColeccion(coleccion));
  const enLista = lista?.datos.find((d) => d.id === id);
  return lista && enLista ? { datos: enLista, guardado: lista.guardado } : null;
}

/**
 * Lee un documento. Si no existe, el estado es «noExiste». Sin conexión hace lo mismo que `useColeccion`
 * (HT.1), pero lo guarda solo en memoria: el perfil nunca se escribe en el teléfono (PRD D4).
 */
export function useDocumento<T>(coleccion: string, id: string | undefined) {
  const { conectado } = useConexion();
  const [estado, setEstado] = useState<EstadoDatos>('cargando');
  const [dato, setDato] = useState<ConId<T> | null>(null);
  const [guardado, setGuardado] = useState<string | null>(null);
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    if (!id) {
      setEstado('noExiste');
      return;
    }
    let vigente = true;

    const usarGuardado = async () => {
      const previo = await buscarGuardado<T>(coleccion, id);
      if (!vigente) return;
      if (previo) {
        setDato(previo.datos);
        setGuardado(previo.guardado);
        setEstado('listo');
      } else {
        setDato(null);
        setGuardado(null);
        setEstado('sinConexion');
      }
    };

    if (!conectado) {
      void usarGuardado();
      return () => {
        vigente = false;
      };
    }

    setEstado((actual) => (actual === 'listo' ? actual : 'cargando'));
    getDoc(doc(obtenerDb(), coleccion, id))
      .then((resultado) => {
        if (!vigente) return;
        if (resultado.metadata.fromCache) {
          void usarGuardado();
          return;
        }
        if (!resultado.exists()) {
          if (__DEV__) console.warn(`[useDocumento] ${coleccion}/${id} no existe en Firestore`);
          setDato(null);
          setGuardado(null);
          setEstado('noExiste');
          return;
        }
        const nuevo = { ...(resultado.data() as T), id: resultado.id };
        guardar(claveDocumento(coleccion, id), nuevo);
        setDato(nuevo);
        setGuardado(null);
        setEstado('listo');
      })
      .catch((error) => {
        if (!vigente) return;
        if (__DEV__) console.warn(`[useDocumento] ${coleccion}/${id}: ${(error as { code?: string })?.code ?? error}`);
        const siguiente = estadoPorError(error);
        if (siguiente === 'sinConexion') void usarGuardado();
        else setEstado(siguiente);
      });
    return () => {
      vigente = false;
    };
  }, [coleccion, id, conectado, intento]);

  // H7.2: cuando la cuenta admin guarda este documento, se vuelve a leer. Si lo borra, la pantalla ya está volviendo a
  // la lista: no se lee otra vez para no mostrar un instante «No encontramos este reto».
  useEffect(
    () =>
      escucharCambios((cambio) => cambio.coleccion === coleccion && cambio.id === id && !cambio.borrado && setIntento((n) => n + 1)),
    [coleccion, id],
  );

  const reintentar = useCallback(() => setIntento((n) => n + 1), []);
  return { estado, dato, reintentar, guardado };
}
