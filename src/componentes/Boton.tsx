import { Pressable, View } from 'react-native';

import { colores, espacio, grosor, sombra, tamanos, toque, voz } from '@/tema';
import { ConSombra } from './ConSombra';
import { Texto } from './Texto';

type Props = {
  texto: string;
  alPresionar: () => void;
  variante?: 'primario' | 'secundario' | 'texto';
  deshabilitado?: boolean;
  cargando?: boolean;
  /** Lo que lee el lector de pantalla si el texto visible no basta. */
  etiquetaAccesible?: string;
};

/**
 * Boton de DESIGN.md §3. El primario tiene sombra dura; al presionarlo se desplaza 4, 4, pierde la sombra y
 * pasa a lima, como un botón de juego.
 */
export function Boton({ texto, alPresionar, variante = 'primario', deshabilitado = false, cargando = false, etiquetaAccesible }: Props) {
  const inactivo = deshabilitado || cargando;
  const contenido = cargando ? voz.botones.cargando : texto;

  if (variante === 'texto') {
    return (
      <Pressable
        onPress={alPresionar}
        disabled={inactivo}
        accessibilityRole="button"
        accessibilityLabel={etiquetaAccesible ?? texto}
        accessibilityState={{ disabled: inactivo, busy: cargando }}
        hitSlop={espacio.s}
        style={{ minHeight: toque.minimo, justifyContent: 'center', alignSelf: 'center', paddingHorizontal: espacio.s }}
      >
        {({ pressed }) => (
          <View style={{ borderBottomWidth: grosor.borde, borderBottomColor: pressed ? colores.acento : colores.primario }}>
            <Texto estilo="etiqueta" tamano={tamanos.boton} color={inactivo ? 'textoSuave' : pressed ? 'acento' : 'primario'}>
              {contenido}
            </Texto>
          </View>
        )}
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={alPresionar}
      disabled={inactivo}
      accessibilityRole="button"
      accessibilityLabel={etiquetaAccesible ?? texto}
      accessibilityState={{ disabled: inactivo, busy: cargando }}
    >
      {({ pressed }) => {
        const primario = variante === 'primario';
        const fondo = inactivo
          ? colores.superficieAlta
          : primario
            ? pressed
              ? colores.acento
              : colores.primario
            : pressed
              ? colores.superficieAlta
              : 'transparent';
        const colorTexto = inactivo ? 'textoSuave' : primario ? (pressed ? 'sobreAcento' : 'sobrePrimario') : 'primario';
        const borde = inactivo ? colores.borde : primario ? colores.sobrePrimario : colores.primario;
        // Siempre un arreglo: pasar de [..] a undefined hace que Fabric mande null y processTransform falle.
        const hundido = primario && pressed && !inactivo;
        const desplazamiento = [{ translateX: hundido ? sombra.dura.x : 0 }, { translateY: hundido ? sombra.dura.y : 0 }];
        return (
          <ConSombra activa={primario && !inactivo && !pressed}>
            <View
              style={{
                height: toque.control,
                paddingHorizontal: espacio.xl,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: fondo,
                borderWidth: grosor.borde,
                borderColor: borde,
                transform: desplazamiento,
              }}
            >
              <Texto estilo="etiqueta" tamano={tamanos.boton} color={colorTexto}>
                {contenido}
              </Texto>
            </View>
          </ConSombra>
        );
      }}
    </Pressable>
  );
}
