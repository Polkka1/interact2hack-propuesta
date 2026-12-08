import { tituloAvisoConexion } from './guardado';

describe('tituloAvisoConexion (HT.1 CA1)', () => {
  it('datos de hoy: solo la hora de Ecuador', () => {
    expect(tituloAvisoConexion('2027-02-19T19:05:00Z', new Date('2027-02-19T22:00:00Z'))).toBe(
      '! Sin conexión · datos de las 14:05',
    );
  });

  it('datos de otro día: fecha y hora', () => {
    expect(tituloAvisoConexion('2027-02-19T19:05:00Z', new Date('2027-02-20T15:00:00Z'))).toBe(
      '! Sin conexión · datos del 19/02, 14:05',
    );
  });

  it('el día cambia a medianoche de Ecuador, no a la de UTC', () => {
    // 23:30 del 19 en Ecuador es 04:30 del 20 en UTC: sigue siendo «hoy» a las 23:50 del 19 en Ecuador.
    expect(tituloAvisoConexion('2027-02-20T04:30:00Z', new Date('2027-02-20T04:50:00Z'))).toBe(
      '! Sin conexión · datos de las 23:30',
    );
    // Y a las 00:10 del 20 en Ecuador ya es otro día.
    expect(tituloAvisoConexion('2027-02-20T04:30:00Z', new Date('2027-02-20T05:10:00Z'))).toBe(
      '! Sin conexión · datos del 19/02, 23:30',
    );
  });
});
