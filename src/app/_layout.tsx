import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { EstadoPantalla } from '@/componentes/EstadoPantalla';
import { Pantalla } from '@/componentes/Pantalla';
import { ProveedorSesion } from '@/hooks/useSesion';
import { firebaseConfigurado } from '@/servicios/firebase';
import { archivosFuentes, colores, voz } from '@/tema';

// El splash nativo (fondo negro e ícono) se queda hasta que cargan Jersey 10 y Sora.
SplashScreen.preventAutoHideAsync();

export default function Raiz() {
  const [fuentesListas, errorFuentes] = useFonts(archivosFuentes);
  const listo = fuentesListas || Boolean(errorFuentes);

  useEffect(() => {
    if (listo) SplashScreen.hideAsync();
  }, [listo]);

  if (!listo) return null;

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      {firebaseConfigurado ? (
        <ProveedorSesion>
          <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colores.fondo }, animation: 'fade' }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="acceso" />
            <Stack.Screen name="(pestanas)" />
            <Stack.Screen name="perfil" options={{ animation: 'slide_from_right' }} />
            {/* Formularios de la cuenta admin (H7.1, H7.2): sin barra de pestañas. */}
            <Stack.Screen name="editar/actividad" options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="editar/reto" options={{ animation: 'slide_from_right' }} />
          </Stack>
        </ProveedorSesion>
      ) : (
        <Pantalla>
          <EstadoPantalla tipo="error" titulo={voz.errores.sinConfiguracion.titulo} mensaje={voz.errores.sinConfiguracion.mensaje} />
        </Pantalla>
      )}
    </SafeAreaProvider>
  );
}
