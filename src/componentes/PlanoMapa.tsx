import { useState } from 'react';
import { Image, View } from 'react-native';

import { LUGARES, PLANO, posicionPunto, type Lugar } from '@/logica/mapa';
import { colores, grosor, medidas, voz } from '@/tema';
import { NoobyCamina } from './NoobyDecoracion';
import { PuntoMapa } from './PuntoMapa';

// Plano pixel del campus (PRD S16) a ×4 sin suavizar: el teléfono solo lo reduce, así el pixel no se emborrona.
const IMAGEN = require('../../assets/mapa-usfq-pixel-x4.png');

type Props = {
  seleccionado: number | null;
  alPresionar: (numero: number) => void;
};

/** El sprite de Nooby camina deja 8 pixeles libres delante de la nariz y 2 bajo los pies. */
const AIRE_NARIZ = 8;
const AIRE_PIES = 2;

/**
 * Nooby parado junto al punto seleccionado, mirándolo: a la izquierda si cabe, si no a la derecha y de espejo.
 * Es decoración: no recibe toques, así que el punto de al lado se sigue pudiendo tocar.
 */
function NoobyJuntoAlPunto({ lugar, ancho }: { lugar: Lugar; ancho: number }) {
  const lado = medidas.noobyCamina;
  const punto = posicionPunto(lugar, ancho, medidas.puntoMapa);
  const izquierda = punto.left - lado + AIRE_NARIZ;
  const espejo = izquierda < 0;
  const left = espejo ? punto.left + medidas.puntoMapa - AIRE_NARIZ : izquierda;
  const top = Math.max(punto.top + medidas.puntoMapa - lado + AIRE_PIES, 0);
  return <NoobyCamina quieto espejo={espejo} style={{ position: 'absolute', left, top }} />;
}

/** PlanoMapa de DESIGN.md §3: el plano a todo el ancho con un PuntoMapa por lugar encima. */
export function PlanoMapa({ seleccionado, alPresionar }: Props) {
  const [ancho, setAncho] = useState(0);
  const alto = (ancho * PLANO.alto) / PLANO.ancho;
  // El seleccionado se dibuja al final para que quede encima de los demás.
  const lugares = [...LUGARES].sort((a, b) => Number(a.numero === seleccionado) - Number(b.numero === seleccionado));
  const elegido = LUGARES.find((l) => l.numero === seleccionado);

  return (
    <View style={{ borderWidth: grosor.borde, borderColor: colores.borde }}>
      <View onLayout={(e) => setAncho(e.nativeEvent.layout.width)} style={{ height: alto }}>
        {ancho > 0 ? (
          <>
            <Image
              source={IMAGEN}
              accessible
              accessibilityLabel={voz.mapa.plano}
              style={{ width: ancho, height: alto }}
            />
            {lugares.map((lugar) => {
              const { left, top } = posicionPunto(lugar, ancho, medidas.puntoMapa);
              return (
                <View key={lugar.numero} style={{ position: 'absolute', left, top }}>
                  <PuntoMapa
                    numero={lugar.numero}
                    nombre={lugar.nombre}
                    seleccionado={lugar.numero === seleccionado}
                    alPresionar={() => alPresionar(lugar.numero)}
                  />
                </View>
              );
            })}
            {elegido ? <NoobyJuntoAlPunto lugar={elegido} ancho={ancho} /> : null}
          </>
        ) : null}
      </View>
    </View>
  );
}
