import type { ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';

import { colores, sombra, type NombreColor } from '@/tema';

type Props = {
  children: ReactNode;
  color?: NombreColor;
  activa?: boolean;
  desplazamiento?: { x: number; y: number };
  style?: StyleProp<ViewStyle>;
};

/**
 * Sombra dura de DESIGN.md §2.3: una vista del color de la sombra, desplazada detrás del contenido y sin
 * desenfoque. No usa shadow* ni elevation. Deja el espacio del desplazamiento para que no se corte.
 */
export function ConSombra({ children, color = 'profundo', activa = true, desplazamiento = sombra.dura, style }: Props) {
  const { x, y } = desplazamiento;
  return (
    <View style={[{ marginRight: x, marginBottom: y }, style]}>
      {activa ? (
        <View
          pointerEvents="none"
          style={{ position: 'absolute', top: y, left: x, right: -x, bottom: -y, backgroundColor: colores[color] }}
        />
      ) : null}
      {children}
    </View>
  );
}
