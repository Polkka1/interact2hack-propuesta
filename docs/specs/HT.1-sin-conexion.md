# Spec HT.1 · Saber que estoy sin conexión

- **Historia:** [HT.1](../historias/ET-transversal.md#-ht1--saber-que-estoy-sin-conexión) · **Supuesto:** S8 · **Nivel:** 1 (requisito no funcional del PRD §7)

## Qué se construye

| Pieza | Archivo | Detalle |
| --- | --- | --- |
| Conexión | `src/hooks/useConexion.ts` | `@react-native-community/netinfo`: `{ conectado }`, donde `conectado = isConnected !== false && isInternetReachable !== false` (mientras no se sabe, se asume conectado) |
| Datos | `useColeccion`, `useDocumento` | Sin conexión, el estado pasa a `sinConexion` y no se muestra nada guardado. Firestore usa caché solo en memoria (la del SDK web), y la sección no muestra datos si el estado es `sinConexion`. Al volver la conexión, se vuelve a cargar solo |
| Estado | `EstadoPantalla` tipo `sinConexion` | Fondo `avisoFondo`, borde `aviso`, `IconoPixel` «sinred» 24 en `aviso`, «! ESTÁS SIN CONEXIÓN», «Conéctate para ver la información al día.» y `Boton` secundario «Reintentar». `accessibilityRole="alert"`. Reemplaza todo el contenido de la sección, debajo del encabezado |
| Acceso | `src/logica/errores.ts` | `auth/network-request-failed` → «✕ No hay conexión. Conéctate y vuelve a intentar.» |

## Datos

Ninguno nuevo.

## Criterio → verificación

| Criterio | Verificación |
| --- | --- |
| CA1 Reemplaza agenda, retos y detalle | Expo Go: modo avión en cada una |
| CA2 Alerta accesible | Expo Go con TalkBack o VoiceOver: se lee al aparecer |
| CA3 Vuelve con datos al día | Expo Go: quitar el modo avión y tocar «Reintentar» (o esperar) |
| CA4 Mensaje en acceso | test: `errores.test.ts`. Expo Go: modo avión y «Entrar» |
| Tokens | `npm run revisar` |
