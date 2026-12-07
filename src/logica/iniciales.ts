/** Iniciales del Avatar: primera letra del nombre y del apellido, en mayúsculas («Ana», «Torres» → «AT»). */
export function iniciales(nombre: string, apellido: string) {
  const primera = (texto: string) => texto.trim().charAt(0).toLocaleUpperCase('es');
  return `${primera(nombre)}${primera(apellido)}` || '?';
}
