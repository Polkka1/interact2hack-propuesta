import { LUGARES, PLANO, alternarSeleccion, etiquetaLugar, posicionPunto, textoSeleccion } from './mapa';

describe('mapa', () => {
  it('tiene 12 lugares numerados del 1 al 12, sin repetir', () => {
    expect(LUGARES.map((l) => l.numero)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(new Set(LUGARES.map((l) => l.nombre)).size).toBe(12);
  });

  it('pone cada lugar dentro del plano', () => {
    for (const l of LUGARES) {
      expect(l.x).toBeGreaterThanOrEqual(0);
      expect(l.x).toBeLessThanOrEqual(PLANO.ancho);
      expect(l.y).toBeGreaterThanOrEqual(0);
      expect(l.y).toBeLessThanOrEqual(PLANO.alto);
    }
  });

  it('deja al menos 30 pixeles entre dos puntos, así uno de 28 no tapa a otro en el teléfono más angosto', () => {
    for (const a of LUGARES) {
      for (const b of LUGARES) {
        if (a.numero >= b.numero) continue;
        expect(Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y))).toBeGreaterThanOrEqual(30);
      }
    }
  });

  it('centra el punto en el lugar y escala con el ancho del plano', () => {
    const lugar = { numero: 1, nombre: 'Prueba', x: 144, y: 240 };
    expect(posicionPunto(lugar, 288, 28)).toEqual({ left: 130, top: 226 });
    expect(posicionPunto(lugar, 576, 28)).toEqual({ left: 274, top: 466 });
  });

  it('no deja que el punto se salga del plano', () => {
    expect(posicionPunto({ numero: 1, nombre: 'Esquina', x: 0, y: 0 }, 288, 28)).toEqual({ left: 0, top: 0 });
    expect(posicionPunto({ numero: 2, nombre: 'Esquina', x: 288, y: 480 }, 288, 28)).toEqual({ left: 260, top: 452 });
  });

  it('arma la etiqueta del lector de pantalla y la línea de selección', () => {
    const coliseo = LUGARES[9];
    expect(etiquetaLugar(coliseo)).toBe('Lugar 10, Coliseo Alexandros');
    expect(textoSeleccion(coliseo)).toBe('● 10 · Coliseo Alexandros');
  });

  it('selecciona un lugar y lo desmarca al tocarlo otra vez', () => {
    expect(alternarSeleccion(null, 3)).toBe(3);
    expect(alternarSeleccion(3, 5)).toBe(5);
    expect(alternarSeleccion(5, 5)).toBeNull();
  });
});
