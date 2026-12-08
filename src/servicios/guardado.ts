import AsyncStorage from '@react-native-async-storage/async-storage';

/** Lo último que cargó una sección y cuándo (HT.1, PRD S8). `guardado` es una fecha ISO. */
export type Guardado<T> = { datos: T; guardado: string };

const PREFIJO = 'guardado:';
const memoria = new Map<string, Guardado<unknown>>();

export const claveColeccion = (nombre: string) => `coleccion:${nombre}`;
export const claveDocumento = (coleccion: string, id: string) => `documento:${coleccion}/${id}`;

/**
 * Guarda una carga correcta. Siempre en memoria para la sesión; con `persistir`, también en el teléfono
 * (AsyncStorage) para que siga ahí al volver a abrir la app. Solo se persiste contenido público (agenda,
 * retos): el perfil nunca se escribe en el teléfono (PRD D4).
 */
export function guardar<T>(clave: string, datos: T, { persistir = false } = {}): Guardado<T> {
  const valor = { datos, guardado: new Date().toISOString() };
  memoria.set(clave, valor);
  if (persistir) {
    AsyncStorage.setItem(PREFIJO + clave, JSON.stringify(valor)).catch(() => {
      // Si el teléfono no deja guardar, la app sigue igual: solo no habrá copia al reabrir.
    });
  }
  return valor;
}

/** Lo último guardado con esa clave, primero en memoria y después en el teléfono; `null` si no hay nada. */
export async function leerGuardado<T>(clave: string): Promise<Guardado<T> | null> {
  const enMemoria = memoria.get(clave);
  if (enMemoria) return enMemoria as Guardado<T>;
  try {
    const texto = await AsyncStorage.getItem(PREFIJO + clave);
    if (!texto) return null;
    const valor = JSON.parse(texto) as Guardado<T>;
    memoria.set(clave, valor);
    return valor;
  } catch {
    return null;
  }
}

/** Al cerrar sesión se borra lo guardado en memoria (incluido el perfil). Lo público del teléfono se queda. */
export function borrarGuardadosDeSesion() {
  memoria.clear();
}
