import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, View } from 'react-native';

import { Boton } from '@/componentes/Boton';
import { CampoTexto } from '@/componentes/CampoTexto';
import { EstadoPantalla } from '@/componentes/EstadoPantalla';
import { MensajeError } from '@/componentes/MensajeError';
import { PantallaEdicion } from '@/componentes/PantallaEdicion';
import { SelectorDia } from '@/componentes/SelectorDia';
import { Texto } from '@/componentes/Texto';
import { useColeccion } from '@/hooks/useColeccion';
import { useConexion } from '@/hooks/useConexion';
import { DIAS_EVENTO, type Actividad } from '@/logica/agenda';
import {
  actividadDesdeFormulario,
  formularioActividadVacio,
  formularioDesdeActividad,
  validarActividad,
  type CampoActividad,
  type FormularioActividad,
} from '@/logica/edicion';
import { mensajeDeEdicion } from '@/logica/errores';
import { hayErrores, type ErroresCampos } from '@/logica/validar';
import { borrarActividad, guardarActividad } from '@/servicios/contenido';
import { espacio, fuentes, tamanos, voz } from '@/tema';

/**
 * Crear o editar una actividad de la agenda (H7.1, PRD S17). Solo la cuenta admin global: `PantallaEdicion` lo
 * revisa y Firestore rechaza la escritura de cualquier otra cuenta. `?id=` edita; `?dia=` es el día de una nueva.
 */
export default function EditarActividad() {
  const { id, dia } = useLocalSearchParams<{ id?: string; dia?: string }>();
  const { conectado } = useConexion();
  const { estado, datos, reintentar } = useColeccion<Omit<Actividad, 'id'>>('actividades');
  const existente = id ? datos.find((a) => a.id === id) : undefined;
  const diaNueva = DIAS_EVENTO.some((d) => d.fecha === dia) ? dia : undefined;

  const [formulario, setFormulario] = useState<FormularioActividad | null>(() => (id ? null : formularioActividadVacio(diaNueva)));
  const [errores, setErrores] = useState<ErroresCampos<CampoActividad>>({});
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null);
  const [enviando, setEnviando] = useState<'guardar' | 'borrar' | null>(null);

  // Al editar, el formulario se llena una sola vez, cuando llega la actividad.
  useEffect(() => {
    if (existente && !formulario) setFormulario(formularioDesdeActividad(existente));
  }, [existente, formulario]);

  const volver = () => (router.canGoBack() ? router.back() : router.replace('/agenda'));
  const titulo = id ? voz.admin.tituloEditarActividad : voz.admin.tituloNuevaActividad;

  const cambiar = (campo: CampoActividad) => (valor: string) => {
    setFormulario((f) => (f ? { ...f, [campo]: valor } : f));
    setErrores((e) => ({ ...e, [campo]: undefined }));
  };

  /** Firestore deja la escritura en cola sin conexión y la promesa no termina: se revisa antes (H7.1 CA6). */
  async function escribir(tipo: 'guardar' | 'borrar', accion: () => Promise<unknown>) {
    if (!conectado) {
      setErrorGeneral(voz.errores.sinConexion);
      return;
    }
    setEnviando(tipo);
    setErrorGeneral(null);
    try {
      await accion();
      volver();
    } catch (error) {
      setErrorGeneral(mensajeDeEdicion((error as { code?: string })?.code));
    } finally {
      setEnviando(null);
    }
  }

  const guardar = () => {
    if (!formulario) return;
    const encontrados = validarActividad(formulario);
    setErrores(encontrados);
    if (hayErrores(encontrados)) return;
    void escribir('guardar', () => guardarActividad(id, actividadDesdeFormulario(formulario)));
  };

  const confirmarBorrado = () => {
    if (!id) return;
    Alert.alert(voz.admin.borrarActividad, voz.admin.confirmarActividad.replace('{nombre}', formulario?.titulo || existente?.titulo || ''), [
      { text: voz.admin.cancelar, style: 'cancel' },
      { text: voz.admin.borrar, style: 'destructive', onPress: () => void escribir('borrar', () => borrarActividad(id)) },
    ]);
  };

  let contenido;
  if (id && !formulario) {
    if (estado === 'cargando') contenido = <EstadoPantalla tipo="cargando" />;
    else if (estado === 'sinConexion') contenido = <EstadoPantalla tipo="sinConexion" alReintentar={reintentar} />;
    else if (estado === 'error') contenido = <EstadoPantalla tipo="error" titulo={voz.agenda.errorTitulo} mensaje={voz.estados.errorMensaje} alReintentar={reintentar} />;
    else contenido = <EstadoPantalla tipo="error" titulo={voz.admin.noExisteActividadTitulo} mensaje={voz.admin.noExisteActividadMensaje} alReintentar={reintentar} />;
  } else if (formulario) {
    contenido = (
      <>
        <View style={{ gap: espacio.xs }}>
          <Texto estilo="nota" style={{ fontFamily: fuentes.textoSemi, fontSize: tamanos.etiquetaCampo }}>
            {voz.admin.etiquetas.dia}
          </Texto>
          <SelectorDia dias={DIAS_EVENTO} seleccionado={formulario.dia} alCambiar={cambiar('dia')} />
          {errores.dia ? (
            <Texto estilo="nota" color="error">
              {errores.dia}
            </Texto>
          ) : null}
        </View>
        <View style={{ flexDirection: 'row', gap: espacio.m }}>
          <View style={{ flex: 1 }}>
            <CampoTexto etiqueta={voz.admin.etiquetas.inicio} valor={formulario.inicio} alCambiar={cambiar('inicio')} tipo="hora" error={errores.inicio} />
          </View>
          <View style={{ flex: 1 }}>
            <CampoTexto etiqueta={voz.admin.etiquetas.fin} valor={formulario.fin} alCambiar={cambiar('fin')} tipo="hora" error={errores.fin} />
          </View>
        </View>
        {errores.inicio || errores.fin ? null : (
          <Texto estilo="nota" color="textoSuave">
            {voz.admin.ayudas.hora}
          </Texto>
        )}
        <CampoTexto etiqueta={voz.admin.etiquetas.titulo} valor={formulario.titulo} alCambiar={cambiar('titulo')} error={errores.titulo} />
        <CampoTexto etiqueta={voz.admin.etiquetas.lugar} valor={formulario.lugar} alCambiar={cambiar('lugar')} error={errores.lugar} />
        <CampoTexto
          etiqueta={voz.admin.etiquetas.descripcionOpcional}
          valor={formulario.descripcion}
          alCambiar={cambiar('descripcion')}
          tipo="parrafo"
        />
        {errorGeneral ? <MensajeError texto={errorGeneral} /> : null}
        <Boton texto={voz.admin.guardarActividad} alPresionar={guardar} cargando={enviando === 'guardar'} deshabilitado={enviando !== null} />
        {id ? (
          <Boton
            texto={voz.admin.borrarActividad}
            variante="texto"
            alPresionar={confirmarBorrado}
            cargando={enviando === 'borrar'}
            deshabilitado={enviando !== null}
          />
        ) : null}
      </>
    );
  }

  return (
    <PantallaEdicion titulo={titulo} alVolver={volver}>
      {contenido}
    </PantallaEdicion>
  );
}
