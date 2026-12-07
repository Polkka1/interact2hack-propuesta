// Lógica de la agenda (H3.1): PRD D13, E1 y supuestos S10 y S15. Todo en hora de Ecuador (UTC−5, sin cambio
// de horario), sin depender de la zona horaria del teléfono.

export type Actividad = {
  id: string;
  titulo: string;
  lugar: string;
  descripcion?: string;
  /** Texto ISO con zona: «2027-02-19T09:00:00-05:00». */
  inicio: string;
  fin: string;
  esPrueba?: boolean;
};

export type EstadoActividad = 'pasada' | 'ahora' | 'proxima';

/** Días del evento (S10, por confirmar en A1). */
export const DIAS_EVENTO = [
  { fecha: '2027-02-19', etiqueta: 'VIE 19' },
  { fecha: '2027-02-20', etiqueta: 'SÁB 20' },
  { fecha: '2027-02-21', etiqueta: 'DOM 21' },
] as const;

const DESFASE_ECUADOR_MS = -5 * 60 * 60 * 1000;

function enEcuador(fecha: Date) {
  return new Date(fecha.getTime() + DESFASE_ECUADOR_MS);
}

/** Día (AAAA-MM-DD) en hora de Ecuador. */
export function diaDe(fecha: string | Date) {
  return enEcuador(new Date(fecha)).toISOString().slice(0, 10);
}

/** Hora de 24 horas en Ecuador: «09:00». */
export function formatoHora(iso: string) {
  const fecha = enEcuador(new Date(iso));
  const dos = (n: number) => String(n).padStart(2, '0');
  return `${dos(fecha.getUTCHours())}:${dos(fecha.getUTCMinutes())}`;
}

/** Actividades de un día, ordenadas por hora de inicio (E1). */
export function actividadesDelDia<T extends Pick<Actividad, 'inicio'>>(lista: readonly T[], dia: string): T[] {
  return lista
    .filter((a) => diaDe(a.inicio) === dia)
    .sort((a, b) => new Date(a.inicio).getTime() - new Date(b.inicio).getTime());
}

/** Inicio inclusive y fin exclusive. */
export function estadoActividad(actividad: Pick<Actividad, 'inicio' | 'fin'>, ahora: Date): EstadoActividad {
  const t = ahora.getTime();
  if (t < new Date(actividad.inicio).getTime()) return 'proxima';
  if (t >= new Date(actividad.fin).getTime()) return 'pasada';
  return 'ahora';
}

/**
 * Estado de cada actividad de una lista ordenada, con una sola «ahora» (principio de DESIGN.md: un solo lima).
 * Si varias se solapan, queda la que empezó más tarde; las otras en curso se muestran como próximas.
 */
export function estadosDelDia(lista: readonly Pick<Actividad, 'inicio' | 'fin'>[], ahora: Date): EstadoActividad[] {
  const estados = lista.map((a) => estadoActividad(a, ahora));
  const ultimaAhora = estados.lastIndexOf('ahora');
  return estados.map((estado, i) => (estado === 'ahora' && i !== ultimaAhora ? 'proxima' : estado));
}

/** Día que se abre primero: el de hoy si es un día del evento; si no, el primero (H3.1 CA1). */
export function diaInicial(ahora: Date, dias: readonly { fecha: string }[] = DIAS_EVENTO) {
  const hoy = diaDe(ahora);
  return dias.find((d) => d.fecha === hoy)?.fecha ?? dias[0].fecha;
}

/** «Ahora» de la app: la hora de demostración de .env si es válida (S15), o la hora real. */
export function ahoraDesde(horaDemo: string | undefined, real: Date = new Date()) {
  if (horaDemo) {
    const demo = new Date(horaDemo);
    if (!Number.isNaN(demo.getTime())) return demo;
  }
  return real;
}
