import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Boton } from '@/componentes/Boton';
import { CajaNooby } from '@/componentes/CajaNooby';
import { CampoTexto } from '@/componentes/CampoTexto';
import { EscenaPixel } from '@/componentes/EscenaPixel';
import { Logo } from '@/componentes/Logo';
import { SelectorOpciones } from '@/componentes/SelectorOpciones';
import { Texto } from '@/componentes/Texto';
import { useSesion } from '@/hooks/useSesion';
import { mensajeDeError } from '@/logica/errores';
import { hayErrores, validarEntrada, validarRegistro, type CampoRegistro, type DatosRegistro, type ErroresCampos } from '@/logica/validar';
import { crearCuenta, entrar, entrarComoInvitado, salir } from '@/servicios/sesion';
import { colores, espacio, grosor, medidas, voz } from '@/tema';

type Modo = 'crear' | 'entrar';

const VACIO: DatosRegistro = { nombre: '', apellido: '', correo: '', celular: '', contrasena: '' };

/**
 * Registro e inicio de sesión (H1.2, H1.3) y modo invitado (H1.4). Crear cuenta pide exactamente los datos de
 * D2; entrar, solo correo y contraseña.
 */
export default function Acceso() {
  const { esInvitado } = useSesion();
  const margenes = useSafeAreaInsets();
  const [modo, setModo] = useState<Modo>('crear');
  const [datos, setDatos] = useState<DatosRegistro>(VACIO);
  const [errores, setErrores] = useState<ErroresCampos<CampoRegistro>>({});
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null);
  const [enviando, setEnviando] = useState<'cuenta' | 'invitado' | null>(null);

  const cambiar = (campo: CampoRegistro) => (valor: string) => {
    setDatos((d) => ({ ...d, [campo]: valor }));
    setErrores((e) => ({ ...e, [campo]: undefined }));
  };

  const cambiarModo = (nuevo: Modo) => {
    setModo(nuevo);
    setErrores({});
    setErrorGeneral(null);
  };

  async function ejecutar(tipo: 'cuenta' | 'invitado', accion: () => Promise<void>) {
    setEnviando(tipo);
    setErrorGeneral(null);
    try {
      // Si venía como invitado, su sesión anónima se cierra antes de usar la nueva (H1.4).
      if (esInvitado && tipo === 'cuenta') await salir();
      await accion();
      router.replace('/agenda');
    } catch (error) {
      setErrorGeneral(mensajeDeError((error as { code?: string })?.code));
    } finally {
      setEnviando(null);
    }
  }

  const enviar = () => {
    const encontrados = modo === 'crear' ? validarRegistro(datos) : validarEntrada(datos);
    setErrores(encontrados);
    if (hayErrores(encontrados)) return;
    ejecutar('cuenta', () => (modo === 'crear' ? crearCuenta(datos) : entrar(datos.correo, datos.contrasena)));
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colores.fondo }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: margenes.bottom + espacio.xl }}>
        <View
          style={{
            paddingTop: margenes.top + espacio.xl,
            paddingHorizontal: espacio.l,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: espacio.xl,
          }}
        >
          <Logo ancho={medidas.logo.acceso} />
          {/* Nooby saluda y se prende en llamas si falla la entrada; el mensaje de error dice qué pasó. */}
          <CajaNooby tamano="estado" variante={errorGeneral ? 'fuego' : 'saluda'} />
        </View>
        <EscenaPixel alto={medidas.escena.acceso} />

        <View style={{ paddingHorizontal: espacio.l, gap: espacio.l, marginTop: espacio.xl }}>
          <SelectorOpciones<Modo>
            opciones={[
              { valor: 'entrar', etiqueta: voz.acceso.pestanaEntrar },
              { valor: 'crear', etiqueta: voz.acceso.pestanaCrear },
            ]}
            seleccionado={modo}
            alCambiar={cambiarModo}
          />

          {modo === 'crear' ? (
            <>
              <CampoTexto etiqueta={voz.acceso.nombre} valor={datos.nombre} alCambiar={cambiar('nombre')} error={errores.nombre} autoComplete="given-name" />
              <CampoTexto etiqueta={voz.acceso.apellido} valor={datos.apellido} alCambiar={cambiar('apellido')} error={errores.apellido} autoComplete="family-name" />
            </>
          ) : null}
          <CampoTexto etiqueta={voz.acceso.correo} valor={datos.correo} alCambiar={cambiar('correo')} tipo="correo" error={errores.correo} />
          {modo === 'crear' ? (
            <CampoTexto
              etiqueta={voz.acceso.celular}
              valor={datos.celular}
              alCambiar={cambiar('celular')}
              tipo="telefono"
              error={errores.celular}
              ayuda={voz.acceso.ayudaCelular}
            />
          ) : null}
          <CampoTexto
            etiqueta={voz.acceso.contrasena}
            valor={datos.contrasena}
            alCambiar={cambiar('contrasena')}
            tipo="contrasena"
            error={errores.contrasena}
            ayuda={modo === 'crear' ? voz.acceso.ayudaContrasena : undefined}
            autoComplete={modo === 'crear' ? 'new-password' : 'current-password'}
          />

          {errorGeneral ? (
            <View
              accessible
              accessibilityRole="alert"
              style={{ backgroundColor: colores.errorFondo, borderWidth: grosor.borde, borderColor: colores.error, padding: espacio.m }}
            >
              <Texto estilo="nota" color="error">
                {errorGeneral}
              </Texto>
            </View>
          ) : null}

          <Boton
            texto={modo === 'crear' ? voz.botones.crearCuenta : voz.botones.entrar}
            alPresionar={enviar}
            cargando={enviando === 'cuenta'}
            deshabilitado={enviando !== null}
          />
          {esInvitado ? (
            // Llegó desde «Entrar» del encabezado: puede volver a lo que estaba viendo.
            <Boton texto={voz.botones.seguirInvitado} variante="texto" alPresionar={() => (router.canGoBack() ? router.back() : router.replace('/agenda'))} />
          ) : (
            <Boton
              texto={voz.botones.invitado}
              variante="texto"
              alPresionar={() => ejecutar('invitado', entrarComoInvitado)}
              cargando={enviando === 'invitado'}
              deshabilitado={enviando !== null}
            />
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
