import { EncabezadoPantalla } from './EncabezadoPantalla';
import { EstadoPantalla } from './EstadoPantalla';
import { Pantalla } from './Pantalla';

/**
 * Sección que todavía no tiene contenido (DESIGN.md §4, «Secciones en espera»): encabezado, Nooby y su texto.
 * Nunca una pantalla en blanco.
 */
export function SeccionEnEspera({ titulo, estado }: { titulo: string; estado: { titulo: string; mensaje: string } }) {
  return (
    <Pantalla areaInferior={false}>
      <EncabezadoPantalla titulo={titulo} />
      <EstadoPantalla tipo="vacio" titulo={estado.titulo} mensaje={estado.mensaje} />
    </Pantalla>
  );
}
