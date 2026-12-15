import { voz } from '@/tema';

/** Traduce el código de error de Firebase al mensaje de la voz (DESIGN.md §6). Nunca muestra el código. */
export function mensajeDeError(codigo: string | undefined): string {
  switch (codigo) {
    case 'auth/email-already-in-use':
      return voz.errores.correoRegistrado;
    case 'auth/invalid-credential':
    case 'auth/invalid-login-credentials':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
    case 'auth/invalid-email':
      return voz.errores.credenciales;
    case 'auth/too-many-requests':
      return voz.errores.demasiadosIntentos;
    case 'auth/network-request-failed':
    case 'unavailable':
      return voz.errores.sinConexion;
    default:
      return voz.errores.general;
  }
}

/**
 * Error al guardar o borrar contenido desde los formularios del admin (H7.1, H7.2). `permission-denied`: Firestore
 * rechazó la escritura porque la cuenta no es la admin global.
 */
export function mensajeDeEdicion(codigo: string | undefined): string {
  return codigo === 'permission-denied' ? voz.admin.sinPermiso : mensajeDeError(codigo);
}
