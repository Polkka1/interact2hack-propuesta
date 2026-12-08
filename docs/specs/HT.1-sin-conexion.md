# Spec HT.1 · Seguir usando la app sin conexión

- **Historia:** [HT.1](../historias/ET-transversal.md#-ht1--seguir-usando-la-app-sin-conexión) · **Supuesto:** S8 (PRD 1.2) · **Punto abierto:** A3 · **Nivel:** 1 (requisito no funcional del PRD §7)
- **Cambio en 1.2:** antes, sin internet, cada sección se reemplazaba por «Estás sin conexión». Con un wifi débil eso dejaba la app sin uso (feedback del Avance 2), así que ahora se muestra lo último que cargó, con su hora.

## Qué se construye

| Pieza | Archivo | Detalle |
| --- | --- | --- |
| Conexión | `src/hooks/useConexion.ts` | `@react-native-community/netinfo`: `{ conectado }`, donde `conectado = isConnected !== false && isInternetReachable !== false` (mientras no se sabe, se asume conectado) |
| Guardado | `src/servicios/guardado.ts` | `guardar(clave, datos, { persistir })` y `leerGuardado(clave)` → `{ datos, guardado }` (fecha ISO de la carga). Copia en memoria para toda la sesión; con `persistir`, también en `AsyncStorage` con el prefijo `guardado:`. `borrarGuardadosDeSesion()` vacía la memoria |
| Colecciones | `src/hooks/useColeccion.ts` | Cada carga correcta se guarda con `persistir` (agenda y retos son públicos). Sin conexión, o si Firestore responde `unavailable`, usa lo guardado: estado `listo` y `guardado` con la fecha. Sin nada guardado, estado `sinConexion`. Si ya hay datos, una recarga no vuelve a «Cargando…». Al volver la conexión, recarga sola |
| Documentos | `src/hooks/useDocumento.ts` | Igual, pero solo en memoria (el perfil no se escribe en el teléfono). Si el documento no está guardado, lo busca en la colección guardada (el detalle de un reto sale de la lista de retos) |
| Título del aviso | `src/logica/guardado.ts` | `tituloAvisoConexion(guardado, ahora)` → «! Sin conexión · datos de las 14:05» si es el mismo día en Ecuador, «! Sin conexión · datos del 19/02, 14:05» si no. Textos en `voz.estados` |
| Franja | `src/componentes/AvisoConexion.tsx` | Props `guardado` y `alReintentar`. Fondo `avisoFondo`, borde `aviso`, `IconoPixel` «sinred» 20, «! Sin conexión · datos de las 14:05» en `etiqueta` `aviso`, «Puede haber cambios que todavía no ves.» en `nota` y `Boton` secundario «Reintentar». El texto lleva `accessibilityRole="alert"` y «Reintentar» queda como botón aparte. Va debajo del encabezado en agenda, retos, detalle y perfil |
| Estado | `EstadoPantalla` tipo `sinConexion` | Sin cambios de aspecto. Solo aparece si la sección no tiene nada guardado |
| Cerrar sesión | `src/servicios/sesion.ts` | `salir()` llama a `borrarGuardadosDeSesion()` |
| Acceso | `src/logica/errores.ts` | `auth/network-request-failed` → «✕ No hay conexión. Conéctate y vuelve a intentar.» |

## Datos

Nada nuevo en Firestore. En el teléfono, `AsyncStorage` guarda `guardado:coleccion:actividades` y `guardado:coleccion:retos` (datos públicos). El documento `usuarios/{uid}` nunca se escribe en el teléfono (PRD D4).

## Criterio → verificación

| Criterio | Verificación |
| --- | --- |
| CA1 Franja con la hora sobre los datos guardados | Expo Go: abrir agenda y retos, activar el modo avión y volver a cada sección (también el detalle de un reto) |
| CA1 Hora de otro día | test: `guardado.test.ts` |
| CA2 Guardado tras cerrar la app | Expo Go: con datos cargados, cerrar la app, activar el modo avión y abrirla |
| CA3 Pantalla completa sin nada guardado | Expo Go: borrar los datos de Expo Go (o instalar en otro teléfono), activar el modo avión y abrir la app |
| CA4 Alerta accesible | Expo Go con TalkBack o VoiceOver: se lee al aparecer |
| CA5 Vuelve con datos al día | Expo Go: quitar el modo avión; la franja desaparece sola o con «Reintentar» |
| CA6 Mensaje en acceso | test: `errores.test.ts`. Expo Go: modo avión y «Entrar» |
| CA7 Perfil borrado al salir | Revisión de código: `salir()` llama a `borrarGuardadosDeSesion()`; el perfil nunca usa `persistir` |
| Tokens | `npm run revisar` |
