import { voz } from '@/tema';
import {
  actividadDesdeFormulario,
  aIso,
  aspectoImagen,
  formularioDesdeActividad,
  formularioDesdeReto,
  formularioRetoVacio,
  normalizarHora,
  retoDesdeFormulario,
  siguienteNumero,
  validarActividad,
  validarReto,
  type FormularioActividad,
  type FormularioReto,
} from './edicion';

const actividad: FormularioActividad = {
  dia: '2027-02-19',
  inicio: '9:00',
  fin: '10:30',
  titulo: ' Apertura ',
  lugar: 'Teatro',
  descripcion: '',
};

describe('normalizarHora (H7.1 CA3)', () => {
  it.each([
    ['9:00', '09:00'],
    ['09:00', '09:00'],
    [' 23:59 ', '23:59'],
    ['0:05', '00:05'],
  ])('%s → %s', (entrada, salida) => {
    expect(normalizarHora(entrada)).toBe(salida);
  });

  it.each(['24:00', '12:60', '9', '9.00', '', 'ab:cd', '123:00'])('rechaza «%s»', (entrada) => {
    expect(normalizarHora(entrada)).toBeNull();
  });
});

describe('aIso y formularioDesdeActividad (H7.1 CA2)', () => {
  it('arma el texto ISO con la zona de Ecuador', () => {
    expect(aIso('2027-02-19', '09:00')).toBe('2027-02-19T09:00:00-05:00');
  });

  it('de la actividad guardada al formulario, en hora de Ecuador', () => {
    expect(
      formularioDesdeActividad({
        titulo: 'Cena',
        lugar: 'Hall principal',
        inicio: '2027-02-19T19:30:00-05:00',
        fin: '2027-02-19T20:30:00-05:00',
      }),
    ).toEqual({ dia: '2027-02-19', inicio: '19:30', fin: '20:30', titulo: 'Cena', lugar: 'Hall principal', descripcion: '' });
  });
});

describe('validarActividad (H7.1 CA3)', () => {
  it('un formulario completo no tiene errores', () => {
    expect(validarActividad(actividad)).toEqual({});
  });

  it('título y lugar vacíos', () => {
    const errores = validarActividad({ ...actividad, titulo: '  ', lugar: '' });
    expect(errores.titulo).toBe(voz.admin.campos.titulo);
    expect(errores.lugar).toBe(voz.admin.campos.lugar);
  });

  it('horas con mal formato', () => {
    const errores = validarActividad({ ...actividad, inicio: '9', fin: '25:00' });
    expect(errores.inicio).toBe(voz.admin.campos.hora);
    expect(errores.fin).toBe(voz.admin.campos.hora);
  });

  it('la hora de fin debe ir después de la de inicio', () => {
    expect(validarActividad({ ...actividad, inicio: '10:00', fin: '10:00' }).fin).toBe(voz.admin.campos.horaFin);
    expect(validarActividad({ ...actividad, inicio: '10:00', fin: '9:59' }).fin).toBe(voz.admin.campos.horaFin);
  });

  it('el día debe ser del evento', () => {
    expect(validarActividad({ ...actividad, dia: '2027-02-22' }).dia).toBe(voz.admin.campos.dia);
  });
});

describe('actividadDesdeFormulario (H7.1 CA4)', () => {
  it('recorta los textos, normaliza las horas y omite la descripción vacía', () => {
    expect(actividadDesdeFormulario(actividad)).toEqual({
      titulo: 'Apertura',
      lugar: 'Teatro',
      inicio: '2027-02-19T09:00:00-05:00',
      fin: '2027-02-19T10:30:00-05:00',
    });
  });

  it('incluye la descripción si la hay', () => {
    expect(actividadDesdeFormulario({ ...actividad, descripcion: ' Trae tu cédula. ' }).descripcion).toBe('Trae tu cédula.');
  });
});

const reto: FormularioReto = { numero: '2', nombre: 'Datos', categoria: 'IA', descripcion: 'Texto', imagen: null };
const existentes = [
  { id: 'reto-01', numero: 1 },
  { id: 'reto-02', numero: 2 },
];

describe('siguienteNumero y formularios de reto (H7.2 CA2)', () => {
  it('propone el que sigue al mayor', () => {
    expect(siguienteNumero([{ numero: 3 }, { numero: 5 }, { numero: 1 }])).toBe(6);
    expect(siguienteNumero([])).toBe(1);
    expect(siguienteNumero([{ numero: 99 }])).toBe(99);
  });

  it('un reto nuevo llega con el número sugerido', () => {
    expect(formularioRetoVacio(existentes).numero).toBe('3');
  });

  it('del reto guardado al formulario, con su imagen', () => {
    const imagen = { uri: 'data:image/jpeg;base64,AAAA', ancho: 800, alto: 450 };
    expect(formularioDesdeReto({ numero: 4, nombre: 'N', categoria: 'C', descripcion: 'D', imagen })).toEqual({
      numero: '4',
      nombre: 'N',
      categoria: 'C',
      descripcion: 'D',
      imagen,
    });
  });
});

describe('validarReto (H7.2 CA3)', () => {
  it('al editar, su propio número no cuenta como repetido', () => {
    expect(validarReto(reto, existentes, 'reto-02')).toEqual({});
  });

  it('un número que usa otro reto', () => {
    expect(validarReto(reto, existentes).numero).toBe(voz.admin.campos.numeroUsado.replace('{numero}', '02'));
  });

  it.each(['0', '100', '2.5', '-1', 'dos', ''])('número fuera de rango o no entero: «%s»', (numero) => {
    expect(validarReto({ ...reto, numero }, [], undefined).numero).toBe(voz.admin.campos.numero);
  });

  it('nombre, categoría y descripción vacíos', () => {
    const errores = validarReto({ ...reto, numero: '7', nombre: ' ', categoria: '', descripcion: '' }, existentes);
    expect(errores).toEqual({
      nombre: voz.admin.campos.nombre,
      categoria: voz.admin.campos.categoria,
      descripcion: voz.admin.campos.descripcion,
    });
  });

  it('retoDesdeFormulario convierte el número y recorta los textos', () => {
    expect(retoDesdeFormulario({ ...reto, numero: ' 07 ', nombre: ' Datos ' })).toEqual({
      numero: 7,
      nombre: 'Datos',
      categoria: 'IA',
      descripcion: 'Texto',
      imagen: null,
    });
  });
});

describe('aspectoImagen (H7.2 CA4)', () => {
  it('usa la proporción de la imagen', () => {
    expect(aspectoImagen(800, 450)).toBeCloseTo(16 / 9);
  });

  it('limita las muy verticales a 3:4 y las muy anchas a 2:1', () => {
    expect(aspectoImagen(800, 2000)).toBe(3 / 4);
    expect(aspectoImagen(800, 100)).toBe(2);
  });

  it('sin medidas usa 16:9', () => {
    expect(aspectoImagen(0, 0)).toBeCloseTo(16 / 9);
  });
});
