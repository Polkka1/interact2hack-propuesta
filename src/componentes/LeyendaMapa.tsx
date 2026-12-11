import { Pressable, View } from 'react-native';

import { LUGARES, etiquetaLugar } from '@/logica/mapa';
import { colores, espacio, grosor, toque } from '@/tema';
import { CuadroNumero } from './PuntoMapa';
import { Texto } from './Texto';

type Props = {
  seleccionado: number | null;
  alPresionar: (numero: number) => void;
};

/**
 * LeyendaMapa de DESIGN.md §3: una fila tocable por lugar. La seleccionada se resalta sin lima, porque el lima ya
 * es del punto en el plano.
 */
export function LeyendaMapa({ seleccionado, alPresionar }: Props) {
  return (
    <View style={{ gap: espacio.s }}>
      {LUGARES.map((lugar) => {
        const activo = lugar.numero === seleccionado;
        return (
          <Pressable
            key={lugar.numero}
            onPress={() => alPresionar(lugar.numero)}
            accessibilityRole="button"
            accessibilityLabel={etiquetaLugar(lugar)}
            accessibilityState={{ selected: activo }}
            style={({ pressed }) => ({
              minHeight: toque.minimo,
              flexDirection: 'row',
              alignItems: 'center',
              gap: espacio.m,
              paddingHorizontal: espacio.s,
              paddingVertical: espacio.xs,
              backgroundColor: activo || pressed ? colores.superficieAlta : colores.superficie,
              borderWidth: grosor.borde,
              borderColor: activo ? colores.primario : colores.borde,
            })}
          >
            <CuadroNumero numero={lugar.numero} />
            <Texto estilo="cuerpo" style={{ flex: 1 }}>
              {lugar.nombre}
            </Texto>
          </Pressable>
        );
      })}
    </View>
  );
}
