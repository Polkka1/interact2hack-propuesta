import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';

import { Boton } from '@/componentes/Boton';
import { CampoTexto } from '@/componentes/CampoTexto';
import { EstadoPantalla } from '@/componentes/EstadoPantalla';
import { MensajeError } from '@/componentes/MensajeError';
import { PantallaEdicion } from '@/componentes/PantallaEdicion';
import { SelectorImagen } from '@/componentes/SelectorImagen';
import { useColeccion } from '@/hooks/useColeccion';
import { useConexion } from '@/hooks/useConexion';
import {
  formularioDesdeReto,
  formularioRetoVacio,
  retoDesdeFormulario,
  validarReto,
  type CampoReto,
  type FormularioReto,
} from '@/logica/edicion';
import { mensajeDeEdicion } from '@/logica/errores';
import { numeroReto, type Reto } from '@/logica/retos';
import { hayErrores, type ErroresCampos } from '@/logica/validar';
import { guardarReto } from '@/servicios/contenido';
import { elegirImagenReto, ImagenPesada } from '@/servicios/imagen';
import { voz } from '@/tema';

/**
 * Crear o editar un reto con su imagen opcional (H7.2, PRD S17 y S18). Solo la cuenta admin global. `?id=` edita.
 * Borrar está en el detalle del reto, que es donde se abre «Editar reto».
 */
export default function EditarReto() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { conectado } = useConexion();
  const { estado, datos, reintentar } = useColeccion<Reto>('retos');
  const existente = id ? datos.find((r) => r.id === id) : undefined;

  const [formulario, setFormulario] = useState<FormularioReto | null>(null);
  const [errores, setErrores] = useState<ErroresCampos<CampoReto>>({});
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null);
  const [errorImagen, setErrorImagen] = useState<string | null>(null);
  const [eligiendo, setEligiendo] = useState(false);
  const [enviando, setEnviando] = useState(false);

  // El formulario se llena una sola vez: al editar, con el reto; si es nuevo, con el número que sigue (CA2).
  useEffect(() => {
    if (formulario || estado !== 'listo') return;
    if (!id) setFormulario(formularioRetoVacio(datos));
    else if (existente) setFormulario(formularioDesdeReto(existente));
  }, [formulario, estado, id, datos, existente]);

  const volver = () => (router.canGoBack() ? router.back() : router.replace('/retos'));
  const titulo = existente ? voz.admin.tituloEditarReto.replace('{numero}', numeroReto(existente.numero)) : voz.admin.tituloNuevoReto;

  const cambiar = (campo: CampoReto) => (valor: string) => {
    setFormulario((f) => (f ? { ...f, [campo]: valor } : f));
    setErrores((e) => ({ ...e, [campo]: undefined }));
  };

  const elegirImagen = async () => {
    setEligiendo(true);
    setErrorImagen(null);
    try {
      const imagen = await elegirImagenReto();
      if (imagen) setFormulario((f) => (f ? { ...f, imagen } : f));
    } catch (error) {
      setErrorImagen(error instanceof ImagenPesada ? voz.admin.imagen.errorPesada : voz.admin.imagen.errorAbrir);
    } finally {
      setEligiendo(false);
    }
  };

  const guardar = async () => {
    if (!formulario) return;
    const encontrados = validarReto(formulario, datos, id);
    setErrores(encontrados);
    if (hayErrores(encontrados)) return;
    // Firestore deja la escritura en cola sin conexión y la promesa no termina: se revisa antes (H7.2 CA7).
    if (!conectado) {
      setErrorGeneral(voz.errores.sinConexion);
      return;
    }
    setEnviando(true);
    setErrorGeneral(null);
    try {
      await guardarReto(id, retoDesdeFormulario(formulario));
      volver();
    } catch (error) {
      setErrorGeneral(mensajeDeEdicion((error as { code?: string })?.code));
    } finally {
      setEnviando(false);
    }
  };

  let contenido;
  if (!formulario) {
    if (estado === 'cargando') contenido = <EstadoPantalla tipo="cargando" />;
    else if (estado === 'sinConexion') contenido = <EstadoPantalla tipo="sinConexion" alReintentar={reintentar} />;
    else if (estado === 'error') contenido = <EstadoPantalla tipo="error" titulo={voz.retos.errorTitulo} mensaje={voz.estados.errorMensaje} alReintentar={reintentar} />;
    else contenido = <EstadoPantalla tipo="error" titulo={voz.retos.noExisteTitulo} mensaje={voz.retos.noExisteMensaje} alReintentar={reintentar} />;
  } else {
    const etiquetaImagen = voz.admin.imagen.etiqueta
      .replace('{numero}', formulario.numero.trim().padStart(2, '0'))
      .replace('{nombre}', formulario.nombre.trim());
    contenido = (
      <>
        <CampoTexto
          etiqueta={voz.admin.etiquetas.numero}
          valor={formulario.numero}
          alCambiar={cambiar('numero')}
          tipo="numero"
          error={errores.numero}
          ayuda={voz.admin.ayudas.numero}
        />
        <CampoTexto etiqueta={voz.admin.etiquetas.nombre} valor={formulario.nombre} alCambiar={cambiar('nombre')} error={errores.nombre} />
        <CampoTexto etiqueta={voz.admin.etiquetas.categoria} valor={formulario.categoria} alCambiar={cambiar('categoria')} error={errores.categoria} />
        <CampoTexto
          etiqueta={voz.admin.etiquetas.descripcion}
          valor={formulario.descripcion}
          alCambiar={cambiar('descripcion')}
          tipo="parrafo"
          error={errores.descripcion}
        />
        <SelectorImagen
          imagen={formulario.imagen}
          etiquetaImagen={etiquetaImagen}
          alElegir={elegirImagen}
          alQuitar={() => setFormulario((f) => (f ? { ...f, imagen: null } : f))}
          cargando={eligiendo}
        />
        {errorImagen ? <MensajeError texto={errorImagen} /> : null}
        {errorGeneral ? <MensajeError texto={errorGeneral} /> : null}
        <Boton texto={voz.admin.guardarReto} alPresionar={guardar} cargando={enviando} deshabilitado={eligiendo} />
      </>
    );
  }

  return (
    <PantallaEdicion titulo={titulo} alVolver={volver}>
      {contenido}
    </PantallaEdicion>
  );
}
