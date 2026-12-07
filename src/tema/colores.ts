// Colores de DESIGN.md §2.1. Mismos nombres y valores que las variables CSS del brand board.
// Solo modo oscuro. El lima (acento) significa «ahora»: uno por pantalla.
export const colores = {
  fondo: '#050307',
  superficie: '#140D20',
  superficieAlta: '#21173A',
  borde: '#2E2540',
  bordeControl: '#7E758F',
  texto: '#FFFFFF',
  textoSuave: '#A9A3B5',
  primario: '#A46CFB',
  sobrePrimario: '#0B0612',
  profundo: '#5B2BB5',
  acento: '#5CF000',
  sobreAcento: '#0B0612',
  exito: '#7CF29A',
  exitoFondo: '#0E2A18',
  error: '#FF7A7A',
  errorFondo: '#2E0F16',
  aviso: '#FFC145',
  avisoFondo: '#2B1F05',
  cajaNooby: '#E4D6FF',
  escenaLejos: '#1A1029',
  escenaMedia: '#2A1847',
} as const;

export type NombreColor = keyof typeof colores;
