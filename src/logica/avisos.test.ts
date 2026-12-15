import { crearAvisoPrueba, marcarLeido, ordenarAvisos } from './avisos';

const TEXTOS = { titulo: 'Aviso de prueba', mensaje: 'Así te llega un aviso.' };

describe('crearAvisoPrueba', () => {
  const ahora = new Date('2027-02-19T14:05:00-05:00');

  it('crea un aviso de prueba no leído con la hora de ahora', () => {
    expect(crearAvisoPrueba(ahora, 1, TEXTOS)).toEqual({
      id: 'prueba-1',
      titulo: 'Aviso de prueba',
      mensaje: 'Así te llega un aviso.',
      publicado: ahora.toISOString(),
      leido: false,
      esPrueba: true,
    });
  });

  it('numera el título desde el segundo aviso', () => {
    expect(crearAvisoPrueba(ahora, 2, TEXTOS).titulo).toBe('Aviso de prueba 2');
    expect(crearAvisoPrueba(ahora, 3, TEXTOS).id).toBe('prueba-3');
  });
});

describe('ordenarAvisos', () => {
  it('pone el más reciente primero sin cambiar la lista original', () => {
    const lista = [
      { id: 'a', publicado: '2027-02-19T14:00:00.000Z' },
      { id: 'c', publicado: '2027-02-19T16:00:00.000Z' },
      { id: 'b', publicado: '2027-02-19T15:00:00.000Z' },
    ];
    expect(ordenarAvisos(lista).map((a) => a.id)).toEqual(['c', 'b', 'a']);
    expect(lista.map((a) => a.id)).toEqual(['a', 'c', 'b']);
  });
});

describe('marcarLeido', () => {
  it('marca solo el aviso indicado', () => {
    const lista = [
      { id: 'a', leido: false },
      { id: 'b', leido: false },
    ];
    expect(marcarLeido(lista, 'b')).toEqual([
      { id: 'a', leido: false },
      { id: 'b', leido: true },
    ]);
    expect(lista[1].leido).toBe(false);
  });
});
