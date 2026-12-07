import type { ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colores, espacio } from '@/tema';

type Props = {
  children: ReactNode;
  /** Falso en las pestañas: la barra de navegación ya cuida el área segura de abajo. */
  areaInferior?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** Fondo de toda pantalla, área segura y margen lateral de 16 (DESIGN.md §4). */
export function Pantalla({ children, areaInferior = true, style }: Props) {
  const margenes = useSafeAreaInsets();
  return (
    <View
      style={[
        {
          flex: 1,
          backgroundColor: colores.fondo,
          paddingTop: margenes.top,
          paddingBottom: areaInferior ? margenes.bottom : 0,
          paddingHorizontal: espacio.l,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
