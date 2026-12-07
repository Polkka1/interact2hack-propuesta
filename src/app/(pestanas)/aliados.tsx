import { SeccionEnEspera } from '@/componentes/SeccionEnEspera';
import { voz } from '@/tema';

/** Aliados: nivel 1, pero el cliente aún no entrega auspiciantes ni mentores (PRD A10). Pantalla de espera (H2.1 CA5). */
export default function Aliados() {
  return <SeccionEnEspera titulo={voz.secciones.aliados} estado={voz.espera.aliados} />;
}
