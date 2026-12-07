// Fuente de verdad de los valores de la app (DESIGN.md §2). Ningún archivo fuera de src/tema/ escribe un
// color, una familia de fuente o un texto de la voz: los importa de aquí.
export { colores } from './colores';
export type { NombreColor } from './colores';
export { espacio, radio, grosor, sombra, toque, medidas } from './espacio';
export { texto, fuentes, archivosFuentes, maxEscalaPixel, tamanos } from './texto';
export { voz } from './voz';
