import { useRef, useState } from 'react';
import { FlatList, View } from 'react-native';

import { Boton } from '@/componentes/Boton';
import { EncabezadoPantalla } from '@/componentes/EncabezadoPantalla';
import { EstadoPantalla } from '@/componentes/EstadoPantalla';
import { Etiqueta } from '@/componentes/Etiqueta';
import { MensajeError } from '@/componentes/MensajeError';
import { Pantalla } from '@/componentes/Pantalla';
import { TarjetaAnuncio } from '@/componentes/TarjetaAnuncio';
import { formatoHora } from '@/logica/agenda';
import { crearAvisoPrueba, marcarLeido, ordenarAvisos, type Aviso } from '@/logica/avisos';
import { mostrarNotificacion } from '@/servicios/notificaciones';
import { espacio, voz } from '@/tema';

/**
 * Avisos (Anuncios, PRD S2). Mientras se confirma qué son (A4), muestra avisos de prueba (HT.4, S19): el botón crea
 * uno en este teléfono y lo muestra como notificación del sistema. No se guardan en Firestore: se pierden al cerrar
 * la app, y como la pantalla no lee datos remotos no tiene estados de carga, error ni sin conexión.
 */
export default function Avisos() {
  const [avisos, setAvisos] = useState<Aviso[]>([]);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const enviados = useRef(0);

  async function enviarPrueba() {
    enviados.current += 1;
    const aviso = crearAvisoPrueba(new Date(), enviados.current, voz.avisos.prueba);
    // El aviso aparece en la lista aunque el teléfono no deje notificar (CA5).
    setAvisos((actuales) => ordenarAvisos([aviso, ...actuales]));
    setEnviando(true);
    setError(null);
    const resultado = await mostrarNotificacion({ titulo: aviso.titulo, mensaje: aviso.mensaje });
    setEnviando(false);
    if (resultado === 'sinPermiso') setError(voz.avisos.sinPermiso);
    else if (resultado === 'error') setError(voz.errores.general);
  }

  return (
    <Pantalla areaInferior={false}>
      <EncabezadoPantalla titulo={voz.secciones.avisos} />
      <View style={{ gap: espacio.m, marginBottom: espacio.l }}>
        {avisos.length > 0 ? <Etiqueta texto={voz.estados.datosPrueba} /> : null}
        <Boton texto={voz.avisos.enviarPrueba} variante="secundario" cargando={enviando} alPresionar={enviarPrueba} />
        {error ? <MensajeError texto={error} /> : null}
      </View>
      <FlatList
        data={avisos}
        keyExtractor={(a) => a.id}
        style={{ flex: 1 }}
        contentContainerStyle={{ gap: espacio.m, paddingBottom: espacio.xl, flexGrow: 1 }}
        ListEmptyComponent={<EstadoPantalla tipo="vacio" titulo={voz.avisos.vacioTitulo} mensaje={voz.avisos.vacioMensaje} />}
        renderItem={({ item }) => (
          <TarjetaAnuncio
            titulo={item.titulo}
            mensaje={item.mensaje}
            hora={formatoHora(item.publicado)}
            leido={item.leido}
            alPresionar={() => setAvisos((actuales) => marcarLeido(actuales, item.id))}
          />
        )}
      />
    </Pantalla>
  );
}
