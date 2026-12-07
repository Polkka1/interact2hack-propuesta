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
