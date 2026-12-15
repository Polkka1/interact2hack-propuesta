import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';

import { useSesion } from '@/hooks/useSesion';
import { espacio, voz } from '@/tema';
import { EncabezadoPantalla } from './EncabezadoPantalla';
import { EstadoPantalla } from './EstadoPantalla';
import { Pantalla } from './Pantalla';

type Props = {
  titulo: string;
  alVolver: () => void;
  /** El formulario, o un `EstadoPantalla` mientras carga el documento que se edita. */
  children: ReactNode;
};

/**
 * Marco de los formularios del admin (H7.1, H7.2; DESIGN.md §4): `Pantalla`, `EncabezadoPantalla` con volver y
 * sin avatar, y el contenido en un `ScrollView` que deja ver el campo con el teclado abierto. Si la cuenta no es
 * la admin global, en lugar del formulario muestra «✕ Solo para la cuenta admin».
 */
export function PantallaEdicion({ titulo, alVolver, children }: Props) {
  const { esAdmin, revisandoAdmin } = useSesion();

  let contenido: ReactNode;
  if (revisandoAdmin) {
    contenido = <EstadoPantalla tipo="cargando" />;
  } else if (!esAdmin) {
    contenido = <EstadoPantalla tipo="error" titulo={voz.admin.soloAdminTitulo} mensaje={voz.admin.soloAdminMensaje} />;
  } else {
    contenido = (
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ gap: espacio.l, paddingBottom: espacio.xxl, flexGrow: 1 }}>
        {children}
      </ScrollView>
    );
  }

  return (
    <Pantalla>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <EncabezadoPantalla titulo={titulo} alVolver={alVolver} conPerfil={false} />
        {contenido}
      </KeyboardAvoidingView>
    </Pantalla>
  );
}
