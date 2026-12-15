import { addDoc, collection, deleteDoc, deleteField, doc, updateDoc } from 'firebase/firestore';

import { diaDe } from '@/logica/agenda';
import type { DatosActividad, DatosReto } from '@/logica/edicion';
import { avisarCambio, type Cambio } from './cambios';
import { obtenerDb } from './firebase';

// Escrituras del admin global en Firestore (H7.1, H7.2; PRD D3 y S17). Las reglas de firestore.rules rechazan
// cualquier escritura de otra cuenta con «permission-denied». Una escritura nueva no lleva `esPrueba`; editar un
// documento de prueba no le quita la marca (updateDoc solo cambia los campos que recibe).

async function guardar(
  coleccion: string,
  id: string | undefined,
  datos: Record<string, unknown>,
  opcionales: string[],
  extra: Pick<Cambio, 'dia'> = {},
) {
  const db = obtenerDb();
  let idFinal = id;
  if (id) {
    // Al editar, un campo opcional vacío se borra del documento.
    const cambios = { ...datos };
    for (const campo of opcionales) if (cambios[campo] === undefined || cambios[campo] === null) cambios[campo] = deleteField();
    await updateDoc(doc(db, coleccion, id), cambios);
  } else {
    const nuevos = Object.fromEntries(Object.entries(datos).filter(([, valor]) => valor !== undefined && valor !== null));
    idFinal = (await addDoc(collection(db, coleccion), nuevos)).id;
  }
  avisarCambio({ coleccion, id: idFinal as string, borrado: false, ...extra });
  return idFinal as string;
}

async function borrar(coleccion: string, id: string) {
  await deleteDoc(doc(obtenerDb(), coleccion, id));
  avisarCambio({ coleccion, id, borrado: true });
}

/** Crea (sin `id`) o actualiza una actividad de la agenda. Devuelve su id. */
export function guardarActividad(id: string | undefined, datos: DatosActividad) {
  return guardar('actividades', id, { ...datos }, ['descripcion'], { dia: diaDe(datos.inicio) });
}

export function borrarActividad(id: string) {
  return borrar('actividades', id);
}

/** Crea (sin `id`) o actualiza un reto. Sin imagen, el campo `imagen` se borra. Devuelve su id. */
export function guardarReto(id: string | undefined, datos: DatosReto) {
  return guardar('retos', id, { ...datos }, ['imagen']);
}

export function borrarReto(id: string) {
  return borrar('retos', id);
}
