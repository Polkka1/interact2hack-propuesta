import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BloquesCarga } from '@/componentes/BloquesCarga';
import { CajaNooby } from '@/componentes/CajaNooby';
import { EscenaPixel } from '@/componentes/EscenaPixel';
import { Logo } from '@/componentes/Logo';
import { useSesion } from '@/hooks/useSesion';
import { colores, espacio, medidas, voz } from '@/tema';

/** Cuánto se muestra el splash antes de seguir (H1.1 CA3: entre 1,5 y 3 segundos). */
const DURACION_MS = 2000;

/** Splash con Nooby (H1.1, PRD D11): logo, Nooby en su caja, carga en bloques y la escena pixel. Sin texto. */
export default function Splash() {
  const { usuario, cargando } = useSesion();
  const [tiempoCumplido, setTiempoCumplido] = useState(false);
  const margenes = useSafeAreaInsets();

  useEffect(() => {
    const id = setTimeout(() => setTiempoCumplido(true), DURACION_MS);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (tiempoCumplido && !cargando) router.replace(usuario ? '/agenda' : '/acceso');
  }, [tiempoCumplido, cargando, usuario]);

  return (
    <View
      style={{ flex: 1, backgroundColor: colores.fondo, paddingTop: margenes.top + espacio.xxl }}
      accessible
      accessibilityLabel={voz.accesibilidad.splash}
    >
      <View style={{ flex: 1, alignItems: 'center', gap: espacio.xxl }}>
        <Logo ancho={medidas.logo.splash} />
        <CajaNooby tamano="splash" variante="respira" />
        <BloquesCarga />
      </View>
      <EscenaPixel alto={medidas.escena.splash + margenes.bottom} />
    </View>
  );
}
