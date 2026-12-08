import {
  createUserWithEmailAndPassword,
  deleteUser,
  signInAnonymously,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';

import { normalizarCelular, type DatosRegistro } from '@/logica/validar';
import { obtenerAuth, obtenerDb } from './firebase';
import { borrarGuardadosDeSesion } from './guardado';

/**
 * Crea la cuenta (D1) y guarda solo los datos de D2 en usuarios/{uid}. La contraseña la maneja Firebase
 * Authentication y no se guarda en Firestore.
 */
export async function crearCuenta(datos: DatosRegistro) {
  const correo = datos.correo.trim();
  const credencial = await createUserWithEmailAndPassword(obtenerAuth(), correo, datos.contrasena);
  try {
    await setDoc(doc(obtenerDb(), 'usuarios', credencial.user.uid), {
      nombre: datos.nombre.trim(),
      apellido: datos.apellido.trim(),
      correo,
      celular: normalizarCelular(datos.celular),
      creado: serverTimestamp(),
    });
  } catch (error) {
    // Sin usuarios/{uid} la cuenta queda sin perfil: se borra para que la persona pueda crearla otra vez.
    await deleteUser(credencial.user).catch(() => signOut(obtenerAuth()));
    throw error;
  }
}

export async function entrar(correo: string, contrasena: string) {
  await signInWithEmailAndPassword(obtenerAuth(), correo.trim(), contrasena);
}

/** Modo invitado (S1): sesión anónima, sin datos personales. */
export async function entrarComoInvitado() {
  await signInAnonymously(obtenerAuth());
}

/** Cierra la sesión y borra lo guardado en memoria, incluido el perfil (HT.1 CA7). */
export async function salir() {
  await signOut(obtenerAuth());
  borrarGuardadosDeSesion();
}
