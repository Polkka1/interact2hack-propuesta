import { Image } from 'expo-image';

import { aspectoImagen } from '@/logica/edicion';
import type { ImagenReto as Imagen } from '@/logica/retos';
import { colores, grosor } from '@/tema';

type Props = {
  imagen: Imagen;
  /** Lo que lee el lector de pantalla: «Imagen del reto 02, Datos e IA aplicada». */
  etiqueta: string;
};

/**
 * ImagenReto de DESIGN.md §3 (PRD S18): la imagen opcional de un reto a todo el ancho, con su proporción entre
 * 3:4 y 2:1, borde 2 y esquinas rectas. No se recolorea ni lleva filtro.
 */
export function ImagenReto({ imagen, etiqueta }: Props) {
  return (
    <Image
      source={{ uri: imagen.uri }}
      contentFit="cover"
      accessible
      accessibilityRole="image"
      accessibilityLabel={etiqueta}
      style={{
        width: '100%',
        aspectRatio: aspectoImagen(imagen.ancho, imagen.alto),
        borderWidth: grosor.borde,
        borderColor: colores.borde,
        backgroundColor: colores.superficie,
      }}
    />
  );
}
