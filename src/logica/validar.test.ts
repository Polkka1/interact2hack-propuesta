import { voz } from '@/tema';
import { hayErrores, normalizarCelular, validarEntrada, validarRegistro, type DatosRegistro } from './validar';

const validos: DatosRegistro = {
  nombre: 'Ana',
  apellido: 'Torres',
  correo: 'ana@correo.com',
  celular: '0991234567',
  contrasena: 'segura123',
};

describe('validarRegistro (D2, S12 a S14)', () => {
  it('acepta datos válidos', () => {
    expect(hayErrores(validarRegistro(validos))).toBe(false);
  });

  it('pide nombre y apellido', () => {
    const errores = validarRegistro({ ...validos, nombre: '  ', apellido: '' });
    expect(errores.nombre).toBe(voz.campos.nombre);
    expect(errores.apellido).toBe(voz.campos.apellido);
  });

  it.each(['ana', 'ana@', 'ana@correo', 'ana correo@x.com'])('rechaza el correo «%s»', (correo) => {
    expect(validarRegistro({ ...validos, correo }).correo).toBe(voz.campos.correo);
  });

  it.each(['09912', '0891234567', '09912345678', '099123456a'])('rechaza el celular «%s»', (celular) => {
    expect(validarRegistro({ ...validos, celular }).celular).toBe(voz.campos.celular);
  });

  it('acepta el celular con espacios o guiones', () => {
    expect(validarRegistro({ ...validos, celular: '099 123-4567' }).celular).toBeUndefined();
    expect(normalizarCelular('099 123-4567')).toBe('0991234567');
  });

  it('pide al menos 8 caracteres de contraseña', () => {
    expect(validarRegistro({ ...validos, contrasena: '1234567' }).contrasena).toBe(voz.campos.contrasena);
    expect(validarRegistro({ ...validos, contrasena: '12345678' }).contrasena).toBeUndefined();
  });

  it('solo valida los campos de D2', () => {
    expect(Object.keys(validarRegistro({ nombre: '', apellido: '', correo: '', celular: '', contrasena: '' })).sort()).toEqual(
      ['apellido', 'celular', 'contrasena', 'correo', 'nombre'],
    );
  });
});

describe('validarEntrada (P7)', () => {
  it('pide correo con formato y contraseña', () => {
    expect(validarEntrada({ correo: 'x', contrasena: '' })).toEqual({
      correo: voz.campos.correo,
      contrasena: voz.campos.contrasenaVacia,
    });
    expect(hayErrores(validarEntrada({ correo: 'ana@correo.com', contrasena: 'x' }))).toBe(false);
  });
});
