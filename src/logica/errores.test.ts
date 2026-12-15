import { voz } from '@/tema';
import { mensajeDeEdicion, mensajeDeError } from './errores';

describe('mensajeDeError', () => {
  it('correo ya registrado (H1.2 CA4)', () => {
    expect(mensajeDeError('auth/email-already-in-use')).toBe(voz.errores.correoRegistrado);
  });

  it.each(['auth/invalid-credential', 'auth/wrong-password', 'auth/user-not-found'])('credenciales: %s (H1.3 CA3)', (codigo) => {
    expect(mensajeDeError(codigo)).toBe(voz.errores.credenciales);
  });

  it('sin conexión (HT.1 CA4)', () => {
    expect(mensajeDeError('auth/network-request-failed')).toBe(voz.errores.sinConexion);
  });

  it('cualquier otro error da el mensaje general, sin el código', () => {
    expect(mensajeDeError('auth/algo-raro')).toBe(voz.errores.general);
    expect(mensajeDeError(undefined)).toBe(voz.errores.general);
  });
});

describe('mensajeDeEdicion', () => {
  it('Firestore rechaza la escritura: la cuenta no es admin (H7.1 CA6)', () => {
    expect(mensajeDeEdicion('permission-denied')).toBe(voz.admin.sinPermiso);
  });

  it('sin conexión y el resto, igual que mensajeDeError', () => {
    expect(mensajeDeEdicion('unavailable')).toBe(voz.errores.sinConexion);
    expect(mensajeDeEdicion('internal')).toBe(voz.errores.general);
  });

  it('el registro no confunde permission-denied con el error del admin', () => {
    expect(mensajeDeError('permission-denied')).toBe(voz.errores.general);
  });
});
