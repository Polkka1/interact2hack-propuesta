import { Pressable, View } from 'react-native';

import type { EstadoActividad } from '@/logica/agenda';
import { colores, espacio, grosor, medidas, voz } from '@/tema';
import { Boton } from './Boton';
import { ConSombra } from './ConSombra';
import { Etiqueta } from './Etiqueta';
import { IconoPixel } from './IconoPixel';
import { NoobyCartel } from './NoobyDecoracion';
import { Texto } from './Texto';

type Props = {
  horaInicio: string;
  horaFin: string;
  titulo: string;
  lugar: string;
  estado: EstadoActividad;
  descripcion?: string;
  expandida?: boolean;
  alPresionar?: () => void;
  /** Solo la cuenta admin (H7.1): abierta, la tarjeta muestra «Editar». */
  alEditar?: () => void;
};

const LECTURA: Record<EstadoActividad, string> = { ahora: 'en curso', pasada: 'terminó', proxima: 'próxima' };

/**
 * TarjetaActividad de DESIGN.md §3. «ahora»: borde, sombra y hora en lima con «● AHORA» (E1). «pasada»: todo
 * en textoSuave con «✓ Terminó». El enlace «ver en el mapa» llega con H3.2. Con `alEditar` (cuenta admin, H7.1)
 * la tarjeta se abre aunque no tenga descripción y muestra «Editar».
 */
export function TarjetaActividad({ horaInicio, horaFin, titulo, lugar, estado, descripcion, expandida = false, alPresionar, alEditar }: Props) {
  const ahora = estado === 'ahora';
  const pasada = estado === 'pasada';
  return (
    <ConSombra color="acento" activa={ahora}>
      <Pressable
        onPress={alPresionar}
        disabled={!descripcion && !alEditar}
        accessibilityRole="button"
        accessibilityState={{ expanded: expandida }}
        accessibilityLabel={`${horaInicio} a ${horaFin}, ${titulo}, ${LECTURA[estado]}, ${lugar}`}
        accessibilityHint={expandida ? undefined : alEditar ? voz.admin.verOpciones : descripcion ? voz.agenda.verDescripcion : undefined}
        style={({ pressed }) => ({
          flexDirection: 'row',
          gap: espacio.m,
          padding: espacio.l,
          backgroundColor: pressed ? colores.superficieAlta : colores.superficie,
          borderWidth: grosor.borde,
          borderColor: ahora ? colores.acento : colores.borde,
        })}
      >
        <View style={{ width: medidas.columnaHora }}>
          {ahora ? (
            // Solo la actividad en curso: Nooby sostiene su hora (DESIGN.md §5).
            <NoobyCartel>
              <Texto estilo="hora" color="acento" numberOfLines={1} adjustsFontSizeToFit>
                {horaInicio}
              </Texto>
            </NoobyCartel>
          ) : (
            <Texto estilo="hora" color={pasada ? 'textoSuave' : 'texto'}>
              {horaInicio}
            </Texto>
          )}
          <Texto estilo="nota" color="textoSuave">
            {horaFin}
          </Texto>
        </View>
        <View style={{ flex: 1, gap: espacio.xs }}>
          {ahora ? <Etiqueta texto={voz.agenda.ahora} variante="ahora" /> : null}
          <Texto estilo="subtitulo" color={pasada ? 'textoSuave' : 'texto'}>
            {titulo}
          </Texto>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: espacio.xs }}>
            <IconoPixel nombre="mapa" tamano={medidas.icono.chico} color="textoSuave" />
            <Texto estilo="nota" color="textoSuave" style={{ flex: 1 }}>
              {pasada ? `${voz.agenda.termino} · ${lugar}` : lugar}
            </Texto>
          </View>
          {expandida && descripcion ? (
            <Texto estilo="nota" color={pasada ? 'textoSuave' : 'texto'} style={{ marginTop: espacio.xs }}>
              {descripcion}
            </Texto>
          ) : null}
          {expandida && alEditar ? (
            <View style={{ alignItems: 'flex-start', marginTop: espacio.xs }}>
              <Boton texto={voz.admin.editar} variante="texto" alPresionar={alEditar} etiquetaAccesible={`${voz.admin.editar} ${titulo}`} />
            </View>
          ) : null}
        </View>
      </Pressable>
    </ConSombra>
  );
}
