import { numeroReto, ordenarRetos } from './retos';

describe('retos', () => {
  it('ordena por número sin cambiar la lista original', () => {
    const lista = [{ numero: 3 }, { numero: 1 }, { numero: 2 }];
    expect(ordenarRetos(lista).map((r) => r.numero)).toEqual([1, 2, 3]);
    expect(lista[0].numero).toBe(3);
  });

  it('muestra el número con dos cifras', () => {
    expect(numeroReto(2)).toBe('02');
    expect(numeroReto(12)).toBe('12');
  });
});
