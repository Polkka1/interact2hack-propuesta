// Espacio, radio, grosor, sombra y toque de DESIGN.md §2.2, §2.3 y §2.5.
export const espacio = {
  xs: 4,
  s: 8,
  m: 12,
  l: 16,
  xl: 24,
  xxl: 32,
} as const;

/** Todo es rectangular: es el pixel y la regla de la marca. */
export const radio = {
  ninguno: 0,
} as const;

export const grosor = {
  borde: 2,
  /** Barra lima sobre la pestaña activa. */
  marca: 4,
  /** Borde izquierdo de un anuncio nuevo. */
  anuncioNuevo: 6,
} as const;

/** Sombra dura sin desenfoque: se dibuja como una vista desplazada detrás, nunca con shadow* ni elevation. */
export const sombra = {
  dura: { x: 4, y: 4 },
  puntoMapa: { x: 2, y: 2 },
} as const;

export const toque = {
  /** Alto y ancho mínimos de todo lo tocable. */
  minimo: 44,
  /** Alto de botones y campos. */
  control: 48,
  /** Alto mínimo de la barra de navegación. */
  barra: 60,
} as const;

/** Medidas fijas de componentes que DESIGN.md §2.6 y §3 nombran. */
export const medidas = {
  cajaNooby: { splash: 168, estado: 96 },
  /** Lado de Nooby pixel (sprite de 80 × 80) en su caja: ×1 en los estados, ×2 en el splash. */
  noobyPixel: { splash: 160, estado: 80 },
  /**
   * Nooby de decoración (DESIGN.md §5). El cartel (sprite de 24 × 16) va ×2 sobre un número y ×1 asomado sobre la
   * pestaña activa; las patitas se montan `solape` sobre el borde de arriba. Nooby camina (32 × 32) va ×1.
   */
  noobyCartel: { grande: { ancho: 48, alto: 32 }, chico: { ancho: 24, alto: 16 }, solape: 4 },
  noobyCamina: 32,
  avatar: { encabezado: 44, aliado: 56, perfil: 96 },
  inicialesAvatar: { 44: 20, 56: 24, 96: 40 },
  logo: { minimo: 96, splash: 200, acceso: 160 },
  icono: { chico: 20, grande: 24 },
  /** Alto mínimo del CampoTexto `parrafo` de los formularios del admin; crece con el texto. */
  campoParrafo: 96,
  columnaHora: 64,
  columnaNumero: 48,
  bloqueCarga: 12,
  /** Lado del cuadro de PuntoMapa y del número de la leyenda; con hitSlop de 8 la zona tocable mide 44. */
  puntoMapa: 28,
  escena: { splash: 168, acceso: 96, fondo: 168 },
  /**
   * La escena de fondo de las pantallas internas se atenúa: a 0,4 hasta `textoSuave` sobre una ventana `primario`
   * queda por encima de 4,5:1, así que el texto se lee aunque pase por encima.
   */
  opacidadEscenaFondo: 0.4,
} as const;
