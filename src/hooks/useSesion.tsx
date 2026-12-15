import { onAuthStateChanged, type User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import { firebaseConfigurado, obtenerAuth, obtenerDb } from '@/servicios/firebase';
import { useConexion } from './useConexion';

type Sesion = {
  usuario: User | null;
  /** Sesión anónima del modo invitado (PRD S1). */
  esInvitado: boolean;
  cargando: boolean;
  /** Cuenta admin global (PRD D3, S17): existe admins/{uid}. El invitado y el usuario registrado, nunca. */
  esAdmin: boolean;
  /** Mientras se lee admins/{uid}: los formularios del admin esperan en lugar de decir «Solo para la cuenta admin». */
  revisandoAdmin: boolean;
};

const ContextoSesion = createContext<Sesion>({
  usuario: null,
  esInvitado: false,
  cargando: true,
  esAdmin: false,
  revisandoAdmin: false,
});

/** Escucha la sesión de Firebase Authentication, que queda guardada en el teléfono. */
export function ProveedorSesion({ children }: { children: ReactNode }) {
  const { conectado } = useConexion();
  const [usuario, setUsuario] = useState<User | null>(null);
  const [cargando, setCargando] = useState(firebaseConfigurado);
  const [admin, setAdmin] = useState<{ uid: string; esAdmin: boolean } | null>(null);

  useEffect(() => {
    if (!firebaseConfigurado) return;
    return onAuthStateChanged(obtenerAuth(), (nuevo) => {
      setUsuario(nuevo);
      setCargando(false);
    });
  }, []);

  // H7.1 CA1: la cuenta es admin si existe admins/{uid}. Las reglas solo dejan leer el propio documento. Sin
  // conexión no se sabe; se vuelve a revisar cuando regresa.
  const uid = usuario && !usuario.isAnonymous ? usuario.uid : null;
  useEffect(() => {
    if (!uid || !conectado) return;
    let vigente = true;
    getDoc(doc(obtenerDb(), 'admins', uid))
      .then((resultado) => vigente && setAdmin({ uid, esAdmin: resultado.exists() }))
      .catch(() => vigente && setAdmin({ uid, esAdmin: false }));
    return () => {
      vigente = false;
    };
  }, [uid, conectado]);

  const esAdmin = Boolean(uid && admin?.uid === uid && admin.esAdmin);
  const revisandoAdmin = Boolean(uid && admin?.uid !== uid && conectado);

  return (
    <ContextoSesion.Provider value={{ usuario, esInvitado: Boolean(usuario?.isAnonymous), cargando, esAdmin, revisandoAdmin }}>
      {children}
    </ContextoSesion.Provider>
  );
}

export function useSesion() {
  return useContext(ContextoSesion);
}
