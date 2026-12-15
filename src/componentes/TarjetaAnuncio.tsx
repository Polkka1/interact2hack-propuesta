import { Pressable, View } from 'react-native';

import { colores, espacio, grosor, toque, voz } from '@/tema';
import { Etiqueta } from './Etiqueta';
import { Texto } from './Texto';

type Props = {
  titulo: string;
  mensaje: string;
  hora: string;
  leido: boolean;
  /** Toque sobre un aviso no leído: lo marca como leído. */
  alPresionar?: () => void;
};

/**
 * TarjetaAnuncio de DESIGN.md §3. No leído: borde izquierdo de 6 en `primario` y «● NUEVO». Leído: borde normal y
 * «Leído». Son avisos de la organización, nunca publicidad (PRD D10, S2).
 */
export function TarjetaAnuncio({ titulo, mensaje, hora, leido, alPresionar }: Props) {
  const etiqueta = (leido ? voz.avisos.etiquetaLeido : voz.avisos.etiquetaNuevo).replace('{titulo}', titulo).replace('{hora}', hora);
  return (
    <Pressable
      onPress={alPresionar}
      disabled={leido || !alPresionar}
      accessibilityRole="button"
      accessibilityLabel={etiqueta}
      accessibilityHint={leido ? undefined : voz.avisos.marcarLeido}
      style={({ pressed }) => ({
        minHeight: toque.minimo,
        gap: espacio.xs,
        padding: espacio.l,
        backgroundColor: pressed ? colores.superficieAlta : colores.superficie,
        borderWidth: grosor.borde,
        borderLeftWidth: leido ? grosor.borde : grosor.anuncioNuevo,
        borderColor: colores.borde,
        borderLeftColor: leido ? colores.borde : colores.primario,
      })}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: espacio.s }}>
        <Texto estilo="nota" color="textoSuave">
          {hora}
        </Texto>
        {leido ? (
          <Texto estilo="nota" color="textoSuave">
            {voz.avisos.leido}
          </Texto>
        ) : (
          <Etiqueta texto={voz.avisos.nuevo} variante="nuevo" />
        )}
      </View>
      <Texto estilo="subtitulo">{titulo}</Texto>
      <Texto estilo="cuerpo">{mensaje}</Texto>
    </Pressable>
  );
}
