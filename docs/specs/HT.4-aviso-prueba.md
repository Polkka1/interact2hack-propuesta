# Spec HT.4 · Probar cómo llega un aviso

- **Historia:** [HT.4](../historias/ET-transversal.md#-ht4--probar-cómo-llega-un-aviso) · **Supuesto:** S19 · **Puntos abiertos:** A4, A14 · **Nivel:** 2

## Qué se construye

| Pieza | Archivo | Detalle |
| --- | --- | --- |
| Pantalla | `src/app/(pestanas)/avisos.tsx` | Reemplaza la pantalla de espera. `Pantalla` + `EncabezadoPantalla` «Avisos» + `Etiqueta` «DATOS DE PRUEBA» (si hay avisos) + `Boton` secundario «Enviar aviso de prueba» + `MensajeError` (si el teléfono no deja notificar) + `FlatList` de `TarjetaAnuncio`. Sin avisos, `EstadoPantalla` vacío con el texto de siempre. Guarda los avisos en el estado de la pantalla |
| Tarjeta | `src/componentes/TarjetaAnuncio.tsx` | DESIGN.md §3: título (`texto.subtitulo`), mensaje (`texto.cuerpo`) y hora (`texto.nota`, `textoSuave`). No leído: borde izquierdo de 6 (`grosor.anuncioNuevo`) en `primario` y `Etiqueta` `nuevo` «● NUEVO». Leído: borde de 2 en `borde` y «Leído» en `textoSuave`. Tocable (`accessibilityRole="button"`, alto mínimo 44) solo si no está leído; al tocarlo llama `alPresionar` |
| Lógica | `src/logica/avisos.ts` | Tipo `Aviso` (`id`, `titulo`, `mensaje`, `publicado` en ISO, `leido`, `esPrueba`). `crearAvisoPrueba(ahora, numero)`, `ordenarAvisos(avisos)` (el más reciente primero) y `marcarLeido(avisos, id)` |
| Servicio | `src/servicios/notificaciones.ts` | `mostrarNotificacion({ titulo, mensaje })` → `'mostrada' \| 'sinPermiso' \| 'error'`. Carga `expo-notifications` recién al primer uso, define el manejador para que la notificación se vea con la app abierta, crea el canal de Android «Avisos» antes de pedir permiso (Android 13 no muestra la pregunta sin canal), pide permiso si hace falta y programa la notificación inmediata (`trigger: null`) |
| Textos | `src/tema/voz.ts` | `voz.avisos`: botón, título y mensaje del aviso de prueba, «● NUEVO», «Leído», etiqueta accesible y error de permiso. Se quita `voz.espera.avisos` (el vacío pasa a `voz.avisos`) |
| Paquete | `package.json` | `expo-notifications` (`npx expo install`). Las notificaciones locales funcionan en Expo Go; las push no (SDK 53 en adelante) |

Sin datos remotos: el aviso vive solo en la pantalla y se pierde al cerrar la app (S19). Como no lee Firestore, la pantalla no tiene estados de carga, error ni sin conexión, igual que el Mapa (HT.3).

En Expo Go, `expo-notifications` escribe dos advertencias sobre las push al cargarse. El servicio las silencia con `LogBox.ignoreLogs`, porque no aplican a las notificaciones locales y en la presentación tapan la pantalla.

### Textos (`voz.avisos`)

- Botón: «Enviar aviso de prueba».
- Aviso: título «Aviso de prueba», mensaje «Así te llega un aviso de la organización durante el evento.». Desde el segundo: «Aviso de prueba 2», «Aviso de prueba 3»…
- No leído: «● Nuevo» (en mayúsculas por `texto.etiqueta`). Leído: «Leído».
- Etiqueta accesible: «Aviso, Aviso de prueba, 14:05, nuevo. Toca para marcarlo como leído» o «…, leído».
- Sin permiso: «✕ El teléfono no dejó mostrar la notificación. Activa las notificaciones de Expo Go en Ajustes y vuelve a intentar.».
- Otro error: el error general.
- Vacío: «Sin avisos» y «Todavía no hay avisos. Nooby te cuenta cuando haya novedades.».

## Criterio → verificación

| Criterio | Verificación |
| --- | --- |
| CA1 Botón para cualquier sesión y vacío con Nooby | Revisión de `avisos.tsx`: no lee `esAdmin`. Expo Go: como invitado y con cuenta |
| CA2 Notificación del sistema, también con la app abierta | Expo Go: tocar «Enviar aviso de prueba», aceptar el permiso y ver la notificación arriba. Bajar la cortina: sigue ahí |
| CA3 Aviso arriba con hora, «● NUEVO» y datos de prueba | test: `crearAvisoPrueba` (título numerado, `esPrueba`, no leído), `ordenarAvisos`. Expo Go: enviar dos avisos |
| CA4 Marcar como leído | test: `marcarLeido`. Expo Go: tocar el aviso |
| CA5 Sin permiso | Expo Go: quitar las notificaciones de Expo Go en Ajustes y enviar un aviso: aparece en la lista y el mensaje «✕» |
| CA6 Solo en el teléfono | Revisión: `avisos.tsx` y `notificaciones.ts` no importan Firestore. Consola: no hay colección `avisos` |
| Tokens | `npm run revisar` |
