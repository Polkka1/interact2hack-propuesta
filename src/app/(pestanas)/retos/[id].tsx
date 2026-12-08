import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, View } from 'react-native';

import { AvisoConexion } from '@/componentes/AvisoConexion';
import { EncabezadoPantalla } from '@/componentes/EncabezadoPantalla';
import { EstadoPantalla } from '@/componentes/EstadoPantalla';
import { Etiqueta } from '@/componentes/Etiqueta';
import { Pantalla } from '@/componentes/Pantalla';
import { Texto } from '@/componentes/Texto';
import { useDocumento } from '@/hooks/useDocumento';
import { numeroReto, type Reto } from '@/logica/retos';
import { espacio, tamanos, voz } from '@/tema';

/** Detalle de un reto (H4.2). Solo informa: sin inscripción, entrega ni otra acción (PRD D7). */
export default function DetalleReto() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { estado, dato: reto, reintentar, guardado } = useDocumento<Reto>('retos', id);
  const volver = () => (router.canGoBack() ? router.back() : router.replace('/retos'));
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
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: espacio.m }}>
          <Texto estilo="hora" tamano={tamanos.numeroReto} color="primario">
            {numeroReto(reto.numero)}
          </Texto>
          <Etiqueta texto={reto.categoria} variante="categoria" />
        </View>
        <Texto estilo="subtitulo">{reto.nombre}</Texto>
        <Texto estilo="cuerpo">{reto.descripcion}</Texto>
        {reto.esPrueba ? <Etiqueta texto={voz.estados.datosPrueba} /> : null}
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
