import type { ReactNode } from 'react';
import { Image, View, type StyleProp, type ViewStyle } from 'react-native';

import { useCuadro } from '@/hooks/useCuadro';
import { useReducirMovimiento } from '@/hooks/useReducirMovimiento';
import { colores, grosor, medidas, type NombreColor } from '@/tema';
import { NOOBY } from './CajaNooby';

// Nooby de decoración (DESIGN.md §5). Solo adorna: no recibe toques, el lector de pantalla no lo anuncia y nunca
// tapa un texto. Sprites a ×6 sin suavizar (scripts/escalar-nooby.ps1).
const CARTEL = require('../../assets/nooby-pixel/x6/nooby-cartel.png');
const CAMINA = [
  require('../../assets/nooby-pixel/x6/nooby-camina-0.png'),
  require('../../assets/nooby-pixel/x6/nooby-camina-1.png'),
  require('../../assets/nooby-pixel/x6/nooby-camina-2.png'),
  require('../../assets/nooby-pixel/x6/nooby-camina-3.png'),
  require('../../assets/nooby-pixel/x6/nooby-camina-4.png'),
  require('../../assets/nooby-pixel/x6/nooby-camina-5.png'),
  require('../../assets/nooby-pixel/x6/nooby-camina-6.png'),
  require('../../assets/nooby-pixel/x6/nooby-camina-7.png'),
];

/** Lo que tiene cualquier Nooby de decoración: ni toques ni lector de pantalla. */
const DECORATIVO = {
  pointerEvents: 'none',
  accessibilityElementsHidden: true,
  importantForAccessibility: 'no-hide-descendants',
} as const;

type PropsCartel = {
  children: ReactNode;
  /** Borde del cartel. El número de adentro lleva su propio color. */
  borde?: NombreColor;
  style?: StyleProp<ViewStyle>;
};

/**
 * Nooby asomado detrás de un cartel, con las patitas sobre el borde de arriba: el cartel lleva un número (el del
 * reto, la hora en curso). El número es texto de verdad y queda entero debajo de las patitas.
 */
export function NoobyCartel({ children, borde = 'primario', style }: PropsCartel) {
  const { ancho, alto } = medidas.noobyCartel.grande;
  const { solape } = medidas.noobyCartel;
  return (
    <View style={[{ paddingTop: alto - solape }, style]}>
      <View
        style={{
          alignItems: 'center',
          paddingTop: solape,
          backgroundColor: colores.superficieAlta,
          borderWidth: grosor.borde,
          borderColor: colores[borde],
        }}
      >
        {children}
      </View>
      {/* Después del cartel, para que las patitas queden por encima de su borde. */}
      <View {...DECORATIVO} style={{ position: 'absolute', top: 0, left: 0, right: 0, alignItems: 'center' }}>
        <Image source={CARTEL} style={{ width: ancho, height: alto }} />
      </View>
    </View>
  );
}

/** Nooby asomado sobre la pestaña activa, con las patitas sobre la barra lima. */
export function NoobyAsoma() {
  const { ancho, alto } = medidas.noobyCartel.chico;
  return (
    <View {...DECORATIVO} style={{ position: 'absolute', top: grosor.marca - alto, left: 0, right: 0, alignItems: 'center' }}>
      <Image source={CARTEL} style={{ width: ancho, height: alto }} />
    </View>
  );
}

type PropsCamina = {
  /** Quieto en el primer cuadro (por ejemplo, parado junto a un punto del mapa). */
  quieto?: boolean;
  /** Mirando a la izquierda. */
  espejo?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** Nooby caminando de perfil, en bucle. Con «reducir movimiento» se queda quieto. */
export function NoobyCamina({ quieto = false, espejo = false, style }: PropsCamina) {
  const reducir = useReducirMovimiento();
  const cuadro = useCuadro(CAMINA.length, quieto || reducir);
  const lado = medidas.noobyCamina;
  return (
    <View {...DECORATIVO} style={[{ width: lado, height: lado, transform: espejo ? [{ scaleX: -1 }] : undefined }, style]}>
      {CAMINA.map((fuente, i) => (
        <Image key={i} source={fuente} style={{ position: 'absolute', width: lado, height: lado, opacity: i === cuadro ? 1 : 0 }} />
      ))}
    </View>
  );
}

/** Nooby al final de una lista: ya no hay más. */
export function NoobyFinal({ variante = 'saluda' }: { variante?: 'saluda' | 'pose' }) {
  const lado = medidas.noobyPixel.estado;
  return (
    <View {...DECORATIVO} style={{ alignItems: 'center' }}>
      <Image source={NOOBY[variante]} style={{ width: lado, height: lado }} />
    </View>
  );
}
