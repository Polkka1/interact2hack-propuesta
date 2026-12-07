import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { usePerfilPropio } from '@/hooks/usePerfilPropio';
import { useSesion } from '@/hooks/useSesion';
import { espacio, medidas, toque, voz } from '@/tema';
import { Avatar } from './Avatar';
import { Boton } from './Boton';
import { Texto } from './Texto';

type Props = {
  titulo: string;
  alVolver?: () => void;
  /** Falso en el propio perfil. */
  conPerfil?: boolean;
};

function AccesoPerfil() {
  const { esInvitado } = useSesion();
  const { iniciales } = usePerfilPropio();
  if (esInvitado) {
    // Modo invitado (S1): en lugar del avatar, «Entrar».
    return <Boton texto={voz.botones.entrar} variante="texto" alPresionar={() => router.push('/acceso')} />;
  }
  return (
    <Pressable
      onPress={() => router.push('/perfil')}
      accessibilityRole="button"
      accessibilityLabel={voz.accesibilidad.abrirPerfil}
      hitSlop={espacio.xs}
      style={{ minWidth: toque.minimo, minHeight: toque.minimo, justifyContent: 'center', alignItems: 'flex-end' }}
    >
      <Avatar iniciales={iniciales} tamano={medidas.avatar.encabezado} />
    </Pressable>
  );
}

/** EncabezadoPantalla de DESIGN.md §3: título de la pantalla y, a la derecha, el acceso al perfil. */
export function EncabezadoPantalla({ titulo, alVolver, conPerfil = true }: Props) {
  return (
    <View style={{ paddingTop: espacio.s, paddingBottom: espacio.l, gap: espacio.xs }}>
      {alVolver ? (
        <View style={{ alignItems: 'flex-start' }}>
          <Boton texto={`‹ ${voz.botones.volver}`} variante="texto" alPresionar={alVolver} etiquetaAccesible={voz.botones.volver} />
        </View>
      ) : null}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: toque.minimo }}>
        <Texto estilo="titulo" accessibilityRole="header" style={{ flex: 1 }}>
          {titulo}
        </Texto>
        {conPerfil ? <AccesoPerfil /> : null}
      </View>
    </View>
  );
}
