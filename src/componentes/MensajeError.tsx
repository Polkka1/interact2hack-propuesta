import { View } from 'react-native';

import { colores, espacio, grosor } from '@/tema';
import { Texto } from './Texto';

/**
 * MensajeError de DESIGN.md §3: el error de un formulario que no es de un campo (al entrar, al guardar o al
 * borrar). El texto ya trae su «✕».
 */
export function MensajeError({ texto }: { texto: string }) {
  return (
    <View
      accessible
      accessibilityRole="alert"
      style={{ backgroundColor: colores.errorFondo, borderWidth: grosor.borde, borderColor: colores.error, padding: espacio.m }}
    >
      <Texto estilo="nota" color="error">
        {texto}
      </Texto>
    </View>
  );
}
