import { useEffect, useState } from 'react';

/** Duración de cada cuadro de los sprites animados de Nooby (la misma de nooby-respira.gif). */
export const CUADRO_MS = 100;

/**
 * Índice del cuadro que se ve de una animación de `total` cuadros en bucle. Con `quieto` (reducir movimiento) se
 * queda en el primero.
 */
export function useCuadro(total: number, quieto: boolean) {
  const [cuadro, setCuadro] = useState(0);

  useEffect(() => {
    setCuadro(0);
    if (quieto) return;
    const id = setInterval(() => setCuadro((c) => (c + 1) % total), CUADRO_MS);
    return () => clearInterval(id);
  }, [quieto, total]);

  return cuadro;
}
