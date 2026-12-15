# AGENTS.md · App Interact2Hack

Reglas del proyecto para cualquier agente que escriba código o documentos aquí. Si una regla choca con lo que te piden, dilo antes de actuar.

## Qué es

App móvil informativa del hackatón Interact2Hack: splash con Nooby, registro e inicio de sesión, agenda, retos, mapa, auspiciantes y mentores, anuncios y perfil. Es un prototipo para Expo Go con datos de prueba.

## Documentos que mandan (léelos antes de tocar código)

| Documento | Qué decide |
| --- | --- |
| [docs/prd/interact2hack.md](docs/prd/interact2hack.md) | Qué se construye: secciones, campos y reglas (D#, E#, S#, A#) y los tres niveles del MVP |
| [DESIGN.md](DESIGN.md) | Cómo se ve: tokens, componentes, pantallas, voz, accesibilidad. **Toda pantalla sigue DESIGN.md** |
| [docs/historias/](docs/historias/) | Épicas e historias con criterios de aceptación |
| [docs/specs/](docs/specs/) | Qué se construye en cada historia y cómo se comprueba |

Orden: PRD → historia → spec → código. **No escribas el código de una historia que no tiene spec.** Si algo no está en el PRD, no lo inventes: anótalo como supuesto (S#) o punto abierto (A#) en el PRD y pregunta.

## Stack

- Expo SDK 58 con **expo-router** y **TypeScript** estricto. Expo cambia en cada SDK: antes de usar una API de Expo o React Native, revisa la documentación de la versión 58 (https://docs.expo.dev/versions/v58.0.0/) en lugar de confiar en lo que recuerdas. Debe abrir en **Expo Go**: no uses librerías con código nativo que Expo Go no incluya. Instala con `npx expo install <paquete>`.
- **Firebase JS SDK** (`firebase`): Authentication (correo y contraseña, anónimo para el invitado) y Firestore. La sesión persiste con `@react-native-async-storage/async-storage`.
- `@react-native-community/netinfo` para el estado de conexión; `react-native-svg` para los íconos pixel; `expo-font` para Jersey 10 y Sora.
- Sin librerías de UI ni de íconos: todos los componentes son propios y están en `src/componentes/`.
- Tests con `jest-expo` para la lógica pura de `src/logica/`.

## Estructura

```
src/
  app/                    Rutas de expo-router (solo pantallas: arman componentes, no definen estilos de marca)
    _layout.tsx           Carga fuentes, sesión y área segura
    index.tsx             Splash
    acceso.tsx            Entrar, crear cuenta, continuar como invitado
    perfil.tsx            Perfil (se abre desde el avatar)
    editar/               Formularios de la cuenta admin: actividad y reto (H7.1, H7.2)
    (pestanas)/           Las 5 pestañas con BarraNavegacion: agenda, retos, mapa, aliados, avisos
  tema/                   ÚNICO lugar con valores: colores, espacio, radio, grosor, sombra, texto, fuentes, toque y voz (textos)
  componentes/            Componentes de DESIGN.md §3 (Boton, CampoTexto, TarjetaActividad…)
  logica/                 Funciones puras con tests (validaciones, agenda, iniciales)
  servicios/              Firebase: inicialización, sesión, escritura del admin (contenido.ts), avisos de cambio e imagen de los retos
  hooks/                  useSesion (con esAdmin), useColeccion, useDocumento, useConexion
assets/                   Fuentes y archivos de marca (copias sin modificar de docs/diseno/)
datos-prueba/             JSON de ejemplo para Firestore, todos con esPrueba: true
scripts/                  revisar-tokens.mjs (npm run revisar; el hook design-guard usa sus reglas) y cargar-datos-prueba.mjs
firestore.rules           Reglas de seguridad de Firestore
```

Importa con el alias `@/` (apunta a `src/`): `import { colores } from '@/tema'`.

## Reglas de código

1. **Los tokens mandan.** Importa de `src/tema` (`colores`, `espacio`, `radio`, `grosor`, `sombra`, `texto`, `fuentes`, `toque`, `voz`). Fuera de `src/tema/` no escribas colores (`#…`, `rgb(`), familias de fuente ni textos de la voz sueltos. El hook `.claude/hooks/design-guard.mjs` lo revisa después de cada edición.
2. **Nombres en español**, igual que DESIGN.md: componentes (`Boton`, `TarjetaReto`), props (`alPresionar`, `variante`), archivos y funciones.
3. **Reutiliza** `Boton`, `CampoTexto`, las tarjetas y `EstadoPantalla`. Nada de un `Pressable` con estilos nuevos en cada pantalla.
4. Todo es **rectangular** (`radio.ninguno`), bordes de 2, sombra dura dibujada con una vista desplazada (no `shadow*` ni `elevation`). Lima (`acento`) solo para «ahora», uno por pantalla.
5. Jersey 10 nunca por debajo de 16 ni en párrafos, `fontWeight: '400'`, `maxFontSizeMultiplier={1.3}`. Sora respeta el tamaño del sistema.
6. **Accesibilidad:** lo tocable mide al menos `toque.minimo` (44), tiene `accessibilityRole` y una etiqueta. Los estados llevan símbolo y texto («● AHORA», «✕ …»).
7. Cada sección que lee datos muestra los cuatro estados de `EstadoPantalla`: cargando, vacío, error y sin conexión. Sin conexión, si hay datos guardados se muestran con `AvisoConexion` arriba; `EstadoPantalla` `sinConexion` solo cuando no hay nada guardado (PRD S8).
8. **Logo y Nooby:** el logo se usa sin modificar desde `assets/marca/`. Nooby pixel (`assets/nooby-pixel/`) va en su `CajaNooby` en el splash, el acceso y los estados. Fuera de la caja también decora, siempre que no tape información, no reciba toques y el lector de pantalla no lo anuncie (DESIGN.md §5).
9. **Datos de prueba** marcados con `esPrueba: true` y la etiqueta «DATOS DE PRUEBA» en pantalla.
10. **Cuenta admin (PRD D3, S17):** la app la reconoce por `admins/{uid}`, que solo se crea en la consola de Firebase. Las acciones de editar se muestran solo con `esAdmin` de `useSesion`, y `firestore.rules` rechaza cualquier escritura de contenido de otra cuenta: las dos cosas, nunca solo la de la pantalla. Antes de escribir, revisa la conexión (Firestore deja la escritura en cola y la promesa no termina).
11. **Privacidad (PRD D2, D4):** el documento `usuarios/{uid}` guarda solo nombre, apellido, correo y celular. La contraseña la maneja Firebase Authentication y nunca se guarda en Firestore.

## Secretos

- La configuración de Firebase vive en `.env` (en `.gitignore`). El repositorio solo tiene `.env.example` con los nombres.
- **Nunca pidas, leas, imprimas ni pegues valores de `.env`** en el chat, en commits o en archivos. Si falta una variable, di cuál y deja que la persona la escriba.

## Comandos

| Comando | Para qué |
| --- | --- |
| `npm install` | Dependencias |
| `npx expo start` | Abre el servidor; se escanea el QR con Expo Go |
| `npm run revisar` | Colores y fuentes sueltas fuera de `src/tema/`, y tokens iguales a DESIGN.md |
| `npm run tipos` | `tsc --noEmit` |
| `npm test` | Tests de `src/logica/` |
| `npm run datos` | Carga los datos de prueba en Firestore con la cuenta admin de `.env` |

Antes de dar por terminada una historia: `npm run revisar`, `npm run tipos` y `npm test` pasan, y cada fila de la tabla criterio → verificación de su spec está comprobada.

## Git

- Una historia por commit, después del commit de su spec: `feat(H3.1): agenda por día con la actividad en curso`.
- Documentos: `docs: …`; configuración: `chore: …`. Mensajes en español que digan qué hace el cambio.
- Al terminar una historia, actualiza su estado en [docs/historias/README.md](docs/historias/README.md).
