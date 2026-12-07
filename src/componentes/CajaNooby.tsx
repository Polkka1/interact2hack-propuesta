import { Image, View } from 'react-native';

import { colores, grosor, medidas } from '@/tema';
import { ConSombra } from './ConSombra';

const NOOBY = {
  cuerpo: require('../../assets/marca/nooby.png'),
  fuego: require('../../assets/marca/nooby-fuego.png'),
};

type Props = {
  tamano?: 'splash' | 'estado';
  variante?: 'cuerpo' | 'fuego';
};

/**
 * CajaNooby de DESIGN.md §3 y §5: Nooby del cliente, sin modificar, dentro de su caja lavanda con borde y
 * sombra dura. Es decorativo: el texto que lo acompaña dice lo que pasa.
 */
export function CajaNooby({ tamano = 'estado', variante = 'cuerpo' }: Props) {
  const lado = medidas.cajaNooby[tamano];
  const imagen = lado * medidas.noobyEnCaja;
  return (
    <ConSombra color="profundo">
      <View
        style={{
          width: lado,
          height: lado,
          backgroundColor: colores.cajaNooby,
          borderWidth: grosor.borde,
          borderColor: colores.sobrePrimario,
          alignItems: 'center',
          justifyContent: 'center',
        }}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        <Image source={NOOBY[variante]} style={{ width: imagen, height: imagen }} resizeMode="contain" />
      </View>
    </ConSombra>
  );
}
