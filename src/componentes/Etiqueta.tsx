import { View } from 'react-native';

import { colores, espacio, grosor, type NombreColor } from '@/tema';
import { Texto } from './Texto';

type Variante = 'neutra' | 'categoria' | 'ahora' | 'nuevo';

const ESTILOS: Record<Variante, { fondo: NombreColor | null; borde: NombreColor; texto: NombreColor }> = {
  neutra: { fondo: null, borde: 'bordeControl', texto: 'textoSuave' },
  categoria: { fondo: null, borde: 'primario', texto: 'primario' },
  ahora: { fondo: 'acento', borde: 'acento', texto: 'sobreAcento' },
  nuevo: { fondo: null, borde: 'acento', texto: 'acento' },
};

/** Etiqueta de DESIGN.md §3: texto.etiqueta, borde 2, sin radio. «ahora» es el único uso de fondo lima. */
export function Etiqueta({ texto, variante = 'neutra' }: { texto: string; variante?: Variante }) {
  const estilo = ESTILOS[variante];
  return (
    <View
      style={{
        alignSelf: 'flex-start',
        borderWidth: grosor.borde,
        borderColor: colores[estilo.borde],
        backgroundColor: estilo.fondo ? colores[estilo.fondo] : 'transparent',
        paddingHorizontal: espacio.s,
        paddingVertical: espacio.xs,
      }}
    >
      <Texto estilo="etiqueta" color={estilo.texto}>
        {texto}
      </Texto>
    </View>
  );
}
