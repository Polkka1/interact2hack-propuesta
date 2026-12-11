import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { Pressable, View } from 'react-native';

import { colores, espacio, grosor, medidas, toque } from '@/tema';
import { IconoPixel, type NombreIcono } from './IconoPixel';
import { NoobyAsoma } from './NoobyDecoracion';
import { Texto } from './Texto';

const ICONOS: Record<string, NombreIcono> = {
  agenda: 'agenda',
  retos: 'retos',
  mapa: 'mapa',
  aliados: 'aliados',
  avisos: 'anuncios',
};

/**
 * BarraNavegacion de DESIGN.md §3: cinco pestañas con ícono pixel y nombre. La activa en lima con una barra de
 * 4 arriba; las inactivas en textoSuave.
 */
export function BarraNavegacion({ state, descriptors, emitter, navigateToTab, insets }: BottomTabBarProps) {
  return (
    <View
      accessibilityRole="tablist"
      style={{
        flexDirection: 'row',
        backgroundColor: colores.superficie,
        borderTopWidth: grosor.borde,
        borderTopColor: colores.borde,
        paddingBottom: insets.bottom,
      }}
    >
      {state.routes.map((ruta, indice) => {
        const activa = state.index === indice;
        const titulo = descriptors[ruta.key].options.title ?? ruta.name;
        const nombreBase = ruta.name.split('/')[0];
        const color = activa ? 'acento' : 'textoSuave';
        const alPresionar = () => {
          const evento = emitter.emit({ type: 'tabPress', target: ruta.key, canPreventDefault: true });
          if (!activa && !evento.defaultPrevented) navigateToTab(ruta.key);
        };
        return (
          <Pressable
            key={ruta.key}
            onPress={alPresionar}
            accessibilityRole="tab"
            accessibilityState={{ selected: activa }}
            accessibilityLabel={titulo}
            style={({ pressed }) => ({
              flex: 1,
              minHeight: toque.barra,
              alignItems: 'center',
              justifyContent: 'center',
              gap: espacio.xs,
              paddingTop: grosor.marca,
              backgroundColor: pressed ? colores.superficieAlta : 'transparent',
            })}
          >
            {activa ? (
              <View style={{ position: 'absolute', top: 0, left: espacio.s, right: espacio.s, height: grosor.marca, backgroundColor: colores.acento }} />
            ) : null}
            {activa ? <NoobyAsoma /> : null}
            <IconoPixel nombre={ICONOS[nombreBase] ?? 'agenda'} tamano={medidas.icono.chico} color={color} />
            <Texto estilo="etiqueta" color={color} numberOfLines={1}>
              {titulo}
            </Texto>
          </Pressable>
        );
      })}
    </View>
  );
}
