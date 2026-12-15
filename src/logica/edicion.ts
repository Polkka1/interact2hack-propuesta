import { voz } from '@/tema';

import { DIAS_EVENTO, diaDe, formatoHora, type Actividad } from './agenda';
import type { ImagenReto, Reto } from './retos';
import type { ErroresCampos } from './validar';

// Formularios del admin global (H7.1, H7.2; PRD S17 y S18): de los datos de Firestore al formulario, sus
// validaciones y de vuelta. Todo en hora de Ecuador (UTC−5), como la agenda.

// --- Actividades (H7.1) -------------------------------------------------------------------------

export type FormularioActividad = {
  /** AAAA-MM-DD, uno de DIAS_EVENTO. */
  dia: string;
  inicio: string;
  fin: string;
  titulo: string;
  lugar: string;
  descripcion: string;
};

export type CampoActividad = keyof FormularioActividad;

/** Lo que se escribe en actividades/{id}. Sin descripción, el campo no va. */
export type DatosActividad = Pick<Actividad, 'titulo' | 'lugar' | 'inicio' | 'fin'> & { descripcion?: string };

const HORA = /^(\d{1,2}):(\d{2})$/;

/** «9:00» → «09:00». `null` si no es una hora de 00:00 a 23:59. */
export function normalizarHora(valor: string): string | null {
  const partes = HORA.exec(valor.trim());
  if (!partes) return null;
  const horas = Number(partes[1]);
  const minutos = Number(partes[2]);
  if (horas > 23 || minutos > 59) return null;
  return `${String(horas).padStart(2, '0')}:${partes[2]}`;
}

/** Día y hora en Ecuador → texto ISO con zona: «2027-02-19T09:00:00-05:00». */
export function aIso(dia: string, hora: string) {
  return `${dia}T${hora}:00-05:00`;
}

export function formularioActividadVacio(dia: string = DIAS_EVENTO[0].fecha): FormularioActividad {
  return { dia, inicio: '', fin: '', titulo: '', lugar: '', descripcion: '' };
}

export function formularioDesdeActividad(actividad: Omit<Actividad, 'id'>): FormularioActividad {
  return {
    dia: diaDe(actividad.inicio),
    inicio: formatoHora(actividad.inicio),
    fin: formatoHora(actividad.fin),
    titulo: actividad.titulo,
    lugar: actividad.lugar,
    descripcion: actividad.descripcion ?? '',
  };
}

export function validarActividad(
  formulario: FormularioActividad,
  dias: readonly { fecha: string }[] = DIAS_EVENTO,
): ErroresCampos<CampoActividad> {
  const errores: ErroresCampos<CampoActividad> = {};
  if (!dias.some((d) => d.fecha === formulario.dia)) errores.dia = voz.admin.campos.dia;
  const inicio = normalizarHora(formulario.inicio);
  const fin = normalizarHora(formulario.fin);
  if (!inicio) errores.inicio = voz.admin.campos.hora;
  if (!fin) errores.fin = voz.admin.campos.hora;
  // «HH:MM» con dos cifras se compara bien como texto.
  else if (inicio && fin <= inicio) errores.fin = voz.admin.campos.horaFin;
  if (!formulario.titulo.trim()) errores.titulo = voz.admin.campos.titulo;
  if (!formulario.lugar.trim()) errores.lugar = voz.admin.campos.lugar;
  return errores;
}

/** Solo para un formulario que pasó `validarActividad`. */
export function actividadDesdeFormulario(formulario: FormularioActividad): DatosActividad {
  const datos: DatosActividad = {
    titulo: formulario.titulo.trim(),
    lugar: formulario.lugar.trim(),
    inicio: aIso(formulario.dia, normalizarHora(formulario.inicio) ?? formulario.inicio),
    fin: aIso(formulario.dia, normalizarHora(formulario.fin) ?? formulario.fin),
  };
  const descripcion = formulario.descripcion.trim();
  if (descripcion) datos.descripcion = descripcion;
  return datos;
}

// --- Retos (H7.2) -------------------------------------------------------------------------------

export type FormularioReto = {
  numero: string;
  nombre: string;
  categoria: string;
  descripcion: string;
  imagen: ImagenReto | null;
};

export type CampoReto = Exclude<keyof FormularioReto, 'imagen'>;

/** Lo que se escribe en retos/{id}. Sin imagen, el campo se borra. */
export type DatosReto = Pick<Reto, 'numero' | 'nombre' | 'categoria' | 'descripcion'> & { imagen: ImagenReto | null };

export const NUMERO_RETO = { minimo: 1, maximo: 99 } as const;

/** El número que sigue al mayor: con los retos 1 a 5, «6». */
export function siguienteNumero(retos: readonly Pick<Reto, 'numero'>[]) {
  const mayor = retos.reduce((max, r) => Math.max(max, r.numero), 0);
  return Math.min(mayor + 1, NUMERO_RETO.maximo);
}

export function formularioRetoVacio(retos: readonly Pick<Reto, 'numero'>[]): FormularioReto {
  return { numero: String(siguienteNumero(retos)), nombre: '', categoria: '', descripcion: '', imagen: null };
}

export function formularioDesdeReto(reto: Omit<Reto, 'id'>): FormularioReto {
  return {
    numero: String(reto.numero),
    nombre: reto.nombre,
    categoria: reto.categoria,
    descripcion: reto.descripcion,
    imagen: reto.imagen ?? null,
  };
}

/** `otros`: los retos que ya existen; el de `idPropio` no cuenta como repetido. */
export function validarReto(
  formulario: FormularioReto,
  otros: readonly { id: string; numero: number }[],
  idPropio?: string,
): ErroresCampos<CampoReto> {
  const errores: ErroresCampos<CampoReto> = {};
  const texto = formulario.numero.trim();
  const numero = Number(texto);
  if (!/^\d+$/.test(texto) || numero < NUMERO_RETO.minimo || numero > NUMERO_RETO.maximo) {
    errores.numero = voz.admin.campos.numero;
  } else if (otros.some((r) => r.numero === numero && r.id !== idPropio)) {
    errores.numero = voz.admin.campos.numeroUsado.replace('{numero}', String(numero).padStart(2, '0'));
  }
  if (!formulario.nombre.trim()) errores.nombre = voz.admin.campos.nombre;
  if (!formulario.categoria.trim()) errores.categoria = voz.admin.campos.categoria;
  if (!formulario.descripcion.trim()) errores.descripcion = voz.admin.campos.descripcion;
  return errores;
}

/** Solo para un formulario que pasó `validarReto`. */
export function retoDesdeFormulario(formulario: FormularioReto): DatosReto {
  return {
    numero: Number(formulario.numero.trim()),
    nombre: formulario.nombre.trim(),
    categoria: formulario.categoria.trim(),
    descripcion: formulario.descripcion.trim(),
    imagen: formulario.imagen,
  };
}

// --- Imagen del reto (S18) ----------------------------------------------------------------------

/**
 * La imagen se reduce a 800 px de ancho en JPEG y se guarda en base64 dentro de retos/{id}: un documento de
 * Firestore admite hasta 1 MiB. Si con 0,6 pasa el máximo, se prueba con 0,4.
 */
export const IMAGEN_RETO = { ancho: 800, compresiones: [0.6, 0.4], maximoCaracteres: 700_000 } as const;

const PROPORCION = { minima: 3 / 4, maxima: 2 } as const;

/** Ancho entre alto, entre 3:4 y 2:1, para que una foto vertical no ocupe toda la pantalla. */
export function aspectoImagen(ancho: number, alto: number) {
  if (!(ancho > 0) || !(alto > 0)) return 16 / 9;
  return Math.min(PROPORCION.maxima, Math.max(PROPORCION.minima, ancho / alto));
}
