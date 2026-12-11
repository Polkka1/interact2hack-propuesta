// Plano del Campus Cumbayá y sus lugares (HT.3, PRD S16). El plano se dibujó a 1 pixel por metro con el norte
// arriba, desde la geometría de OpenStreetMap; las posiciones están en pixeles de ese plano.
import { voz } from '@/tema';

export type Lugar = { numero: number; nombre: string; x: number; y: number };

/** Tamaño de assets/mapa-usfq-pixel.png. La copia ×4 conserva la proporción. */
export const PLANO = { ancho: 288, alto: 480 } as const;

/** Los 12 lugares del mapa, numerados de norte a sur (spec HT.3). */
export const LUGARES: readonly Lugar[] = [
  { numero: 1, nombre: 'Teatro Epicuro', x: 130, y: 30 },
  { numero: 2, nombre: 'Biblioteca · Edificio Cicerón', x: 106, y: 70 },
  { numero: 3, nombre: 'Hall Principal · Edificio Espejo', x: 140, y: 95 },
  { numero: 4, nombre: 'Edificio Maxwell', x: 240, y: 100 },
  { numero: 5, nombre: 'Edificio Darwin · Salón Azul', x: 190, y: 120 },
  { numero: 6, nombre: 'Edificio Galileo', x: 151, y: 147 },
  { numero: 7, nombre: 'Teatro Casa Blanca', x: 216, y: 161 },
  { numero: 8, nombre: 'Edificio Miguel de Santiago', x: 55, y: 211 },
  { numero: 9, nombre: 'La Pagoda', x: 167, y: 212 },
  { numero: 10, nombre: 'Coliseo Alexandros', x: 167, y: 251 },
  { numero: 11, nombre: 'Áreas deportivas', x: 130, y: 285 },
  { numero: 12, nombre: 'Paseo San Francisco (por el puente)', x: 115, y: 430 },
];

/**
 * Esquina superior izquierda del cuadro de un punto de `lado` centrado en el lugar, con el plano dibujado a
 * `anchoPlano` de ancho. Nunca se sale del plano.
 */
export function posicionPunto(lugar: Lugar, anchoPlano: number, lado: number): { left: number; top: number } {
  const escala = anchoPlano / PLANO.ancho;
  const altoPlano = PLANO.alto * escala;
  const limitar = (v: number, max: number) => Math.min(Math.max(v, 0), Math.max(max - lado, 0));
  return {
    left: limitar(lugar.x * escala - lado / 2, anchoPlano),
    top: limitar(lugar.y * escala - lado / 2, altoPlano),
  };
}

/** Lo que dice el lector de pantalla del punto y de su fila: «Lugar 10, Coliseo Alexandros». */
export function etiquetaLugar(lugar: Pick<Lugar, 'numero' | 'nombre'>): string {
  return voz.mapa.lugar.replace('{numero}', String(lugar.numero)).replace('{nombre}', lugar.nombre);
}

/** Línea debajo del plano con el lugar seleccionado: «● 10 · Coliseo Alexandros». */
export function textoSeleccion(lugar: Pick<Lugar, 'numero' | 'nombre'>): string {
  return voz.mapa.seleccion.replace('{numero}', String(lugar.numero)).replace('{nombre}', lugar.nombre);
}

/** Tocar el lugar seleccionado lo desmarca; tocar otro lo selecciona. */
export function alternarSeleccion(actual: number | null, numero: number): number | null {
  return actual === numero ? null : numero;
}
