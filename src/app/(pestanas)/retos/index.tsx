import { router } from 'expo-router';
import { useMemo } from 'react';
import { FlatList, View } from 'react-native';

import { AvisoConexion } from '@/componentes/AvisoConexion';
import { Boton } from '@/componentes/Boton';
import { EncabezadoPantalla } from '@/componentes/EncabezadoPantalla';
import { EstadoPantalla } from '@/componentes/EstadoPantalla';
import { Etiqueta } from '@/componentes/Etiqueta';
import { NoobyFinal } from '@/componentes/NoobyDecoracion';
import { Pantalla } from '@/componentes/Pantalla';
import { TarjetaReto } from '@/componentes/TarjetaReto';
import { Texto } from '@/componentes/Texto';
import { useColeccion } from '@/hooks/useColeccion';
import { useSesion } from '@/hooks/useSesion';
import { ordenarRetos, type Reto } from '@/logica/retos';
import { espacio, voz } from '@/tema';

/** Lista de retos (H4.1, PRD D6 y S5). Solo informa (D7). Con la cuenta admin (H7.2, S17): «+ Nuevo reto». */
export default function Retos() {
  const { esAdmin } = useSesion();
  const { estado, datos, reintentar, guardado } = useColeccion<Reto>('retos');
  const retos = useMemo(() => ordenarRetos(datos), [datos]);
  const sonDePrueba = datos.some((r) => r.esPrueba);
  const nuevoReto = esAdmin ? (
    <Boton texto={voz.admin.nuevoReto} variante="secundario" alPresionar={() => router.push('/editar/reto')} />
  ) : null;

  let contenido;
  if (estado === 'sinConexion') {
    contenido = <EstadoPantalla tipo="sinConexion" alReintentar={reintentar} />;
  } else if (estado === 'cargando') {
    contenido = <EstadoPantalla tipo="cargando" />;
  } else if (estado === 'error' || estado === 'noExiste') {
    contenido = <EstadoPantalla tipo="error" titulo={voz.retos.errorTitulo} mensaje={voz.estados.errorMensaje} alReintentar={reintentar} />;
  } else if (retos.length === 0) {
    contenido = <EstadoPantalla tipo="vacio" titulo={voz.retos.vacioTitulo} mensaje={voz.retos.vacioMensaje} accion={nuevoReto} />;
  } else {
    contenido = (
      <FlatList
        data={retos}
        keyExtractor={(r) => r.id}
        contentContainerStyle={{ gap: espacio.m, paddingBottom: espacio.xl }}
        ListHeaderComponent={
          <View style={{ gap: espacio.m, marginBottom: espacio.xs }}>
            {nuevoReto}
            {sonDePrueba ? <Etiqueta texto={voz.estados.datosPrueba} /> : null}
            <Texto estilo="cuerpo" color="textoSuave">
              {voz.retos.apoyo}
            </Texto>
          </View>
        }
        ListFooterComponent={<NoobyFinal variante="pose" />}
        renderItem={({ item }) => (
          <TarjetaReto
            numero={item.numero}
            nombre={item.nombre}
            categoria={item.categoria}
            descripcion={item.descripcion}
            alPresionar={() => router.push({ pathname: '/retos/[id]', params: { id: item.id } })}
          />
        )}
      />
    );
  }

  return (
    <Pantalla areaInferior={false}>
      <EncabezadoPantalla titulo={voz.secciones.retos} />
      {guardado ? <AvisoConexion guardado={guardado} alReintentar={reintentar} /> : null}
      {contenido}
    </Pantalla>
  );
}
