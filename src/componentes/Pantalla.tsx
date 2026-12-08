import type { ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colores, espacio, medidas } from '@/tema';
import { EscenaPixel } from './EscenaPixel';

type Props = {
  children: ReactNode;
  /** Falso en las pestañas: la barra de navegación ya cuida el área segura de abajo. */
  areaInferior?: boolean;
  style?: StyleProp<ViewStyle>;
};

/**
 * Fondo de toda pantalla, área segura y margen lateral de 16 (DESIGN.md §4). Abajo, detrás del contenido, la
 * `EscenaPixel` atenuada: las tarjetas son opacas y la tapan, y no recibe toques.
 */
export function Pantalla({ children, areaInferior = true, style }: Props) {
  const margenes = useSafeAreaInsets();
  const abajo = areaInferior ? margenes.bottom : 0;
  return (
    <View
      style={[
        {
          flex: 1,
          backgroundColor: colores.fondo,
          paddingTop: margenes.top,
          paddingBottom: abajo,
          paddingHorizontal: espacio.l,
        },
        style,
      ]}
    >
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, opacity: medidas.opacidadEscenaFondo, pointerEvents: 'none' }}>
        <EscenaPixel alto={medidas.escena.fondo + abajo} fondo />
      </View>
      {children}
    </View>
  );
}
