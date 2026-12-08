import { View } from 'react-native';

import { tituloAvisoConexion } from '@/logica/guardado';
import { colores, espacio, grosor, medidas, voz } from '@/tema';
import { Boton } from './Boton';
import { IconoPixel } from './IconoPixel';
import { Texto } from './Texto';

type Props = {
  /** Fecha ISO de los datos guardados que se están mostrando. */
  guardado: string;
  alReintentar: () => void;
};

/**
 * AvisoConexion de DESIGN.md §3 (HT.1, PRD S8): franja sobre el contenido guardado que dice de qué hora son
 * esos datos. El contenido sigue visible y se puede usar debajo.
 */
export function AvisoConexion({ guardado, alReintentar }: Props) {
  const titulo = tituloAvisoConexion(guardado);
  return (
    <View
      style={{
        backgroundColor: colores.avisoFondo,
        borderWidth: grosor.borde,
        borderColor: colores.aviso,
        padding: espacio.m,
        gap: espacio.s,
        marginBottom: espacio.m,
      }}
    >
      {/* Solo el texto es la alerta: así «Reintentar» sigue siendo un botón aparte para el lector de pantalla. */}
      <View
        accessible
        accessibilityRole="alert"
        accessibilityLabel={`${titulo}. ${voz.estados.sinConexionCambios}`}
        style={{ gap: espacio.s }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: espacio.s }}>
          <IconoPixel nombre="sinred" tamano={medidas.icono.chico} color="aviso" />
          <Texto estilo="etiqueta" color="aviso" style={{ flexShrink: 1 }}>
            {titulo}
          </Texto>
        </View>
        <Texto estilo="nota" color="textoSuave">
          {voz.estados.sinConexionCambios}
        </Texto>
      </View>
      <View style={{ alignItems: 'flex-start' }}>
        <Boton texto={voz.botones.reintentar} variante="secundario" alPresionar={alReintentar} />
      </View>
    </View>
  );
}
