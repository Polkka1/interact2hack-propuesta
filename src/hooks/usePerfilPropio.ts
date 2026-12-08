import { useMemo } from 'react';

import { iniciales } from '@/logica/iniciales';
import { useDocumento } from './useDocumento';
import { useSesion } from './useSesion';

export type Perfil = { nombre: string; apellido: string; correo: string; celular: string };

/** Lee solo usuarios/{uid} de la propia cuenta (PRD D4). El invitado no tiene perfil. */
export function usePerfilPropio() {
  const { usuario, esInvitado } = useSesion();
  const uid = usuario && !esInvitado ? usuario.uid : undefined;
  const { estado, dato, reintentar, guardado } = useDocumento<Perfil>('usuarios', uid);
  const letras = useMemo(
    () => (dato ? iniciales(dato.nombre, dato.apellido) : iniciales(usuario?.email ?? '', '')),
    [dato, usuario],
  );
  return { estado, perfil: dato, iniciales: letras, reintentar, guardado };
}
