import { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Easing, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { useReducirMovimiento } from '@/hooks/useReducirMovimiento';
import { colores, medidas, type NombreColor } from '@/tema';
import { NoobyCamina } from './NoobyDecoracion';

// Escena pixel nocturna de DESIGN.md §3 (la misma del brand board): tres capas de edificios generadas con una
// semilla fija, que se desplazan a distinta velocidad. Es la única excepción a «sin degradados».

const ANCHO_TILE = 240;
const ALTO_TILE = 90;

function azar(semilla: number) {
  let s = semilla;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

type Capa = { edificios: string; ventanas: string };

/** Igual que capa() del brand board, pero agrupa los rectángulos por color en un solo trazo. */
function generarCapa(semilla: number, altoMin: number, altoMax: number, conVentanas: boolean, prob: number): Capa {
  const r = azar(semilla);
  const rect = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}z`;
  let x = 0;
  let edificios = '';
  let ventanas = '';
  while (x < ANCHO_TILE) {
    const w = 8 + Math.floor(r() * 5) * 4;
    const h = altoMin + Math.floor((r() * (altoMax - altoMin)) / 2) * 2;
    edificios += rect(x, ALTO_TILE - h, Math.min(w, ANCHO_TILE - x), h);
    if (r() < 0.35) edificios += rect(x + Math.floor(w / 2) - 1, ALTO_TILE - h - 6, 2, 6);
    if (conVentanas) {
      for (let vy = ALTO_TILE - h + 4; vy < ALTO_TILE - 4; vy += 6) {
        for (let vx = x + 2; vx < x + w - 3; vx += 4) if (r() < prob) ventanas += rect(vx, vy, 2, 2);
      }
    }
    x += w;
  }
  return { edificios, ventanas };
}

function generarEstrellas() {
  const r = azar(7);
  let blancas = '';
  let moradas = '';
  for (let i = 0; i < 26; i++) {
    const p = `M${Math.floor(r() * 120)} ${Math.floor(r() * 60)}h1v1h-1z`;
    if (r() < 0.2) moradas += p;
    else blancas += p;
    r();
  }
  return { blancas, moradas };
}

const CAPAS: { capa: Capa; edificio: NombreColor; ventana: NombreColor; proporcion: number; duracionMs: number }[] = [
  { capa: generarCapa(11, 40, 76, false, 0), edificio: 'escenaLejos', ventana: 'primario', proporcion: 1, duracionMs: 90000 },
  { capa: generarCapa(23, 24, 58, true, 0.18), edificio: 'escenaMedia', ventana: 'primario', proporcion: 0.82, duracionMs: 60000 },
  { capa: generarCapa(37, 12, 34, true, 0.08), edificio: 'sobrePrimario', ventana: 'acento', proporcion: 0.52, duracionMs: 35000 },
];
const ESTRELLAS = generarEstrellas();
/** Nooby camina a un quinto del ancho; el sprite deja 2 pixeles libres bajo los pies. */
const POSICION_NOOBY = 0.2;
const PIE_NOOBY = 2;
/** De fondo, las estrellas blancas se atenúan más para que `textoSuave` encima siga sobre 4,5:1. */
const OPACIDAD_ESTRELLAS = { normal: 0.8, fondo: 0.5 };

function CapaAnimada({ capa, edificio, ventana, alto, ancho, duracionMs, quieta }: {
  capa: Capa; edificio: NombreColor; ventana: NombreColor; alto: number; ancho: number; duracionMs: number; quieta: boolean;
}) {
  const desplazamiento = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    desplazamiento.setValue(0);
    if (quieta || ancho === 0) return;
    const bucle = Animated.loop(
      Animated.timing(desplazamiento, { toValue: -ancho, duration: duracionMs, easing: Easing.linear, useNativeDriver: true }),
    );
    bucle.start();
    return () => bucle.stop();
  }, [quieta, ancho, duracionMs, desplazamiento]);

  const tile = (
    <Svg width={ancho} height={alto} viewBox={`0 0 ${ANCHO_TILE} ${ALTO_TILE}`} preserveAspectRatio="none">
      <Path d={capa.edificios} fill={colores[edificio]} />
      {capa.ventanas ? <Path d={capa.ventanas} fill={colores[ventana]} /> : null}
    </Svg>
  );

  return (
    <Animated.View style={{ position: 'absolute', left: 0, bottom: 0, flexDirection: 'row', transform: [{ translateX: desplazamiento }] }}>
      {tile}
      {tile}
    </Animated.View>
  );
}

type Props = {
  alto?: number;
  /**
   * Escena de fondo de las pantallas internas (`Pantalla`): sin ventanas lima, porque el lima es solo para
   * «ahora», y con las estrellas más tenues. La atenuación la pone `Pantalla`.
   */
  fondo?: boolean;
};

export function EscenaPixel({ alto = medidas.escena.splash, fondo = false }: Props) {
  const quieta = useReducirMovimiento();
  const [ancho, setAncho] = useState(0);
  // Cada tile mide el doble del ancho visible, para que la repetición no se note.
  const anchoTile = useMemo(() => ancho * 2, [ancho]);

  return (
    <View
      style={{ height: alto, overflow: 'hidden', backgroundColor: colores.fondo }}
      onLayout={(e) => setAncho(Math.round(e.nativeEvent.layout.width))}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {ancho > 0 ? (
        <>
          <Svg width={ancho} height={alto * 0.6} viewBox="0 0 120 60" preserveAspectRatio="none" style={{ position: 'absolute', top: 0 }}>
            <Path d={ESTRELLAS.blancas} fill={colores.texto} opacity={fondo ? OPACIDAD_ESTRELLAS.fondo : OPACIDAD_ESTRELLAS.normal} />
            <Path d={ESTRELLAS.moradas} fill={colores.primario} />
          </Svg>
          {CAPAS.map(({ capa, edificio, ventana, proporcion, duracionMs }, i) => (
            <CapaAnimada
              key={i}
              capa={capa}
              edificio={edificio}
              ventana={fondo && ventana === 'acento' ? 'primario' : ventana}
              alto={Math.round(alto * proporcion)}
              ancho={anchoTile}
              duracionMs={duracionMs}
              quieta={quieta}
            />
          ))}
          {/* Nooby camina en su lugar mientras la ciudad pasa detrás: parece que avanza (DESIGN.md §5). */}
          <NoobyCamina style={{ position: 'absolute', left: Math.round(ancho * POSICION_NOOBY), bottom: -PIE_NOOBY }} />
        </>
      ) : null}
    </View>
  );
}
