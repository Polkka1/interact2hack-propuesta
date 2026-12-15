import { useState } from 'react';
import { TextInput, View, type TextInputProps } from 'react-native';

import { colores, espacio, fuentes, grosor, medidas, tamanos, texto, toque } from '@/tema';
import { ConSombra } from './ConSombra';
import { Texto } from './Texto';

type Tipo = 'texto' | 'correo' | 'telefono' | 'contrasena' | 'hora' | 'numero' | 'parrafo';

const TECLADO: Record<Tipo, Partial<TextInputProps>> = {
  texto: { autoCapitalize: 'words', autoComplete: 'off' },
  correo: { keyboardType: 'email-address', autoCapitalize: 'none', autoComplete: 'email', textContentType: 'emailAddress' },
  telefono: { keyboardType: 'phone-pad', autoComplete: 'tel', textContentType: 'telephoneNumber' },
  contrasena: { secureTextEntry: true, autoCapitalize: 'none', autoComplete: 'password', textContentType: 'password' },
  // Formularios del admin (H7.1, H7.2): la hora necesita «:», que el teclado numérico de iOS no tiene.
  hora: { keyboardType: 'numbers-and-punctuation', autoComplete: 'off', maxLength: 5 },
  numero: { keyboardType: 'number-pad', autoComplete: 'off', maxLength: 2 },
  parrafo: { multiline: true, autoCapitalize: 'sentences', autoComplete: 'off', textAlignVertical: 'top' },
};

type Props = {
  etiqueta: string;
  valor: string;
  alCambiar: (valor: string) => void;
  tipo?: Tipo;
  error?: string;
  ayuda?: string;
  autoComplete?: TextInputProps['autoComplete'];
};

/** CampoTexto de DESIGN.md §3. Con foco: borde primario y sombra dura. Con error: borde y mensaje «✕». */
export function CampoTexto({ etiqueta, valor, alCambiar, tipo = 'texto', error, ayuda, autoComplete }: Props) {
  const [enfocado, setEnfocado] = useState(false);
  const parrafo = tipo === 'parrafo';
  const borde = error ? colores.error : enfocado ? colores.primario : colores.bordeControl;

  return (
    <View style={{ gap: espacio.xs }}>
      <Texto estilo="nota" style={{ fontFamily: fuentes.textoSemi, fontSize: tamanos.etiquetaCampo }}>
        {etiqueta}
      </Texto>
      <ConSombra activa={enfocado && !error}>
        <TextInput
          value={valor}
          onChangeText={alCambiar}
          onFocus={() => setEnfocado(true)}
          onBlur={() => setEnfocado(false)}
          accessibilityLabel={etiqueta}
          accessibilityHint={error ?? ayuda}
          selectionColor={colores.primario}
          cursorColor={colores.primario}
          {...TECLADO[tipo]}
          autoComplete={autoComplete ?? TECLADO[tipo].autoComplete}
          style={[
            texto.cuerpo,
            {
              height: parrafo ? undefined : toque.control,
              minHeight: parrafo ? medidas.campoParrafo : undefined,
              paddingHorizontal: espacio.m,
              paddingVertical: parrafo ? espacio.s : 0,
              color: colores.texto,
              backgroundColor: colores.superficie,
              borderWidth: grosor.borde,
              borderColor: borde,
            },
          ]}
        />
      </ConSombra>
      {error ? (
        <Texto estilo="nota" color="error">
          {error}
        </Texto>
      ) : ayuda ? (
        <Texto estilo="nota" color="textoSuave">
          {ayuda}
        </Texto>
      ) : null}
    </View>
  );
}
