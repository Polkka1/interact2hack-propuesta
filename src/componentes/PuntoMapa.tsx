import { Pressable, View } from 'react-native';

import { etiquetaLugar } from '@/logica/mapa';
import { colores, grosor, medidas, sombra, toque } from '@/tema';
import { ConSombra } from './ConSombra';
import { Texto } from './Texto';

/** Lo que falta al cuadro de 28 para llegar a la zona tocable de 44, repartido a cada lado. */
const HOLGURA = (toque.minimo - medidas.puntoMapa) / 2;

/** Cuadro de 28 con el número del lugar. Lo usan el punto del plano y la fila de la leyenda. */
export function CuadroNumero({ numero, seleccionado = false }: { numero: number; seleccionado?: boolean }) {
  return (
    <View
      style={{
        width: medidas.puntoMapa,
        height: medidas.puntoMapa,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: seleccionado ? colores.acento : colores.primario,
        borderWidth: grosor.borde,
        borderColor: colores.sobrePrimario,
      }}
    >
      <Texto estilo="etiqueta" color={seleccionado ? 'sobreAcento' : 'sobrePrimario'} style={{ letterSpacing: 0 }}>
        {numero}
      </Texto>
    </View>
  );
}

type Props = {
  numero: number;
  nombre: string;
  seleccionado: boolean;
  alPresionar: () => void;
};

/** PuntoMapa de DESIGN.md §3: cuadro de 28 con sombra dura de 2; seleccionado pasa a lima. Zona tocable de 44. */
export function PuntoMapa({ numero, nombre, seleccionado, alPresionar }: Props) {
  return (
    <Pressable
      onPress={alPresionar}
      hitSlop={HOLGURA}
      accessibilityRole="button"
      accessibilityLabel={etiquetaLugar({ numero, nombre })}
      accessibilityState={{ selected: seleccionado }}
    >
      <ConSombra desplazamiento={sombra.puntoMapa}>
        <CuadroNumero numero={numero} seleccionado={seleccionado} />
      </ConSombra>
    </Pressable>
  );
}
