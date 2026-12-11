# Spec HT.3 · Ubicar los lugares en el mapa

- **Historia:** [HT.3](../historias/ET-transversal.md#-ht3--ubicar-los-lugares-en-el-mapa) · **Decisión:** E3 · **Supuestos:** S16 · **Punto abierto:** A6 · **Nivel:** 2

## Qué se construye

| Pieza | Archivo | Detalle |
| --- | --- | --- |
| Pantalla | `src/app/(pestanas)/mapa.tsx` | Reemplaza la pantalla de espera. `Pantalla` + `EncabezadoPantalla` «Mapa» + `ScrollView` con: `PlanoMapa`, la línea de selección, el título «Lugares», `LeyendaMapa` y el crédito. Guarda en estado el número seleccionado (o ninguno). Al tocar una fila de la leyenda sube al plano (sin animación con «reducir movimiento») |
| Plano | `src/componentes/PlanoMapa.tsx` | `Image` de `assets/mapa-usfq-pixel-x4.png` a todo el ancho disponible, con la proporción del plano (288 × 480). Encima, un `PuntoMapa` por lugar en la posición que da `posicionPunto`. La imagen se anuncia como «Plano del Campus Cumbayá de la USFQ» |
| Punto | `src/componentes/PuntoMapa.tsx` | DESIGN.md §3: cuadro de 28 (`medidas.puntoMapa`), número en Jersey 10, fondo `primario`, texto `sobrePrimario`, borde 2 `sobrePrimario`, sombra dura de 2 (`sombra.puntoMapa`). Seleccionado: fondo `acento` y texto `sobreAcento`. `hitSlop` de 8 por lado: zona tocable de 44. `accessibilityRole="button"`, etiqueta «Lugar 10, Coliseo Alexandros» y `accessibilityState={{ selected }}` |
| Leyenda | `src/componentes/LeyendaMapa.tsx` | Una fila tocable por lugar, de al menos 44 de alto: número en un cuadro `primario` de 28 y nombre en `texto.cuerpo`. Fila seleccionada: fondo `superficieAlta` y borde 2 `primario` (sin lima: el lima es del punto). Misma etiqueta y estado de accesibilidad que el punto |
| Lógica | `src/logica/mapa.ts` | `PLANO` (288 × 480), `LUGARES` (los 12 de abajo, con `numero`, `nombre`, `x`, `y` en pixeles del plano), `posicionPunto(lugar, anchoPlano, lado)` → `{ left, top }` del cuadro centrado en el lugar y sin salirse del plano, `alternarSeleccion(actual, numero)` → el número o `null` si ya estaba |
| Tokens | `src/tema/espacio.ts`, `src/tema/voz.ts` | `medidas.puntoMapa` 28. `voz.mapa`: título de la leyenda, ayuda, selección, etiqueta del punto, etiqueta del plano y crédito. Se quita `voz.espera.mapa` |

Sin datos remotos: el plano y los lugares van dentro de la app (S16). La pantalla no tiene estados de carga, error ni sin conexión, porque no lee nada de Firestore. La regla 7 de AGENTS.md vale para las secciones que leen datos.

### Textos (`voz.mapa`)

- Título de la leyenda: «Lugares».
- Sin selección, debajo del plano: «Toca un punto o un lugar de la lista para ubicarlo.» (`textoSuave`).
- Con selección: «● 10 · Coliseo Alexandros» (`texto.subtitulo`, blanco).
- Etiqueta de punto y fila: «Lugar 10, Coliseo Alexandros».
- Plano: «Plano del Campus Cumbayá de la USFQ».
- Crédito, al final: «Plano: © colaboradores de OpenStreetMap» (`texto.nota`, `textoSuave`). La licencia ODbL de OpenStreetMap lo pide.

## Plano y lugares

**Plano.** `assets/mapa-usfq-pixel.png` mide 288 × 480: 1 pixel equivale a 1 metro, con el norte arriba. Se dibujó con la geometría de OpenStreetMap (contorno del campus, calles, edificios y canchas) y el estilo pixel se hizo con PixelLab. `assets/mapa-usfq-pixel-x4.png` es la misma imagen a ×4 con vecino más cercano: el teléfono solo la reduce, así el pixel no se emborrona (como Nooby, DESIGN.md §5).

**Lugares** (posición en pixeles del plano, centro del punto). Están numerados de norte a sur:

| # | Lugar | x | y |
| --- | --- | --- | --- |
| 1 | Teatro Epicuro | 130 | 30 |
| 2 | Biblioteca · Edificio Cicerón | 106 | 70 |
| 3 | Hall Principal · Edificio Espejo | 140 | 95 |
| 4 | Edificio Maxwell | 240 | 100 |
| 5 | Edificio Darwin · Salón Azul | 190 | 120 |
| 6 | Edificio Galileo | 151 | 147 |
| 7 | Teatro Casa Blanca | 216 | 161 |
| 8 | Edificio Miguel de Santiago | 55 | 211 |
| 9 | La Pagoda | 167 | 212 |
| 10 | Coliseo Alexandros | 167 | 251 |
| 11 | Áreas deportivas | 130 | 285 |
| 12 | Paseo San Francisco (por el puente) | 115 | 430 |

**Que no se encimen.** En el teléfono más angosto (320 de ancho, menos 16 por lado) el plano mide 288, o sea ×1. Un punto de 28 no tapa a otro si sus centros están a 30 pixeles o más en x o en y. El test lo comprueba para cada par.

## Criterio → verificación

| Criterio | Verificación |
| --- | --- |
| CA1 Plano con 12 puntos y leyenda | test: `mapa.test.ts` (12 lugares, números del 1 al 12 sin repetir, todos dentro del plano). Expo Go: pestaña Mapa |
| CA2 Puntos de 44 y sin encimarse | test: `mapa.test.ts` (distancia mínima de 30 y `posicionPunto` dentro del plano). Revisión de `PuntoMapa.tsx`: 28 + `hitSlop` de 8 por lado = 44 |
| CA3 Selección en lima con su nombre, y se desmarca | test: `alternarSeleccion`. Expo Go: tocar el punto 10 y la fila 10, y tocar otra vez |
| CA4 Sin conexión, sin carga | Revisión de `mapa.tsx`: no usa `useColeccion` ni `EstadoPantalla`. Expo Go: modo avión, abrir Mapa |
| CA5 Lector de pantalla | Revisión de las etiquetas y de `accessibilityState`. TalkBack o VoiceOver en Expo Go |
| CA6 Crédito de OpenStreetMap | Expo Go: al final de la leyenda |
| Tokens | `npm run revisar` |
