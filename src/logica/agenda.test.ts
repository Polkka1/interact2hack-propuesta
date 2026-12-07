import { actividadesDelDia, ahoraDesde, diaDe, diaInicial, estadoActividad, estadosDelDia, formatoHora } from './agenda';

const act = (inicio: string, fin: string) => ({ inicio: `2027-02-20T${inicio}:00-05:00`, fin: `2027-02-20T${fin}:00-05:00` });
const a = (hora: string) => new Date(`2027-02-20T${hora}:00-05:00`);

describe('formatoHora y diaDe (hora de Ecuador)', () => {
  it('muestra la hora en 24 horas', () => {
    expect(formatoHora('2027-02-19T09:00:00-05:00')).toBe('09:00');
    expect(formatoHora('2027-02-19T22:30:00-05:00')).toBe('22:30');
    expect(formatoHora('2027-02-20T03:00:00Z')).toBe('22:00');
  });

  it('calcula el día en Ecuador, no en UTC', () => {
    expect(diaDe('2027-02-19T23:30:00-05:00')).toBe('2027-02-19');
  });
});

describe('actividadesDelDia (E1)', () => {
  it('filtra por día y ordena por hora de inicio', () => {
    const lista = [
      { id: 'b', inicio: '2027-02-19T18:00:00-05:00' },
      { id: 'otro', inicio: '2027-02-20T08:00:00-05:00' },
      { id: 'a', inicio: '2027-02-19T16:30:00-05:00' },
    ];
    expect(actividadesDelDia(lista, '2027-02-19').map((x) => x.id)).toEqual(['a', 'b']);
  });
});

describe('estadoActividad', () => {
  const mentorias = act('10:00', '13:00');
  it('próxima antes del inicio', () => expect(estadoActividad(mentorias, a('09:59'))).toBe('proxima'));
  it('ahora desde el inicio, inclusive', () => expect(estadoActividad(mentorias, a('10:00'))).toBe('ahora'));
  it('ahora hasta antes del fin', () => expect(estadoActividad(mentorias, a('12:59'))).toBe('ahora'));
  it('pasada desde el fin', () => expect(estadoActividad(mentorias, a('13:00'))).toBe('pasada'));
});

describe('estadosDelDia: una sola «ahora»', () => {
  it('si se solapan, queda la que empezó más tarde', () => {
    const lista = [act('08:00', '09:30'), act('09:00', '12:00'), act('10:00', '13:00'), act('15:00', '16:00')];
    expect(estadosDelDia(lista, a('10:30'))).toEqual(['pasada', 'proxima', 'ahora', 'proxima']);
  });
});

describe('diaInicial', () => {
  it('abre en el día de hoy si es del evento', () => expect(diaInicial(a('12:00'))).toBe('2027-02-20'));
  it('si no, en el primer día', () => expect(diaInicial(new Date('2026-12-07T12:00:00-05:00'))).toBe('2027-02-19'));
});

describe('ahoraDesde (S15)', () => {
  const real = new Date('2026-12-07T12:00:00Z');
  it('usa la hora de demostración válida', () => expect(ahoraDesde('2027-02-20T11:00:00-05:00', real)).toEqual(a('11:00')));
  it('ignora una hora de demostración vacía o inválida', () => {
    expect(ahoraDesde(undefined, real)).toBe(real);
    expect(ahoraDesde('mañana', real)).toBe(real);
  });
});
