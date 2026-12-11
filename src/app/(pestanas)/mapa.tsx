import { useRef, useState } from 'react';
import { ScrollView, View, type ScrollViewInstance } from 'react-native';

import { EncabezadoPantalla } from '@/componentes/EncabezadoPantalla';
import { LeyendaMapa } from '@/componentes/LeyendaMapa';
import { NoobyFinal } from '@/componentes/NoobyDecoracion';
import { Pantalla } from '@/componentes/Pantalla';
import { PlanoMapa } from '@/componentes/PlanoMapa';
import { Texto } from '@/componentes/Texto';
import { useReducirMovimiento } from '@/hooks/useReducirMovimiento';
import { LUGARES, alternarSeleccion, textoSeleccion } from '@/logica/mapa';
import { espacio, voz } from '@/tema';

/**
 * Mapa (HT.3, PRD E3 y S16): plano del Campus Cumbayá con 12 lugares numerados y su leyenda. El plano y los
 * lugares van dentro de la app, así que se ve sin conexión y no tiene estados de carga.
 */
export default function Mapa() {
  const [seleccionado, setSeleccionado] = useState<number | null>(null);
  const reducirMovimiento = useReducirMovimiento();
  const desplazable = useRef<ScrollViewInstance>(null);
  const lugar = LUGARES.find((l) => l.numero === seleccionado);

  const elegir = (numero: number, subirAlPlano: boolean) => {
    const nuevo = alternarSeleccion(seleccionado, numero);
    setSeleccionado(nuevo);
    if (nuevo !== null && subirAlPlano) desplazable.current?.scrollTo({ y: 0, animated: !reducirMovimiento });
  };

  return (
    <Pantalla areaInferior={false}>
      <EncabezadoPantalla titulo={voz.secciones.mapa} />
      <ScrollView ref={desplazable} contentContainerStyle={{ gap: espacio.l, paddingBottom: espacio.xl }}>
        <PlanoMapa seleccionado={seleccionado} alPresionar={(n) => elegir(n, false)} />
        <View accessibilityLiveRegion="polite">
          {lugar ? (
            <Texto estilo="subtitulo">{textoSeleccion(lugar)}</Texto>
          ) : (
            <Texto estilo="nota" color="textoSuave">
              {voz.mapa.ayuda}
            </Texto>
          )}
        </View>
        <View style={{ gap: espacio.s }}>
          <Texto estilo="etiqueta" accessibilityRole="header">
            {voz.mapa.leyenda}
          </Texto>
          <LeyendaMapa seleccionado={seleccionado} alPresionar={(n) => elegir(n, true)} />
        </View>
        <Texto estilo="nota" color="textoSuave">
          {voz.mapa.credito}
        </Texto>
        <NoobyFinal />
      </ScrollView>
    </Pantalla>
  );
}
