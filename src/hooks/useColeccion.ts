import { collection, getDocs } from 'firebase/firestore';
import { useCallback, useEffect, useState } from 'react';

import { escucharCambios } from '@/servicios/cambios';
import { obtenerDb } from '@/servicios/firebase';
import { claveColeccion, guardar, leerGuardado } from '@/servicios/guardado';
import { useConexion } from './useConexion';

export type EstadoDatos = 'cargando' | 'listo' | 'error' | 'sinConexion' | 'noExiste';

export type ConId<T> = T & { id: string };

export function estadoPorError(error: unknown): EstadoDatos {
  return (error as { code?: string })?.code === 'unavailable' ? 'sinConexion' : 'error';
}

/**
 * Lee una colección completa con sus estados (cargando, listo, error, sin conexión) y guarda cada carga en el
 * teléfono (HT.1, PRD S8). Sin conexión devuelve lo último guardado con `guardado` = la fecha de esos datos;
 * si no hay nada guardado, el estado es `sinConexion`. Vuelve a cargar sola cuando regresa la conexión.
 */
export function useColeccion<T>(nombre: string) {
  const { conectado } = useConexion();
  const [estado, setEstado] = useState<EstadoDatos>('cargando');
  const [datos, setDatos] = useState<ConId<T>[]>([]);
  const [guardado, setGuardado] = useState<string | null>(null);
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    const clave = claveColeccion(nombre);
    let vigente = true;

    const usarGuardado = async () => {
      const previo = await leerGuardado<ConId<T>[]>(clave);
      if (!vigente) return;
      if (previo) {
        setDatos(previo.datos);
        setGuardado(previo.guardado);
        setEstado('listo');
      } else {
        setDatos([]);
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

    // Si ya hay datos en pantalla, se quedan mientras se actualizan.
    setEstado((actual) => (actual === 'listo' ? actual : 'cargando'));
    getDocs(collection(obtenerDb(), nombre))
      .then((resultado) => {
        if (!vigente) return;
        // Firestore responde desde su caché cuando no llega al servidor: eso no son datos al día.
        if (resultado.metadata.fromCache) {
          void usarGuardado();
          return;
        }
        const nuevos = resultado.docs.map((d) => ({ ...(d.data() as T), id: d.id }));
        guardar(clave, nuevos, { persistir: true });
        setDatos(nuevos);
        setGuardado(null);
        setEstado('listo');
      })
      .catch((error) => {
        if (!vigente) return;
        const siguiente = estadoPorError(error);
        if (siguiente === 'sinConexion') void usarGuardado();
        else setEstado(siguiente);
      });
    return () => {
      vigente = false;
    };
  }, [nombre, conectado, intento]);

  // H7.1, H7.2: cuando la cuenta admin guarda o borra en esta colección, se vuelve a leer.
  useEffect(() => escucharCambios((cambio) => cambio.coleccion === nombre && setIntento((n) => n + 1)), [nombre]);

  const reintentar = useCallback(() => setIntento((n) => n + 1), []);
  return { estado, datos, reintentar, guardado };
}
