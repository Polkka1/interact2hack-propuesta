import type { ReactNode } from 'react';
import { View } from 'react-native';

import { colores, espacio, grosor, medidas, tamanos, voz } from '@/tema';
import { BloquesCarga } from './BloquesCarga';
import { Boton } from './Boton';
import { CajaNooby } from './CajaNooby';
import { IconoPixel } from './IconoPixel';
import { Texto } from './Texto';

type Props = {
  tipo: 'cargando' | 'vacio' | 'error' | 'sinConexion';
  titulo?: string;
  mensaje?: string;
  alReintentar?: () => void;
  /** Acción extra, por ejemplo «Crear cuenta» en el perfil del invitado. */
  accion?: ReactNode;
  /** Pose de Nooby en el vacío: `pose` (espera, por defecto) o `saluda` (invita a hacer algo). */
  nooby?: 'pose' | 'saluda';
};

/**
 * EstadoPantalla de DESIGN.md §3: carga, vacío, error y sin conexión. Sin conexión reemplaza todo el contenido
 * de la sección (PRD S8). Nooby respira mientras carga y acompaña el vacío y el error, nunca tapa información.
 */
export function EstadoPantalla({ tipo, titulo, mensaje, alReintentar, accion, nooby = 'pose' }: Props) {
  if (tipo === 'cargando') {
    return (
      <View
        style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: espacio.l }}
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={titulo ?? voz.estados.cargando}
      >
        <CajaNooby tamano="estado" variante="respira" />
        <BloquesCarga />
        <Texto estilo="etiqueta" color="textoSuave">
          {titulo ?? voz.estados.cargando}
        </Texto>
      </View>
    );
  }

  if (tipo === 'sinConexion') {
    return (
      <View style={{ flex: 1, justifyContent: 'center', paddingVertical: espacio.xl }}>
        <View
          accessible
          accessibilityRole="alert"
          accessibilityLabel={`${titulo ?? voz.estados.sinConexionTitulo}. ${mensaje ?? voz.estados.sinConexionMensaje}`}
          style={{
            backgroundColor: colores.avisoFondo,
            borderWidth: grosor.borde,
            borderColor: colores.aviso,
            padding: espacio.l,
            gap: espacio.m,
            alignItems: 'flex-start',
          }}
        >
          <IconoPixel nombre="sinred" tamano={medidas.icono.grande} color="aviso" />
          <Texto estilo="etiqueta" tamano={tamanos.boton} color="aviso">
            {titulo ?? voz.estados.sinConexionTitulo}
          </Texto>
          <Texto estilo="cuerpo" color="textoSuave">
            {mensaje ?? voz.estados.sinConexionMensaje}
          </Texto>
        </View>
        {alReintentar || accion ? (
          <View style={{ marginTop: espacio.l, alignItems: 'flex-start', gap: espacio.m }}>
            {alReintentar ? <Boton texto={voz.botones.reintentar} variante="secundario" alPresionar={alReintentar} /> : null}
            {accion ? <View style={{ alignSelf: 'flex-start' }}>{accion}</View> : null}
          </View>
        ) : null}
      </View>
    );
  }

  const esError = tipo === 'error';
  return (
    <View style={{ flex: 1, justifyContent: 'center', paddingVertical: espacio.xl }}>
      <View
        accessibilityRole={esError ? 'alert' : undefined}
        style={{
          alignItems: 'center',
          gap: espacio.m,
          padding: espacio.l,
          backgroundColor: esError ? colores.errorFondo : 'transparent',
          borderWidth: esError ? grosor.borde : 0,
          borderColor: colores.error,
        }}
      >
        <CajaNooby tamano="estado" variante={esError ? 'fuego' : nooby} />
        {titulo ? (
          <Texto estilo="etiqueta" tamano={tamanos.boton} color={esError ? 'error' : 'texto'} style={{ textAlign: 'center' }}>
            {titulo}
          </Texto>
        ) : null}
        {mensaje ? (
          <Texto estilo="cuerpo" color="textoSuave" style={{ textAlign: 'center' }}>
            {mensaje}
          </Texto>
        ) : null}
        {esError && alReintentar ? <Boton texto={voz.botones.reintentar} variante="secundario" alPresionar={alReintentar} /> : null}
        {accion}
      </View>
    </View>
  );
}
