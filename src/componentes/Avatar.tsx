import { View } from 'react-native';

import { colores, grosor, medidas } from '@/tema';
import { Texto } from './Texto';

type Tamano = keyof typeof medidas.inicialesAvatar;

/** Avatar de DESIGN.md §3: cuadrado profundo con borde primario e iniciales en Jersey 10. La foto es H6.2. */
export function Avatar({ iniciales, tamano = medidas.avatar.encabezado }: { iniciales: string; tamano?: Tamano }) {
  return (
    <View
      style={{
        width: tamano,
        height: tamano,
        backgroundColor: colores.profundo,
        borderWidth: grosor.borde,
        borderColor: colores.primario,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Texto estilo="etiqueta" tamano={medidas.inicialesAvatar[tamano]} style={{ letterSpacing: 0 }}>
        {iniciales}
      </Texto>
    </View>
  );
}
