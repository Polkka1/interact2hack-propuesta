import { Text, type TextProps, type TextStyle, type StyleProp } from 'react-native';

import { colores, fuentes, maxEscalaPixel, texto, type NombreColor } from '@/tema';

type Props = TextProps & {
  /** Token de texto de DESIGN.md §2.4. */
  estilo?: keyof typeof texto;
  color?: NombreColor;
  /** Tamaño de una variante que DESIGN.md nombra (por ejemplo, tamanos.boton). */
  tamano?: number;
  style?: StyleProp<TextStyle>;
};

/** Texto con los tokens de DESIGN.md. Jersey 10 crece como máximo 1,3 veces; Sora respeta el sistema. */
export function Texto({ estilo = 'cuerpo', color = 'texto', tamano, style, ...resto }: Props) {
  const base = texto[estilo];
  const esPixel = base.fontFamily === fuentes.pixel;
  return (
    <Text
      maxFontSizeMultiplier={esPixel ? maxEscalaPixel : undefined}
      style={[base, { color: colores[color] }, tamano ? { fontSize: tamano, lineHeight: tamano } : null, style]}
      {...resto}
    />
  );
}
