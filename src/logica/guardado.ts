import { voz } from '@/tema';
import { diaDe, formatoHora } from './agenda';

/**
 * Título de AvisoConexion (HT.1, PRD S8): de qué hora son los datos guardados, en hora de Ecuador.
 * «! Sin conexión · datos de las 14:05» si son de hoy; «… datos del 19/02, 14:05» si son de otro día.
 */
export function tituloAvisoConexion(guardado: string, ahora: Date = new Date()) {
  const hora = formatoHora(guardado);
  const dia = diaDe(guardado);
  if (dia === diaDe(ahora)) return voz.estados.sinConexionHoy.replace('{hora}', hora);
  const [, mes, numero] = dia.split('-');
  return voz.estados.sinConexionOtroDia.replace('{fecha}', `${numero}/${mes}`).replace('{hora}', hora);
}
