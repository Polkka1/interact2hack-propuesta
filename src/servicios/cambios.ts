/** Un cambio que hizo la cuenta admin en una colección (H7.1, H7.2). */
export type Cambio = {
  coleccion: string;
  id: string;
  borrado: boolean;
  /** Solo actividades: el día (AAAA-MM-DD) en que quedó, para que la Agenda lo muestre al volver. */
  dia?: string;
};

type Oyente = (cambio: Cambio) => void;

const oyentes = new Set<Oyente>();

/** Lo llama `contenido.ts` después de cada escritura que Firestore confirmó. */
export function avisarCambio(cambio: Cambio) {
  oyentes.forEach((oyente) => oyente(cambio));
}

/** `useColeccion` y `useDocumento` escuchan para volver a leer. Devuelve la función que deja de escuchar. */
export function escucharCambios(oyente: Oyente) {
  oyentes.add(oyente);
  return () => {
    oyentes.delete(oyente);
  };
}
