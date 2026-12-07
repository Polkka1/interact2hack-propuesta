import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

/** Verdadero si la persona activó «reducir movimiento» en el teléfono (DESIGN.md §7). */
export function useReducirMovimiento() {
  const [reducir, setReducir] = useState(false);
  useEffect(() => {
    let activo = true;
    AccessibilityInfo.isReduceMotionEnabled().then((valor) => activo && setReducir(valor));
    const suscripcion = AccessibilityInfo.addEventListener('reduceMotionChanged', setReducir);
    return () => {
      activo = false;
      suscripcion.remove();
    };
  }, []);
  return reducir;
}
