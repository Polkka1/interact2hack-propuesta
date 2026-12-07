import { SeccionEnEspera } from '@/componentes/SeccionEnEspera';
import { voz } from '@/tema';

/** Avisos (Anuncios): nivel 2 del MVP, falta confirmar qué son (PRD A4). Pantalla de espera con Nooby (H2.1 CA5). */
export default function Avisos() {
  return <SeccionEnEspera titulo={voz.secciones.avisos} estado={voz.espera.avisos} />;
}
