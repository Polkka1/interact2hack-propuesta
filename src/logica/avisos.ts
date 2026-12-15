/**
 * Avisos de la organización (PRD S2). En el prototipo solo existen los avisos de prueba de HT.4 (S19): viven en
 * el teléfono, no en Firestore.
 */
export type Aviso = {
  id: string;
  titulo: string;
  mensaje: string;
  /** Momento de publicación, texto ISO. */
  publicado: string;
  leido: boolean;
  esPrueba: boolean;
};

/**
 * Aviso de prueba número `numero`, publicado `ahora`. Desde el segundo, el título lleva su número para que se
 * distingan en la lista y en las notificaciones: «Aviso de prueba 2».
 */
export function crearAvisoPrueba(ahora: Date, numero: number, textos: { titulo: string; mensaje: string }): Aviso {
  return {
    id: `prueba-${numero}`,
    titulo: numero > 1 ? `${textos.titulo} ${numero}` : textos.titulo,
    mensaje: textos.mensaje,
    publicado: ahora.toISOString(),
    leido: false,
    esPrueba: true,
  };
}

/** El más reciente primero (S2). No cambia la lista original. */
export function ordenarAvisos<T extends Pick<Aviso, 'publicado'>>(avisos: readonly T[]): T[] {
  return [...avisos].sort((a, b) => Date.parse(b.publicado) - Date.parse(a.publicado));
}

/** La lista con el aviso `id` leído. No cambia la lista original. */
export function marcarLeido<T extends Pick<Aviso, 'id' | 'leido'>>(avisos: readonly T[], id: string): T[] {
  return avisos.map((aviso) => (aviso.id === id ? { ...aviso, leido: true } : aviso));
}
