import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { AvisoConexion } from '@/componentes/AvisoConexion';
import { Avatar } from '@/componentes/Avatar';
import { Boton } from '@/componentes/Boton';
import { EncabezadoPantalla } from '@/componentes/EncabezadoPantalla';
import { EstadoPantalla } from '@/componentes/EstadoPantalla';
import { Etiqueta } from '@/componentes/Etiqueta';
import { Pantalla } from '@/componentes/Pantalla';
import { Texto } from '@/componentes/Texto';
import { usePerfilPropio } from '@/hooks/usePerfilPropio';
import { useSesion } from '@/hooks/useSesion';
import { salir } from '@/servicios/sesion';
import { espacio, medidas, voz } from '@/tema';

/**
 * Perfil propio (H6.1, PRD D5 y D4): avatar con iniciales, nombre y correo de la propia cuenta, y cerrar
 * sesión. La foto («Cambiar foto») llega con H6.2. No existe forma de ver el perfil de otra persona.
 */
export default function Perfil() {
  const { esInvitado, esAdmin } = useSesion();
  const { estado, perfil, iniciales, reintentar, guardado } = usePerfilPropio();
  const [saliendo, setSaliendo] = useState(false);
  const volver = () => (router.canGoBack() ? router.back() : router.replace('/agenda'));

  const cerrarSesion = async () => {
    setSaliendo(true);
    try {
      await salir();
      router.dismissAll();
      router.replace('/acceso');
    } finally {
      setSaliendo(false);
    }
  };

  const botonSalir = <Boton texto={voz.botones.cerrarSesion} variante="texto" alPresionar={cerrarSesion} cargando={saliendo} />;

  let contenido;
  if (esInvitado) {
    contenido = (
      <EstadoPantalla
        tipo="vacio"
        nooby="saluda"
        titulo={voz.perfil.invitadoTitulo}
        mensaje={voz.perfil.invitadoMensaje}
        accion={<Boton texto={voz.botones.crearCuenta} alPresionar={() => router.replace('/acceso')} />}
      />
    );
  } else if (estado === 'sinConexion') {
    // Cerrar sesión funciona sin internet: nadie queda atrapado si el perfil nunca cargó.
    contenido = <EstadoPantalla tipo="sinConexion" alReintentar={reintentar} accion={botonSalir} />;
  } else if (estado === 'cargando') {
    contenido = <EstadoPantalla tipo="cargando" />;
  } else if (!perfil) {
    // Si el perfil no carga (por ejemplo, la cuenta no tiene usuarios/{uid}), la persona igual puede salir.
    contenido = (
      <EstadoPantalla tipo="error" titulo={voz.perfil.errorTitulo} mensaje={voz.estados.errorMensaje} alReintentar={reintentar} accion={botonSalir} />
    );
  } else {
    contenido = (
      <View style={{ alignItems: 'center', gap: espacio.m, paddingTop: espacio.xl }}>
        <Avatar iniciales={iniciales} tamano={medidas.avatar.perfil} />
        <Texto estilo="subtitulo" style={{ textAlign: 'center' }}>
          {`${perfil.nombre} ${perfil.apellido}`}
        </Texto>
        <Texto estilo="nota" color="textoSuave">
          {perfil.correo}
        </Texto>
        {/* H7.1 CA1: la cuenta admin global (PRD S17) lo ve en su perfil. */}
        {esAdmin ? <Etiqueta texto={voz.admin.cuenta} /> : null}
        <View style={{ marginTop: espacio.xl }}>{botonSalir}</View>
      </View>
    );
  }

  return (
    <Pantalla>
      <EncabezadoPantalla titulo={voz.secciones.perfil} alVolver={volver} conPerfil={false} />
      {guardado && !esInvitado ? <AvisoConexion guardado={guardado} alReintentar={reintentar} /> : null}
      {contenido}
    </Pantalla>
  );
}
