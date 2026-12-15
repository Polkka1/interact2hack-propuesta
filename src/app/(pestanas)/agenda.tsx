import { router } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, View } from 'react-native';

import { AvisoConexion } from '@/componentes/AvisoConexion';
import { Boton } from '@/componentes/Boton';
import { EncabezadoPantalla } from '@/componentes/EncabezadoPantalla';
import { EstadoPantalla } from '@/componentes/EstadoPantalla';
import { NoobyFinal } from '@/componentes/NoobyDecoracion';
import { Etiqueta } from '@/componentes/Etiqueta';
import { Pantalla } from '@/componentes/Pantalla';
import { SelectorDia } from '@/componentes/SelectorDia';
import { TarjetaActividad } from '@/componentes/TarjetaActividad';
import { useColeccion } from '@/hooks/useColeccion';
import { useSesion } from '@/hooks/useSesion';
import { actividadesDelDia, ahoraDesde, DIAS_EVENTO, diaInicial, estadosDelDia, formatoHora, type Actividad } from '@/logica/agenda';
import { escucharCambios } from '@/servicios/cambios';
import { espacio, voz } from '@/tema';

/** Cada minuto se recalcula qué actividad está «ahora». */
const REFRESCO_MS = 60_000;

function useAhora() {
  const [ahora, setAhora] = useState(() => ahoraDesde(process.env.EXPO_PUBLIC_HORA_DEMO));
  useEffect(() => {
    const id = setInterval(() => setAhora(ahoraDesde(process.env.EXPO_PUBLIC_HORA_DEMO)), REFRESCO_MS);
    return () => clearInterval(id);
  }, []);
  return ahora;
}

/**
 * Agenda (H3.1, PRD D13 y E1): actividades del día ordenadas por hora, con la de ahora marcada. Con la cuenta
 * admin (H7.1, S17): «+ Nueva actividad» y «Editar» en cada tarjeta abierta.
 */
export default function Agenda() {
  const { esAdmin } = useSesion();
  const { estado, datos, reintentar, guardado } = useColeccion<Omit<Actividad, 'id'>>('actividades');
  const ahora = useAhora();
  const [dia, setDia] = useState(() => diaInicial(ahora));
  const [abierta, setAbierta] = useState<string | null>(null);
  const lista = useRef<FlatList<Actividad>>(null);

  const delDia = useMemo(() => actividadesDelDia(datos, dia), [datos, dia]);
  const estados = useMemo(() => estadosDelDia(delDia, ahora), [delDia, ahora]);
  const indiceAhora = estados.indexOf('ahora');
  const sonDePrueba = datos.some((a) => a.esPrueba);

  // H7.1 CA4: al volver del formulario, la Agenda muestra el día en que quedó la actividad guardada.
  useEffect(
    () =>
      escucharCambios((cambio) => {
        if (cambio.coleccion === 'actividades' && cambio.dia) setDia(cambio.dia);
      }),
    [],
  );

  // La actividad en curso se ve sin desplazarse (E1).
  useEffect(() => {
    if (estado === 'listo' && indiceAhora > 0) {
      const id = setTimeout(() => lista.current?.scrollToIndex({ index: indiceAhora, viewPosition: 0, animated: false }), 0);
      return () => clearTimeout(id);
    }
  }, [estado, indiceAhora, dia]);

  let contenido;
  if (estado === 'sinConexion') {
    contenido = <EstadoPantalla tipo="sinConexion" alReintentar={reintentar} />;
  } else if (estado === 'cargando') {
    contenido = <EstadoPantalla tipo="cargando" />;
  } else if (estado === 'error' || estado === 'noExiste') {
    contenido = <EstadoPantalla tipo="error" titulo={voz.agenda.errorTitulo} mensaje={voz.estados.errorMensaje} alReintentar={reintentar} />;
  } else {
    contenido = (
      <>
        {esAdmin ? (
          <View style={{ marginBottom: espacio.m }}>
            <Boton
              texto={voz.admin.nuevaActividad}
              variante="secundario"
              alPresionar={() => router.push({ pathname: '/editar/actividad', params: { dia } })}
            />
          </View>
        ) : null}
        <SelectorDia dias={DIAS_EVENTO} seleccionado={dia} alCambiar={setDia} />
        <FlatList
          ref={lista}
          data={delDia}
          keyExtractor={(a) => a.id}
          style={{ flex: 1, marginTop: espacio.l }}
          contentContainerStyle={{ gap: espacio.m, paddingBottom: espacio.xl, flexGrow: 1 }}
          onScrollToIndexFailed={({ index }) => lista.current?.scrollToOffset({ offset: index * 120, animated: false })}
          ListFooterComponent={delDia.length > 0 ? <NoobyFinal /> : undefined}
          ListEmptyComponent={<EstadoPantalla tipo="vacio" titulo={voz.agenda.vacioTitulo} mensaje={voz.agenda.vacioMensaje} />}
          renderItem={({ item, index }) => (
            <TarjetaActividad
              horaInicio={formatoHora(item.inicio)}
              horaFin={formatoHora(item.fin)}
              titulo={item.titulo}
              lugar={item.lugar}
              descripcion={item.descripcion}
              estado={estados[index]}
              expandida={abierta === item.id}
              alPresionar={() => setAbierta((actual) => (actual === item.id ? null : item.id))}
              alEditar={esAdmin ? () => router.push({ pathname: '/editar/actividad', params: { id: item.id } }) : undefined}
            />
          )}
        />
      </>
    );
  }

  return (
    <Pantalla areaInferior={false}>
      <EncabezadoPantalla titulo={voz.secciones.agenda} />
      {guardado ? <AvisoConexion guardado={guardado} alReintentar={reintentar} /> : null}
      {sonDePrueba && estado === 'listo' ? (
        <View style={{ marginBottom: espacio.m }}>
          <Etiqueta texto={voz.estados.datosPrueba} />
        </View>
      ) : null}
      {contenido}
    </Pantalla>
  );
}
