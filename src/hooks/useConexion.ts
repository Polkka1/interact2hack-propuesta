import NetInfo from '@react-native-community/netinfo';
import { useEffect, useState } from 'react';

/**
 * Estado de la conexión (PRD S8). Mientras no se sabe, se asume conectado; solo un «no» explícito cuenta como
 * sin conexión.
 */
export function useConexion() {
  const [conectado, setConectado] = useState(true);
  useEffect(
    () =>
      NetInfo.addEventListener((estado) => {
        setConectado(estado.isConnected !== false && estado.isInternetReachable !== false);
      }),
    [],
  );
  return { conectado };
}
