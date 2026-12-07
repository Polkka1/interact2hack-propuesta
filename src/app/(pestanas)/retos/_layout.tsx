import { Stack } from 'expo-router';

import { colores } from '@/tema';

/** Lista y detalle de retos dentro de la pestaña Retos (H4.1, H4.2). */
export default function LayoutRetos() {
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colores.fondo } }} />;
}
