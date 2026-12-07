import Svg, { Path } from 'react-native-svg';

import { colores, medidas, type NombreColor } from '@/tema';

/** Cuadrículas de 12 × 12 del brand board: cada «#» es un pixel. */
const CUADRICULAS = {
  agenda: ['..#......#..', '############', '#..........#', '############', '#..........#', '#.##.##.##.#', '#..........#', '#.##.##.##.#', '#..........#', '#.##.......#', '#..........#', '############'],
  retos: ['..########..', '#.########.#', '#.########.#', '.#.######.#.', '...######...', '....####....', '.....##.....', '.....##.....', '....####....', '...######...', '...######...', '............'],
  mapa: ['....####....', '...######...', '..###..###..', '..##....##..', '..###..###..', '...######...', '....####....', '....####....', '.....##.....', '.....##.....', '............', '.##########.'],
  aliados: ['.....##.....', '.....##.....', '....####....', '############', '.##########.', '..########..', '...######...', '...######...', '..###..###..', '..##....##..', '.##......##.', '............'],
  anuncios: ['.........##.', '.......####.', '.....######.', '####.######.', '####.######.', '####.######.', '####.######.', '.##..######.', '.##....####.', '.##......##.', '.##.........', '............'],
  sinred: ['#...........', '.#..####....', '..#.....##..', '...#......#.', '..#.#.##....', '...#.#..#...', '....#.#.....', '.....#.#....', '......#.#...', '.....##..#..', '.....##...#.', '...........#'],
} as const;

export type NombreIcono = keyof typeof CUADRICULAS;

/** Convierte una cuadrícula en un solo trazo: un cuadrado de 1 × 1 por pixel. */
function trazo(filas: readonly string[]) {
  let d = '';
  filas.forEach((fila, y) => {
    [...fila].forEach((celda, x) => {
      if (celda === '#') d += `M${x} ${y}h1v1h-1z`;
    });
  });
  return d;
}

const TRAZOS = Object.fromEntries(
  Object.entries(CUADRICULAS).map(([nombre, filas]) => [nombre, trazo(filas)]),
) as Record<NombreIcono, string>;

type Props = {
  nombre: NombreIcono;
  tamano?: number;
  color?: NombreColor;
};

/** IconoPixel de DESIGN.md §3: sin antialias, decorativo (el texto de al lado dice qué es). */
export function IconoPixel({ nombre, tamano = medidas.icono.chico, color = 'texto' }: Props) {
  return (
    <Svg width={tamano} height={tamano} viewBox="0 0 12 12" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Path d={TRAZOS[nombre]} fill={colores[color]} />
    </Svg>
  );
}
