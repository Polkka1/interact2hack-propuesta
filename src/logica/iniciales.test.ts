import { iniciales } from './iniciales';

describe('iniciales', () => {
  it('usa la primera letra de nombre y apellido', () => {
    expect(iniciales('Ana', 'Torres')).toBe('AT');
    expect(iniciales(' ñandú ', 'élan')).toBe('ÑÉ');
  });

  it('funciona con un solo dato o ninguno', () => {
    expect(iniciales('ana@correo.com', '')).toBe('A');
    expect(iniciales('', '')).toBe('?');
  });
});
