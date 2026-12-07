import { voz } from '@/tema';

// Reglas del registro y del inicio de sesión: PRD D2 y supuestos S12 a S14.

export type DatosRegistro = {
  nombre: string;
  apellido: string;
  correo: string;
  celular: string;
  contrasena: string;
};

export type CampoRegistro = keyof DatosRegistro;
export type ErroresCampos<C extends string> = Partial<Record<C, string>>;

const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CELULAR_ECUADOR = /^09\d{8}$/;
export const MINIMO_CONTRASENA = 8;

export function esCorreo(valor: string) {
  return CORREO.test(valor.trim());
}

/** El celular se guarda solo con dígitos: «099 123 4567» → «0991234567». */
export function normalizarCelular(valor: string) {
  return valor.replace(/[\s-]/g, '');
}

export function esCelular(valor: string) {
  return CELULAR_ECUADOR.test(normalizarCelular(valor));
}

export function validarRegistro(datos: DatosRegistro): ErroresCampos<CampoRegistro> {
  const errores: ErroresCampos<CampoRegistro> = {};
  if (!datos.nombre.trim()) errores.nombre = voz.campos.nombre;
  if (!datos.apellido.trim()) errores.apellido = voz.campos.apellido;
  if (!esCorreo(datos.correo)) errores.correo = voz.campos.correo;
  if (!esCelular(datos.celular)) errores.celular = voz.campos.celular;
  if (datos.contrasena.length < MINIMO_CONTRASENA) errores.contrasena = voz.campos.contrasena;
  return errores;
}

export function validarEntrada(datos: { correo: string; contrasena: string }): ErroresCampos<'correo' | 'contrasena'> {
  const errores: ErroresCampos<'correo' | 'contrasena'> = {};
  if (!esCorreo(datos.correo)) errores.correo = voz.campos.correo;
  if (!datos.contrasena) errores.contrasena = voz.campos.contrasenaVacia;
  return errores;
}

export function hayErrores(errores: object) {
  return Object.keys(errores).length > 0;
}
