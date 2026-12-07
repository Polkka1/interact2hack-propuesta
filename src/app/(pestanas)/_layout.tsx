import { Redirect } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';

import { BarraNavegacion } from '@/componentes/BarraNavegacion';
import { useSesion } from '@/hooks/useSesion';
import { colores, voz } from '@/tema';

/**
 * Navegación principal (H2.1): Agenda, Retos, Mapa, Aliados y Avisos. El Perfil se abre desde el avatar del
 * encabezado. Con el splash y el acceso son las 8 secciones del PRD §4.
 */
export default function LayoutPestanas() {
  const { usuario, cargando } = useSesion();
  if (!cargando && !usuario) return <Redirect href="/acceso" />;

  return (
    <Tabs
      tabBar={(props) => <BarraNavegacion {...props} />}
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colores.fondo } }}
    >
      <Tabs.Screen name="agenda" options={{ title: voz.secciones.agenda }} />
      <Tabs.Screen name="retos" options={{ title: voz.secciones.retos }} />
      <Tabs.Screen name="mapa" options={{ title: voz.secciones.mapa }} />
      <Tabs.Screen name="aliados" options={{ title: voz.secciones.aliados }} />
      <Tabs.Screen name="avisos" options={{ title: voz.secciones.avisos }} />
    </Tabs>
  );
}
