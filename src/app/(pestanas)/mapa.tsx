import { SeccionEnEspera } from '@/componentes/SeccionEnEspera';
import { voz } from '@/tema';

/** Mapa: nivel 2 del MVP, espera el plano del lugar (PRD A6). Pantalla de espera con Nooby (H2.1 CA5). */
export default function Mapa() {
  return <SeccionEnEspera titulo={voz.secciones.mapa} estado={voz.espera.mapa} />;
}
