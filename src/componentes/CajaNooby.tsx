import { useEffect, useState } from 'react';
import { Image, View } from 'react-native';

import { useReducirMovimiento } from '@/hooks/useReducirMovimiento';
import { colores, grosor, medidas } from '@/tema';
import { ConSombra } from './ConSombra';

// Nooby pixel del equipo (PRD D12): sprites de 80 × 80 escalados a ×6 sin suavizar por
// scripts/escalar-nooby.ps1. El teléfono solo los reduce, así el pixel no se emborrona.
const NOOBY = {
  saluda: require('../../assets/nooby-pixel/x6/nooby-cuerpo.png'),
  pose: require('../../assets/nooby-pixel/x6/nooby-pose-cintura.png'),
  fuego: require('../../assets/nooby-pixel/x6/nooby-error.png'),
};

const RESPIRA = [
  require('../../assets/nooby-pixel/x6/nooby-respira-0.png'),
  require('../../assets/nooby-pixel/x6/nooby-respira-1.png'),
  require('../../assets/nooby-pixel/x6/nooby-respira-2.png'),
  require('../../assets/nooby-pixel/x6/nooby-respira-3.png'),
  require('../../assets/nooby-pixel/x6/nooby-respira-4.png'),
  require('../../assets/nooby-pixel/x6/nooby-respira-5.png'),
  require('../../assets/nooby-pixel/x6/nooby-respira-6.png'),
  require('../../assets/nooby-pixel/x6/nooby-respira-7.png'),
];

/** Lo mismo que cada cuadro de nooby-respira.gif. */
const CUADRO_MS = 100;

export type VarianteNooby = 'saluda' | 'pose' | 'fuego' | 'respira';

type Props = {
  tamano?: 'splash' | 'estado';
  /** saluda: bienvenida e invitación · pose: vacíos y espera · fuego: error · respira: animado, splash y carga. */
  variante?: VarianteNooby;
};

/** Los 8 cuadros apilados; solo cambia cuál se ve, para que no parpadee al cargar la imagen siguiente. */
function NoobyRespira({ lado }: { lado: number }) {
  const quieto = useReducirMovimiento();
  const [cuadro, setCuadro] = useState(0);

  useEffect(() => {
    setCuadro(0);
    if (quieto) return;
    const id = setInterval(() => setCuadro((c) => (c + 1) % RESPIRA.length), CUADRO_MS);
    return () => clearInterval(id);
  }, [quieto]);

  return (
    <View style={{ width: lado, height: lado }}>
      {RESPIRA.map((fuente, i) => (
        <Image key={i} source={fuente} style={{ position: 'absolute', width: lado, height: lado, opacity: i === cuadro ? 1 : 0 }} />
      ))}
    </View>
  );
}

/**
 * CajaNooby de DESIGN.md §3 y §5: Nooby pixel dentro de su caja lavanda con borde y sombra dura. Es decorativo:
 * el texto que lo acompaña dice lo que pasa.
 */
export function CajaNooby({ tamano = 'estado', variante = 'pose' }: Props) {
  const lado = medidas.cajaNooby[tamano];
  const sprite = medidas.noobyPixel[tamano];
  return (
    <ConSombra color="profundo">
      <View
        style={{
          width: lado,
          height: lado,
          backgroundColor: colores.cajaNooby,
          borderWidth: grosor.borde,
          borderColor: colores.sobrePrimario,
          alignItems: 'center',
          justifyContent: 'center',
        }}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        {variante === 'respira' ? (
          <NoobyRespira lado={sprite} />
        ) : (
          <Image source={NOOBY[variante]} style={{ width: sprite, height: sprite }} />
        )}
      </View>
    </ConSombra>
  );
}
