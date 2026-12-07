import { Image } from 'react-native';

import { medidas, voz } from '@/tema';

const LOGO = require('../../assets/marca/logo-i2h.png');
const fuente = Image.resolveAssetSource(LOGO);
/** Proporción del archivo del cliente; se respeta siempre (DESIGN.md §5: no se deforma). */
const PROPORCION = fuente?.width && fuente.height ? fuente.height / fuente.width : 264 / 560;

/** Logo del cliente sin modificar, siempre sobre fondo oscuro y de al menos 96 de ancho (DESIGN.md §5). */
export function Logo({ ancho = medidas.logo.splash }: { ancho?: number }) {
  const anchoFinal = Math.max(ancho, medidas.logo.minimo);
  return (
    <Image
      source={LOGO}
      style={{ width: anchoFinal, height: anchoFinal * PROPORCION }}
      resizeMode="contain"
      accessibilityRole="image"
      accessibilityLabel={voz.accesibilidad.logo}
    />
  );
}
