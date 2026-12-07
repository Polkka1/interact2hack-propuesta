import { Pressable, View } from 'react-native';

import { colores, espacio, grosor, toque } from '@/tema';
import { Texto } from './Texto';

type Opcion<T extends string> = { valor: T; etiqueta: string };

type Props<T extends string> = {
  opciones: readonly Opcion<T>[];
  seleccionado: T;
  alCambiar: (valor: T) => void;
};

/**
 * Botones iguales de 44 de alto con borde 2; el seleccionado en primario (DESIGN.md, SelectorDia). Lo usan el
 * SelectorDia de la agenda y las pestañas «Entrar / Crear cuenta» del acceso.
 */
export function SelectorOpciones<T extends string>({ opciones, seleccionado, alCambiar }: Props<T>) {
  return (
    <View style={{ flexDirection: 'row', gap: espacio.s }} accessibilityRole="tablist">
      {opciones.map(({ valor, etiqueta }) => {
        const activo = valor === seleccionado;
        return (
          <Pressable
            key={valor}
            onPress={() => alCambiar(valor)}
            accessibilityRole="tab"
            accessibilityState={{ selected: activo }}
            accessibilityLabel={etiqueta}
            style={({ pressed }) => ({
              flex: 1,
              minHeight: toque.minimo,
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: grosor.borde,
              borderColor: activo ? colores.primario : colores.borde,
              backgroundColor: activo ? colores.primario : pressed ? colores.superficieAlta : colores.superficie,
            })}
          >
            <Texto estilo="etiqueta" color={activo ? 'sobrePrimario' : 'texto'}>
              {etiqueta}
            </Texto>
          </Pressable>
        );
      })}
    </View>
  );
}
