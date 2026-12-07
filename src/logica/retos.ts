export type Reto = {
  numero: number;
  nombre: string;
  categoria: string;
  descripcion: string;
  esPrueba?: boolean;
};

/** Retos ordenados por número (H4.1). No cambia la lista original. */
export function ordenarRetos<T extends Pick<Reto, 'numero'>>(retos: readonly T[]): T[] {
  return [...retos].sort((a, b) => a.numero - b.numero);
}

/** Número de reto con dos cifras: 2 → «02». */
export function numeroReto(numero: number) {
  return String(numero).padStart(2, '0');
}
