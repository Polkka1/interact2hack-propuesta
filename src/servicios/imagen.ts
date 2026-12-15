import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import { launchImageLibraryAsync } from 'expo-image-picker';

import { IMAGEN_RETO } from '@/logica/edicion';
import type { ImagenReto } from '@/logica/retos';

/** La imagen sigue pasando el máximo con la compresión más fuerte. */
export class ImagenPesada extends Error {}

/**
 * Imagen opcional de un reto (H7.2, PRD S18). Abre la galería del teléfono (en imágenes no hace falta pedir
 * permiso antes), reduce la imagen a 800 px de ancho y la devuelve como data URI JPEG en base64 para guardarla
 * dentro de retos/{id}. `null` si la persona cancela.
 */
export async function elegirImagenReto(): Promise<ImagenReto | null> {
  const resultado = await launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    // Solo Android: en iOS el recorte siempre es cuadrado.
    aspect: [16, 9],
    quality: 1,
  });
  if (resultado.canceled || !resultado.assets?.length) return null;
  const original = resultado.assets[0];

  const contexto = ImageManipulator.manipulate(original.uri);
  // Una imagen más angosta que 800 no se agranda.
  if (original.width > IMAGEN_RETO.ancho) contexto.resize({ width: IMAGEN_RETO.ancho, height: null });
  const reducida = await contexto.renderAsync();

  for (const compress of IMAGEN_RETO.compresiones) {
    const guardada = await reducida.saveAsync({ format: SaveFormat.JPEG, compress, base64: true });
    if (!guardada.base64) continue;
    const uri = `data:image/jpeg;base64,${guardada.base64}`;
    if (uri.length <= IMAGEN_RETO.maximoCaracteres) return { uri, ancho: guardada.width, alto: guardada.height };
  }
  throw new ImagenPesada();
}
