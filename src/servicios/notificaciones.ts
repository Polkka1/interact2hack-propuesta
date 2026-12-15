import { LogBox, Platform } from 'react-native';

import { voz } from '@/tema';

/**
 * Notificaciones locales del teléfono (HT.4, PRD S19). Funcionan en Expo Go; las push (a todos los teléfonos)
 * no, desde el SDK 53, y quedan para A14.
 *
 * `expo-notifications` se carga recién al primer uso: al cargarse en Expo Go escribe dos advertencias sobre las
 * push que no aplican aquí. Se silencian solo esas.
 */
LogBox.ignoreLogs(['`expo-notifications` functionality is not fully supported in Expo Go', '[expo-notifications] Push notifications']);

const CANAL = 'avisos';

export type ResultadoNotificacion = 'mostrada' | 'sinPermiso' | 'error';

let preparado: Promise<typeof import('expo-notifications')> | null = null;

/** Carga el módulo una vez: la notificación se ve también con la app abierta, y en Android tiene su canal. */
function preparar() {
  preparado ??= (async () => {
    const Notificaciones = await import('expo-notifications');
    Notificaciones.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
      }),
    });
    // Android 13 no muestra la pregunta de permiso si todavía no existe un canal.
    if (Platform.OS === 'android') {
      await Notificaciones.setNotificationChannelAsync(CANAL, {
        name: voz.avisos.canal,
        importance: Notificaciones.AndroidImportance.HIGH,
      });
    }
    return Notificaciones;
  })().catch((error: unknown) => {
    preparado = null;
    throw error;
  });
  return preparado;
}

/** Muestra ahora una notificación del sistema. Pide permiso la primera vez. */
export async function mostrarNotificacion({ titulo, mensaje }: { titulo: string; mensaje: string }): Promise<ResultadoNotificacion> {
  try {
    const Notificaciones = await preparar();
    let permiso = await Notificaciones.getPermissionsAsync();
    if (!permiso.granted && permiso.canAskAgain) {
      permiso = await Notificaciones.requestPermissionsAsync();
    }
    if (!permiso.granted) return 'sinPermiso';
    await Notificaciones.scheduleNotificationAsync({
      content: { title: titulo, body: mensaje },
      trigger: Platform.OS === 'android' ? { channelId: CANAL } : null,
    });
    return 'mostrada';
  } catch {
    return 'error';
  }
}
