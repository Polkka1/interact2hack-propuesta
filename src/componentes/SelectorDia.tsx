import { SelectorOpciones } from './SelectorOpciones';

type Props = {
  dias: readonly { fecha: string; etiqueta: string }[];
  seleccionado: string;
  alCambiar: (fecha: string) => void;
};

/** SelectorDia de DESIGN.md §3: los tres días del evento («VIE 19», «SÁB 20», «DOM 21»). */
export function SelectorDia({ dias, seleccionado, alCambiar }: Props) {
  return (
    <SelectorOpciones
      opciones={dias.map(({ fecha, etiqueta }) => ({ valor: fecha, etiqueta }))}
      seleccionado={seleccionado}
      alCambiar={alCambiar}
    />
  );
}
