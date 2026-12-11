import { Pressable, View } from 'react-native';

import { numeroReto } from '@/logica/retos';
import { colores, espacio, grosor, medidas, tamanos } from '@/tema';
import { Etiqueta } from './Etiqueta';
import { NoobyCartel } from './NoobyDecoracion';
import { Texto } from './Texto';

type Props = {
  numero: number;
  nombre: string;
  categoria: string;
  descripcion: string;
  alPresionar: () => void;
};

/**
 * TarjetaReto de DESIGN.md §3. Solo informa (D7): toda la tarjeta abre el detalle y no hay botones de
 * inscripción ni de entrega.
 */
export function TarjetaReto({ numero, nombre, categoria, descripcion, alPresionar }: Props) {
  const num = numeroReto(numero);
  return (
    <Pressable
      onPress={alPresionar}
      accessibilityRole="button"
      accessibilityLabel={`Reto ${num}, ${nombre}, categoría ${categoria}`}
      style={({ pressed }) => ({
        flexDirection: 'row',
        gap: espacio.m,
        padding: espacio.l,
        backgroundColor: pressed ? colores.superficieAlta : colores.superficie,
        borderWidth: grosor.borde,
        borderColor: colores.borde,
      })}
    >
      <NoobyCartel style={{ width: medidas.columnaNumero, alignSelf: 'flex-start' }}>
        <Texto estilo="hora" tamano={tamanos.numeroReto} color="primario" numberOfLines={1} adjustsFontSizeToFit>
          {num}
        </Texto>
      </NoobyCartel>
      <View style={{ flex: 1, gap: espacio.xs }}>
        <Etiqueta texto={categoria} variante="categoria" />
        <Texto estilo="subtitulo">{nombre}</Texto>
        <Texto estilo="nota" color="textoSuave" numberOfLines={2}>
          {descripcion}
        </Texto>
      </View>
    </Pressable>
  );
}
