import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, View } from 'react-native';

import { AvisoConexion } from '@/componentes/AvisoConexion';
import { Boton } from '@/componentes/Boton';
import { EncabezadoPantalla } from '@/componentes/EncabezadoPantalla';
import { EstadoPantalla } from '@/componentes/EstadoPantalla';
import { Etiqueta } from '@/componentes/Etiqueta';
import { ImagenReto } from '@/componentes/ImagenReto';
import { MensajeError } from '@/componentes/MensajeError';
import { Pantalla } from '@/componentes/Pantalla';
import { Texto } from '@/componentes/Texto';
import { useConexion } from '@/hooks/useConexion';
import { useDocumento } from '@/hooks/useDocumento';
import { useSesion } from '@/hooks/useSesion';
import { mensajeDeEdicion } from '@/logica/errores';
import { numeroReto, type Reto } from '@/logica/retos';
import { borrarReto } from '@/servicios/contenido';
import { espacio, tamanos, voz } from '@/tema';

/**
 * Detalle de un reto (H4.2). Para los participantes solo informa: sin inscripción, entrega ni otra acción (PRD D7).
 * Con imagen, la muestra arriba (H7.2, S18). Solo la cuenta admin ve «Editar reto» y «Borrar reto» (S17).
 */
export default function DetalleReto() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { esAdmin } = useSesion();
  const { conectado } = useConexion();
  const { estado, dato: reto, reintentar, guardado } = useDocumento<Reto>('retos', id);
  const [borrando, setBorrando] = useState(false);
  const [errorBorrar, setErrorBorrar] = useState<string | null>(null);
  const volver = () => (router.canGoBack() ? router.back() : router.replace('/retos'));

  const borrar = async () => {
    if (!id) return;
    // Firestore deja la escritura en cola sin conexión y la promesa no termina: se revisa antes (H7.2 CA7).
    if (!conectado) {
      setErrorBorrar(voz.errores.sinConexion);
      return;
    }
    setBorrando(true);
    setErrorBorrar(null);
    try {
      await borrarReto(id);
      volver();
    } catch (error) {
      setErrorBorrar(mensajeDeEdicion((error as { code?: string })?.code));
      setBorrando(false);
    }
  };

  const confirmarBorrado = () =>
    Alert.alert(voz.admin.borrarReto, voz.admin.confirmarReto.replace('{nombre}', reto?.nombre ?? ''), [
      { text: voz.admin.cancelar, style: 'cancel' },
      { text: voz.admin.borrar, style: 'destructive', onPress: () => void borrar() },
    ]);
  const titulo = reto ? `${voz.retos.tituloDetalle} ${numeroReto(reto.numero)}` : voz.secciones.retos;

  let contenido;
  if (estado === 'sinConexion') {
    contenido = <EstadoPantalla tipo="sinConexion" alReintentar={reintentar} />;
  } else if (estado === 'cargando') {
    contenido = <EstadoPantalla tipo="cargando" />;
  } else if (estado === 'noExiste') {
    contenido = <EstadoPantalla tipo="error" titulo={voz.retos.noExisteTitulo} mensaje={voz.retos.noExisteMensaje} alReintentar={reintentar} />;
  } else if (estado === 'error' || !reto) {
    contenido = <EstadoPantalla tipo="error" titulo={voz.retos.errorTitulo} mensaje={voz.estados.errorMensaje} alReintentar={reintentar} />;
  } else {
    contenido = (
      <ScrollView contentContainerStyle={{ gap: espacio.m, paddingBottom: espacio.xl }}>
        {reto.imagen ? (
          <ImagenReto
            imagen={reto.imagen}
            etiqueta={voz.admin.imagen.etiqueta.replace('{numero}', numeroReto(reto.numero)).replace('{nombre}', reto.nombre)}
          />
        ) : null}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: espacio.m }}>
          <Texto estilo="hora" tamano={tamanos.numeroReto} color="primario">
            {numeroReto(reto.numero)}
          </Texto>
          <Etiqueta texto={reto.categoria} variante="categoria" />
        </View>
        <Texto estilo="subtitulo">{reto.nombre}</Texto>
        <Texto estilo="cuerpo">{reto.descripcion}</Texto>
        {reto.esPrueba ? <Etiqueta texto={voz.estados.datosPrueba} /> : null}
        {esAdmin ? (
          <View style={{ gap: espacio.m, marginTop: espacio.xl }}>
            {errorBorrar ? <MensajeError texto={errorBorrar} /> : null}
            <Boton
              texto={voz.admin.editarReto}
              variante="secundario"
              alPresionar={() => router.push({ pathname: '/editar/reto', params: { id: reto.id } })}
              deshabilitado={borrando}
            />
            <Boton texto={voz.admin.borrarReto} variante="texto" alPresionar={confirmarBorrado} cargando={borrando} />
          </View>
        ) : null}
      </ScrollView>
    );
  }

  return (
    <Pantalla areaInferior={false}>
      <EncabezadoPantalla titulo={titulo} alVolver={volver} />
      {guardado ? <AvisoConexion guardado={guardado} alReintentar={reintentar} /> : null}
      {contenido}
    </Pantalla>
  );
}
