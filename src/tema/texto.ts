import type { TextStyle } from 'react-native';
import { Sora_400Regular, Sora_600SemiBold } from '@expo-google-fonts/sora';

// Tipografía de DESIGN.md §2.4. Jersey 10 (pixel) solo para títulos, horas, etiquetas y botones, nunca
// por debajo de 16. Sora para todo lo que se lee en frases.
export const fuentes = {
  pixel: 'Jersey10',
  texto: 'Sora',
  textoSemi: 'Sora-SemiBold',
} as const;

/**
 * Archivos que carga expo-font en src/app/_layout.tsx. Jersey 10 viene de docs/diseno/fuentes/. Sora usa los
 * cortes estáticos 400 y 600 publicados por Google Fonts (@expo-google-fonts/sora): React Native no elige el peso
 * de un archivo variable como el de docs/diseno/fuentes/Sora.ttf.
 */
export const archivosFuentes = {
  [fuentes.pixel]: require('../../assets/fuentes/Jersey10.ttf'),
  [fuentes.texto]: Sora_400Regular,
  [fuentes.textoSemi]: Sora_600SemiBold,
};

/** Jersey 10 crece como máximo 1,3 veces con el tamaño de texto del sistema. */
export const maxEscalaPixel = 1.3;

export const texto = {
  display: { fontFamily: fuentes.pixel, fontSize: 44, lineHeight: 44, fontWeight: '400', textTransform: 'uppercase' },
  titulo: { fontFamily: fuentes.pixel, fontSize: 32, lineHeight: 32, fontWeight: '400', textTransform: 'uppercase' },
  hora: { fontFamily: fuentes.pixel, fontSize: 26, lineHeight: 28, fontWeight: '400', fontVariant: ['tabular-nums'] },
  subtitulo: { fontFamily: fuentes.textoSemi, fontSize: 17, lineHeight: 22, fontWeight: '600' },
  cuerpo: { fontFamily: fuentes.texto, fontSize: 16, lineHeight: 24, fontWeight: '400' },
  nota: { fontFamily: fuentes.texto, fontSize: 14, lineHeight: 20, fontWeight: '400' },
  etiqueta: { fontFamily: fuentes.pixel, fontSize: 16, lineHeight: 16, fontWeight: '400', textTransform: 'uppercase', letterSpacing: 1.6 },
} satisfies Record<string, TextStyle>;

/** Variantes de tamaño que DESIGN.md nombra junto a cada token. */
export const tamanos = {
  /** Texto de los botones: texto.etiqueta a 20. */
  boton: 20,
  /** Número de reto: texto.hora a 44. */
  numeroReto: 44,
  /** Etiqueta de campo: Sora 14/600. */
  etiquetaCampo: 14,
} as const;
