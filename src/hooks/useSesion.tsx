import { onAuthStateChanged, type User } from 'firebase/auth';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import { firebaseConfigurado, obtenerAuth } from '@/servicios/firebase';

type Sesion = {
  usuario: User | null;
  /** Sesión anónima del modo invitado (PRD S1). */
  esInvitado: boolean;
  cargando: boolean;
};

const ContextoSesion = createContext<Sesion>({ usuario: null, esInvitado: false, cargando: true });

/** Escucha la sesión de Firebase Authentication, que queda guardada en el teléfono. */
export function ProveedorSesion({ children }: { children: ReactNode }) {
  const [sesion, setSesion] = useState<Sesion>({ usuario: null, esInvitado: false, cargando: firebaseConfigurado });

  useEffect(() => {
    if (!firebaseConfigurado) return;
    return onAuthStateChanged(obtenerAuth(), (usuario) =>
      setSesion({ usuario, esInvitado: Boolean(usuario?.isAnonymous), cargando: false }),
    );
  }, []);

  return <ContextoSesion.Provider value={sesion}>{children}</ContextoSesion.Provider>;
}

export function useSesion() {
  return useContext(ContextoSesion);
}
