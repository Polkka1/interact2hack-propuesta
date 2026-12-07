import { useEffect, useState } from 'react';
import { View } from 'react-native';

import { useReducirMovimiento } from '@/hooks/useReducirMovimiento';
import { colores, espacio, grosor, medidas } from '@/tema';

const BLOQUES = 5;
const INTERVALO_MS = 200;

/** Cinco bloques que se llenan en orden (DESIGN.md, EstadoPantalla cargando). Quietos con reducir movimiento. */
export function BloquesCarga() {
  const reducir = useReducirMovimiento();
  const [llenos, setLlenos] = useState(BLOQUES);

  useEffect(() => {
    if (reducir) {
      setLlenos(BLOQUES);
      return;
    }
    const id = setInterval(() => setLlenos((n) => (n >= BLOQUES ? 0 : n + 1)), INTERVALO_MS);
    return () => clearInterval(id);
  }, [reducir]);

  return (
    <View style={{ flexDirection: 'row', gap: espacio.xs }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {Array.from({ length: BLOQUES }, (_, i) => (
        <View
          key={i}
          style={{
            width: medidas.bloqueCarga,
            height: medidas.bloqueCarga,
            borderWidth: grosor.borde,
            borderColor: colores.primario,
            backgroundColor: i < llenos ? colores.primario : 'transparent',
          }}
        />
      ))}
    </View>
  );
}
