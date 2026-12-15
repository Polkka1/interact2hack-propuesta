import { View } from 'react-native';

import type { ImagenReto as Imagen } from '@/logica/retos';
import { colores, espacio, fuentes, grosor, tamanos, voz } from '@/tema';
import { Boton } from './Boton';
import { ImagenReto } from './ImagenReto';
import { Texto } from './Texto';

type Props = {
  imagen: Imagen | null;
  /** Lo que lee el lector de pantalla sobre la imagen elegida. */
  etiquetaImagen: string;
  alElegir: () => void;
  alQuitar: () => void;
  cargando?: boolean;
};

const PROPORCION_VACIO = 16 / 9;

/**
 * SelectorImagen de DESIGN.md §3 (H7.2, PRD S18): el espacio opcional para la imagen de un reto, con la vista
 * previa, «Elegir imagen» (o «Cambiar imagen») y «Quitar imagen».
 */
export function SelectorImagen({ imagen, etiquetaImagen, alElegir, alQuitar, cargando = false }: Props) {
  return (
    <View style={{ gap: espacio.s }}>
      <Texto estilo="nota" style={{ fontFamily: fuentes.textoSemi, fontSize: tamanos.etiquetaCampo }}>
        {voz.admin.etiquetas.imagen}
      </Texto>
      {imagen ? (
        <ImagenReto imagen={imagen} etiqueta={etiquetaImagen} />
      ) : (
        <View
          style={{
            aspectRatio: PROPORCION_VACIO,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: colores.superficie,
            borderWidth: grosor.borde,
            borderColor: colores.bordeControl,
          }}
        >
          <Texto estilo="nota" color="textoSuave">
            {voz.admin.imagen.sinImagen}
          </Texto>
        </View>
      )}
      <Texto estilo="nota" color="textoSuave">
        {voz.admin.ayudas.imagen}
      </Texto>
      <Boton
        texto={imagen ? voz.admin.imagen.cambiar : voz.admin.imagen.elegir}
        variante="secundario"
        alPresionar={alElegir}
        cargando={cargando}
      />
      {imagen && !cargando ? <Boton texto={voz.admin.imagen.quitar} variante="texto" alPresionar={alQuitar} /> : null}
    </View>
  );
}
