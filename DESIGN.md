# DESIGN.md · App Interact2Hack · «Señal Pixel»

Sistema de diseño de la app. Léelo antes de crear o modificar cualquier pantalla, componente o tema.

- **Para personas:** el brand board en [`docs/diseno/brand-board.html`](docs/diseno/brand-board.html) muestra este mismo sistema.
- **De dónde salen las decisiones:** [`docs/diseno/BRIEF.md`](docs/diseno/BRIEF.md) (personalidad y referencias) y el [PRD](docs/prd/interact2hack.md) (las reglas D#, E#, S#).
- **Fuente de verdad de los valores:** `src/tema/`. Este documento explica las decisiones; si cambias un valor, cámbialo en los tres lugares (aquí, en `src/tema/` y en el brand board). `npm run revisar` compara este documento con `src/tema/`.
- **Si algo no está aquí:** no lo inventes. Usa el componente o el token más cercano y anota el hueco en «Decisiones pendientes».

## 1. Principios

1. **Lo de ahora, primero.** La pregunta más frecuente durante el hackatón es «¿qué está pasando y dónde?». La actividad en curso se ve sin desplazarse y es lo único en lima.
2. **Una sola señal lima.** El lima `acento` significa «ahora» (actividad en curso, pestaña activa, botón presionado). Como máximo hay un elemento lima destacado por pantalla, y nunca es decoración ni fondo grande.
3. **Pixel con propósito.** El estilo 8 bit vive en títulos, horas, etiquetas, bordes rectos y botones con sombra dura. Todo lo que se lee en frases va en Sora. Si lo pixel le quita legibilidad a algo, gana la legibilidad.
4. **Legible a las 3 a. m.** Fondo negro, contraste de al menos 4,5:1 en todo texto y nada que dependa solo del color: cada estado lleva un símbolo y una palabra.
5. **Información con su hora.** Sin conexión, la app sigue mostrando lo último que cargó y avisa de qué hora son esos datos con `AvisoConexion`. Si la sección nunca cargó, muestra «Estás sin conexión» con «Reintentar» (PRD S8). Nunca muestra datos guardados sin avisar. Nooby acompaña los estados vacíos, pero nunca tapa información.

## 2. Tokens

Se exportan desde `src/tema/index.ts` como `colores`, `espacio`, `radio`, `grosor`, `sombra`, `texto`, `fuentes`, `toque`, `medidas` y `voz` (los textos de la §6). Ningún archivo fuera de `src/tema/` escribe un color hexadecimal ni un tamaño suelto. Los nombres y valores coinciden con las variables CSS del brand board.

### 2.1 Colores

Solo modo oscuro. Los de marca (`fondo`, `primario`, `profundo`, `acento`, `sobrePrimario`) vienen del brandboard del cliente «Señal Neón»; el resto los agrega el equipo.

| Token | Valor | Uso | Contraste |
| --- | --- | --- | --- |
| `colores.fondo` | `#050307` | Fondo de toda pantalla | `texto` 20,5:1 |
| `colores.superficie` | `#140D20` | Tarjetas, campos, barra de navegación | `texto` 19,0:1 |
| `colores.superficieAlta` | `#21173A` | Presionado (secundario), seleccionado, deshabilitado | `texto` 16,8:1 |
| `colores.borde` | `#2E2540` | Borde de tarjetas y separadores (decorativo) | — |
| `colores.bordeControl` | `#7E758F` | Borde de campos y controles | 4,4:1 sobre `superficie` (mín. 3:1) |
| `colores.texto` | `#FFFFFF` | Texto principal | 19,0:1 sobre `superficie` |
| `colores.textoSuave` | `#A9A3B5` | Texto secundario, lugar, ayudas, pestaña inactiva | 7,8:1 sobre `superficie` |
| `colores.primario` | `#A46CFB` | Morado de «INTERACT»: acción principal, enlaces, categoría, día seleccionado | 5,5:1 como texto sobre `superficie` |
| `colores.sobrePrimario` | `#0B0612` | Texto sobre `primario` | 5,8:1 |
| `colores.profundo` | `#5B2BB5` | Sombra dura de botones, caja de Nooby, avatar | `texto` encima 8,5:1 |
| `colores.acento` | `#5CF000` | Lima del «2»: solo «ahora» | 12,6:1 como texto sobre `superficie` |
| `colores.sobreAcento` | `#0B0612` | Texto sobre `acento` | 13,3:1 |
| `colores.exito` / `colores.exitoFondo` | `#7CF29A` / `#0E2A18` | Confirmaciones | 11,0:1 |
| `colores.error` / `colores.errorFondo` | `#FF7A7A` / `#2E0F16` | Errores de campo y de carga | 7,0:1 (7,5:1 sobre `superficie`) |
| `colores.aviso` / `colores.avisoFondo` | `#FFC145` / `#2B1F05` | Sin conexión | 10,0:1 |
| `colores.cajaNooby` | `#E4D6FF` | Solo el fondo de la `CajaNooby`: Nooby es morado y sobre los morados del sistema se pierde | Sin texto encima |
| `colores.escenaLejos` / `colores.escenaMedia` | `#1A1029` / `#2A1847` | Solo los edificios lejanos y medios de la `EscenaPixel` (los cercanos usan `sobrePrimario`) | Sin texto encima |

Combinaciones verificadas dentro de los estados: `textoSuave` y `primario` sobre `errorFondo` (7,2 y 5,1:1) y sobre `avisoFondo` (6,6 y 4,7:1).

Reglas de color:

- El lima es escaso: un solo elemento destacado en `acento` por pantalla. Nunca fondo de pantalla o de sección.
- No uses `profundo` como color de texto sobre `fondo` (2,4:1): solo es fondo o sombra.
- Éxito, error y aviso son **semánticos**: solo para estados, siempre con símbolo (✓, ✕, !) y texto.
- No hay degradados en la interfaz. La única excepción es la `EscenaPixel` (splash, acceso y fondo de las pantallas internas).
- No hay botón «presionado» en morado oscuro: el primario presionado pasa a `acento` con `sobreAcento`.

### 2.2 Espacio

Escala de 4: `espacio.xs` 4 · `espacio.s` 8 · `espacio.m` 12 · `espacio.l` 16 · `espacio.xl` 24 · `espacio.xxl` 32.

- Margen lateral de pantalla: `l` (16). Relleno de tarjeta: `l` (16), o `m` (12) en tarjetas compactas.
- Separación entre tarjetas de una lista: `m` (12). Entre secciones: `xl` (24).

### 2.3 Radio, grosor y sombra

- `radio.ninguno` 0: **todo es rectangular** (botones, campos, tarjetas, etiquetas, avatar). Es el pixel y la regla de la marca.
- `grosor.borde` 2: borde de tarjetas, campos, botones y etiquetas.
- `grosor.marca` 4: la barra lima sobre la pestaña activa. El borde izquierdo de un anuncio nuevo mide 6.
- `sombra.dura`: desplazada `{ x: 4, y: 4 }`, sin desenfoque, color `profundo`. Solo para el `Boton` primario y la `CajaNooby` (que la usa en `primario`), y en `acento` para la `TarjetaActividad` en curso. En React Native se dibuja como una vista desplazada detrás, no con `shadow*` ni `elevation`.

### 2.4 Texto

Dos familias, las dos con licencia SIL OFL (archivos en `docs/diseno/fuentes/`; en la app se cargan con `expo-font`). Sora se carga en sus cortes estáticos 400 y 600 de Google Fonts (`@expo-google-fonts/sora`) porque React Native no usa el eje de peso de un archivo variable:

- **Jersey 10** (`fuentes.pixel`): pixel condensada, un solo grosor (400). Solo para títulos, horas, números, etiquetas, botones y pestañas. **Nunca menos de 16** y nunca en párrafos. Se eligió en lugar de Pixelify Sans porque distingue C/O, 2/Z y S/5.
- **Sora** (`fuentes.texto`): la fuente de texto de la marca. Para cuerpo, títulos de tarjeta, campos y mensajes.

| Token | Familia | Tamaño / interlineado | Peso | Uso |
| --- | --- | --- | --- | --- |
| `texto.display` | Jersey 10 | 44 / 44 | 400, MAYÚS | Título grande del splash o del registro |
| `texto.titulo` | Jersey 10 | 32 / 32 | 400, MAYÚS | Título de pantalla, uno por pantalla |
| `texto.hora` | Jersey 10 | 26 / 28 | 400, cifras tabulares | Hora de inicio de una actividad; número de reto (44) |
| `texto.subtitulo` | Sora | 17 / 22 | 600 | Título de tarjeta |
| `texto.cuerpo` | Sora | 16 / 24 | 400 | Texto general y campos |
| `texto.nota` | Sora | 14 / 20 | 400 | Lugar, descripción corta, ayuda de campo |
| `texto.etiqueta` | Jersey 10 | 16 / 16 | 400, MAYÚS, espaciado 0,1 em | Etiquetas, botones (20), pestañas, día |

- Horas en formato de 24 horas (`09:00`). Días abreviados en mayúsculas (`VIE 19`).
- Sora respeta el tamaño de texto del sistema. Jersey 10 puede crecer como máximo 1,3× (`maxFontSizeMultiplier={1.3}`).
- Nunca negrita sintética en Jersey 10 (`fontWeight` siempre `'400'`).

### 2.5 Toque

`toque.minimo` 44: alto y ancho mínimos de todo lo tocable (pestañas, filas, puntos del mapa). Botones y campos miden 48 de alto.

### 2.6 Medidas de componentes

`medidas` reúne los tamaños fijos que nombran los componentes de la §3, para que ninguna pantalla los escriba a mano: `cajaNooby` 168 (splash) y 96 (estados), `noobyPixel` 160 (splash, ×2) y 80 (estados, ×1), `noobyCartel` 48 × 32 (×2, sobre un número) y 24 × 16 (×1, en la pestaña activa) con `solape` 4, `noobyCamina` 32, `avatar` 44, 56 y 96 (iniciales a 20, 24 y 40), `logo` 96 mínimo, 200 en el splash y 160 en el acceso, `icono` 20 y 24, `campoParrafo` 96, `columnaHora` 64, `columnaNumero` 48, `bloqueCarga` 12, `puntoMapa` 28, `escena` 168 (splash), 96 (acceso) y 168 (fondo), y `opacidadEscenaFondo` 0,4. Se exporta junto con los demás tokens.

## 3. Componentes

Todos viven en `src/componentes/`, con props en español y estilos que usan solo tokens. No se usan librerías de UI. Los íconos son pixel (ver `IconoPixel`).

### `Boton`
- Props: `texto`, `alPresionar`, `variante` (`'primario' | 'secundario' | 'texto'`), `deshabilitado?`, `cargando?`.
- Primario: fondo `primario`, texto `sobrePrimario`, borde 2 `sobrePrimario` y `sombra.dura`. **Presionado:** se desplaza 4, 4, pierde la sombra y pasa a `acento` con `sobreAcento`, como un botón de juego.
- Secundario: borde 2 `primario`, texto `primario`, sin relleno; presionado: fondo `superficieAlta`.
- Texto: solo texto `primario` subrayado (2 de grosor). Para acciones menores («Continuar como invitado», «Entrar» en el encabezado).
- Deshabilitado: fondo `superficieAlta`, texto `textoSuave`, sin sombra.
- Texto en `texto.etiqueta` a 20, mayúsculas. Alto 48. `accessibilityRole="button"` y `accessibilityState={{ disabled, busy: cargando }}`.

### `CampoTexto`
- Props: `etiqueta`, `valor`, `alCambiar`, `tipo` (`'texto' | 'correo' | 'telefono' | 'contrasena' | 'hora' | 'numero' | 'parrafo'`), `error?`, `ayuda?`.
- `hora` y `numero` abren el teclado numérico (`hora` con «:»). `parrafo` es de varias líneas (al menos 96 de alto, crece con el texto) y escribe en mayúscula al inicio de cada frase. Los tres los usan solo los formularios del admin (PRD S17).
- Etiqueta arriba en Sora 14/600. Campo de 48 de alto, fondo `superficie`, borde 2 `bordeControl`. Con foco: borde `primario` y `sombra.dura`.
- Con error: borde `error` y mensaje debajo en `error` que empieza con «✕». `accessibilityLabel` = etiqueta; el error se anuncia como `accessibilityHint`.
- Validaciones del registro (PRD D2, S12 a S14), con el mensaje que se muestra:
  - Nombre o apellido vacío: «✕ Escribe tu nombre.» / «✕ Escribe tu apellido.»
  - Correo sin formato válido: «✕ Revisa el correo: falta algo como nombre@correo.com.»
  - Celular que no tiene 10 dígitos o no empieza con 09: «✕ El celular debe tener 10 dígitos y empezar con 09. Revísalo y vuelve a intentar.»
  - Contraseña de menos de 8 caracteres: «✕ La contraseña necesita al menos 8 caracteres.»
  - Correo ya registrado: «✕ Ese correo ya tiene una cuenta. Inicia sesión.»
  - Correo o contraseña incorrectos al entrar: «✕ El correo o la contraseña no coinciden. Revísalos y vuelve a intentar.»

### `EncabezadoPantalla`
- Props: `titulo`, `alVolver?`.
- Título en `texto.titulo`. A la derecha, el `Avatar` (iniciales) que abre el Perfil. En modo invitado se reemplaza por un `Boton` texto «Entrar» (PRD S1).

### `BarraNavegacion`
- Cinco pestañas: Agenda, Retos, Mapa, Aliados (sección Auspiciantes y mentores) y Avisos (sección Anuncios); los nombres cortos son el supuesto S11 del PRD. El Perfil se abre desde el avatar del encabezado. Con splash y registro, son las 8 secciones del PRD §4.
- Cada pestaña: `IconoPixel` de 20 y etiqueta `texto.etiqueta`, al menos 60 de alto. Activa: texto e ícono `acento`, una barra lima de 4 arriba y `NoobyAsoma` sobre ella (§5). Inactiva: `textoSuave`.
- `accessibilityRole="tab"` y `accessibilityState={{ selected }}`.

### `SelectorDia`
- Props: `dias` (`['VIE 19', 'SÁB 20', 'DOM 21']`), `seleccionado`, `alCambiar`.
- Tres botones iguales de 44 de alto, borde 2 `borde`. Seleccionado: fondo `primario`, texto `sobrePrimario`.

### `TarjetaActividad`
- Props: `horaInicio`, `horaFin`, `titulo`, `lugar`, `estado` (`'pasada' | 'ahora' | 'proxima'`), `alVerEnMapa`.
- Hora de inicio en `texto.hora` a la izquierda (64 de ancho), con la hora de fin debajo. Título en `texto.subtitulo` y el lugar como enlace `primario` con ícono de mapa: «Teatro · ver en el mapa» (PRD E2).
- `ahora`: borde y `sombra.dura` en `acento`, hora en `acento` sostenida por `NoobyCartel` (§5) y la `Etiqueta` «● AHORA» (PRD E1). `pasada`: todo en `textoSuave` y «✓ Terminó».
- Lectura accesible: «10:00 a 13:00, Mentorías por reto, en curso, Salas por reto».
- `alEditar?` (solo la cuenta admin, PRD S17): la tarjeta se abre aunque no tenga descripción y, abierta, muestra el `Boton` texto «Editar» debajo de la descripción.

### `TarjetaReto`
- Props: `numero`, `nombre`, `categoria`, `descripcion`, `alPresionar`.
- Número en Jersey 10 de 44 en `primario` (columna de 48) sostenido por `NoobyCartel` (§5), `Etiqueta` de categoría, nombre y descripción corta (PRD S5).
- **Solo informa** (PRD D7): no tiene botones de inscripción ni de entrega. Al tocarla se abre el detalle del reto.

### `TarjetaAnuncio`
- Props: `titulo`, `mensaje`, `hora`, `leido`, `alPresionar?`.
- No leído: borde izquierdo de 6 en `primario` y la `Etiqueta` «● NUEVO». Leído: borde normal y el texto «Leído».
- No leída, la tarjeta es tocable (mínimo 44) y al tocarla se marca como leída. Lectura accesible: «Aviso, Aviso de prueba, 14:05, nuevo».
- Son avisos de la organización, nunca publicidad (PRD D10, S2).

### `TarjetaAliado`
- Props: `tipo` (`'auspiciante' | 'mentor'`), `nombre`, `detalle`, `logo?` o `iniciales?`, `alPresionar`.
- Auspiciante: el logo sobre una placa blanca de 88 × 56 (los logos de las empresas suelen ser oscuros) y «Ver página». Mentor: `Avatar` de 56 con iniciales (o foto, pendiente A10) y la especialidad.
- Abre la página del auspiciante o el perfil del mentor (PRD D8). Sin beneficios ni cupones (D9).

### `ImagenReto`
- Props: `imagen` (`{ uri, ancho, alto }`), `etiqueta`.
- La imagen opcional de un reto (PRD S18) a todo el ancho, con la proporción de la imagen limitada entre 3:4 y 2:1 y `contentFit="cover"`. Borde 2 `borde`, sin radio. No se recolorea ni se le pone filtro. Se anuncia como imagen: «Imagen del reto 02, Datos e IA aplicada».
- Va en el detalle del reto, arriba del número. La `TarjetaReto` de la lista no muestra imagen.

### `SelectorImagen`
- Props: `imagen` (o `null`), `etiquetaImagen` (lo que lee el lector de pantalla), `alElegir`, `alQuitar`, `cargando?` (mientras se abre y reduce la imagen).
- Etiqueta «Imagen (opcional)» como la de `CampoTexto`. Con imagen: la `ImagenReto`. Sin imagen: un recuadro `superficie` de proporción 16:9 con borde 2 `bordeControl` y «Sin imagen» en `texto.nota` `textoSuave`. Debajo, la ayuda, el `Boton` secundario «Elegir imagen» (o «Cambiar imagen») y, si hay imagen, el `Boton` texto «Quitar imagen».

### `MensajeError`
- Props: `texto`.
- Error de un formulario que no es de un campo (al entrar, al guardar o al borrar): caja `errorFondo` con borde 2 `error`, relleno `m` y el texto «✕ …» en `texto.nota` color `error`. `accessibilityRole="alert"`.

### `Etiqueta`
- Props: `texto`, `variante` (`'neutra' | 'categoria' | 'ahora' | 'nuevo'`).
- `texto.etiqueta`, borde 2, sin radio. `ahora`: fondo `acento`, texto `sobreAcento`. `categoria`: borde y texto `primario`. `nuevo`: borde y texto `acento`.

### `PuntoMapa`
- Props: `numero`, `nombre`, `seleccionado`, `alPresionar`.
- Cuadro de 28 (`medidas.puntoMapa`) con número en Jersey 10, fondo `primario`, texto `sobrePrimario`, borde 2 `sobrePrimario` y sombra dura de 2. Seleccionado (al tocarlo o al llegar desde la agenda): fondo `acento` y texto `sobreAcento`. Zona tocable de 44 (`hitSlop` de 8). Se anuncia «Lugar 10, Coliseo Alexandros».

### `PlanoMapa`
- Props: `seleccionado`, `alPresionar`.
- El plano pixel del campus (`assets/mapa-usfq-pixel-x4.png`: el plano de 288 × 480 a ×4 sin suavizar) a todo el ancho, con un `PuntoMapa` por lugar encima. El plano no se recolorea: es la única imagen a todo color de la app, igual que la `CajaNooby` es el único fondo claro.

### `LeyendaMapa`
- Props: `seleccionado`, `alPresionar`.
- Una fila tocable por lugar, de al menos 44: número en un cuadro `primario` de 28 y nombre en `texto.cuerpo`. Seleccionada: fondo `superficieAlta` y borde 2 `primario`, sin lima (el lima es del punto).

### `Avatar`
- Props: `iniciales`, `foto?`, `tamano` (44 en el encabezado, 56 en `TarjetaAliado`, 96 en el Perfil).
- Cuadrado `profundo` con borde 2 `primario` e iniciales en Jersey 10. Con foto (PRD D5), la foto ocupa el cuadrado.

### `CajaNooby`
- Props: `tamano` (`'splash' | 'estado'`: 168 o 96), `variante` (`'saluda' | 'pose' | 'fuego' | 'respira'`).
- Cuadro `cajaNooby` (lavanda), borde 2 `sobrePrimario` y `sombra.dura` en `profundo`. Dentro, el sprite de Nooby pixel a `noobyPixel` (80 en los estados, 160 en el splash). Es el único fondo claro de la app. Ver §5.
- `respira` alterna los 8 cuadros cada 100 ms, apilados para que no parpadee; con «reducir movimiento» se queda en el primero.

### `EscenaPixel`
- Paisaje pixel nocturno en 3 capas (cielo con estrellas, edificios lejanos y cercanos con ventanas `primario` y alguna `acento`). Las capas se desplazan a distinta velocidad (paralaje) en un bucle horizontal. Delante, `NoobyCamina` camina en su lugar a un quinto del ancho (§5).
- Animada en el splash y en el encabezado del registro. Con «reducir movimiento» activado (`AccessibilityInfo.isReduceMotionEnabled`), queda quieta.
- **De fondo** (prop `fondo`): `Pantalla` la pone abajo, detrás del contenido de todas las pantallas internas, con `escena.fondo` (168) de alto. Ahí se mueve igual que en el splash (quieta con «reducir movimiento»), sin ventanas `acento` (el lima es solo para «ahora») y atenuada a `opacidadEscenaFondo` (0,4), con las estrellas a 0,5. Así `textoSuave` sobre cualquier punto de la escena queda por encima de 4,5:1. Las tarjetas son opacas y la tapan; no recibe toques.

### `EstadoPantalla`
- Props: `tipo` (`'cargando' | 'vacio' | 'error' | 'sinConexion'`), `titulo`, `mensaje`, `alReintentar?`.
- `cargando`: `CajaNooby` de 96 en variante `respira`, cinco bloques que se llenan en orden y «CARGANDO…»; `accessibilityRole="progressbar"`.
- `vacio`: `CajaNooby` de 96 en variante `pose` (o `saluda` con la prop `nooby`, cuando el vacío invita a hacer algo), título y mensaje.
- `error`: fondo `errorFondo`, borde `error`, `CajaNooby` de 96 en variante `fuego`, título «✕ …», mensaje y `Boton` secundario «Reintentar».
- `sinConexion`: fondo `avisoFondo`, borde `aviso`, ícono sin señal, «! ESTÁS SIN CONEXIÓN», mensaje y «Reintentar» (y `accion` debajo, si la hay). Solo cuando la sección no tiene datos guardados: entonces reemplaza **todo** su contenido (PRD S8). Si hay datos guardados, se usa `AvisoConexion`. `accessibilityRole="alert"`.

### `AvisoConexion`
- Props: `guardado` (fecha de los datos que se muestran; el título dice «datos de las 14:05», o «datos del 19/02, 14:05» si son de otro día, en hora de Ecuador), `alReintentar`.
- Franja debajo del encabezado y encima del contenido, que sigue visible y se puede usar. Fondo `avisoFondo`, borde 2 `aviso`, `IconoPixel` «sinred» de 20 en `aviso`, «! SIN CONEXIÓN · DATOS DE LAS 14:05» en `texto.etiqueta` color `aviso`, «Puede haber cambios que todavía no ves.» en `texto.nota` `textoSuave` y `Boton` secundario «Reintentar».
- `accessibilityRole="alert"`: el lector de pantalla la anuncia al aparecer. Desaparece sola cuando vuelve la conexión y los datos se actualizan.

### `IconoPixel`
- Props: `nombre` (`'agenda' | 'retos' | 'mapa' | 'aliados' | 'anuncios' | 'sinred'`), `tamano` (20 o 24).
- Cada ícono es una cuadrícula de 12 × 12 (en el brand board se definen como texto con `#`) dibujada con rectángulos, sin antialias, color heredado del texto.

## 4. Pantallas

Las mismas 8 secciones del PRD §4, con los mismos campos. La columna «Nivel» es la del PRD §6.

| Sección | Dónde está | Nivel | Componentes |
| --- | --- | --- | --- |
| Splash con Nooby | Al abrir la app | 1 | Logo del cliente arriba, `CajaNooby` (168, `respira`), bloques de `EstadoPantalla` cargando y `EscenaPixel` abajo, todo sobre `fondo`. Sin otro texto |
| Registro e inicio de sesión | Después del splash sin sesión; «Entrar» del encabezado en modo invitado | 1 (invitado: 2) | Logo y a su derecha `CajaNooby` (96, `saluda`; `fuego` mientras se ve un error de entrada) · `EscenaPixel` corta · pestañas «Entrar / Crear cuenta» · Crear cuenta: `CampoTexto` nombre, apellido, correo, celular y contraseña (PRD D2) · Entrar: `CampoTexto` correo y contraseña · `Boton` primario «Crear cuenta» o «Entrar» · `Boton` texto «Continuar como invitado» (S1) |
| Agenda | Pestaña «Agenda» | 1 | `EncabezadoPantalla` · `SelectorDia` · lista de `TarjetaActividad` (hora de inicio y fin, título, lugar) ordenada por hora, con la actividad en curso visible sin desplazarse (E1) · `BarraNavegacion`. Al tocar la tarjeta se ve la descripción |
| Retos | Pestaña «Retos» | 1 | `EncabezadoPantalla` · texto de apoyo · lista de `TarjetaReto` (número, nombre, categoría, descripción corta) · detalle del reto con categoría y descripción completa, sin acciones (D6, D7) · `BarraNavegacion` |
| Auspiciantes y mentores | Pestaña «Aliados» | 1 | `EncabezadoPantalla` · sección Auspiciantes y sección Mentores con `TarjetaAliado` · página del auspiciante y perfil del mentor (D8, D9) · `BarraNavegacion` |
| Perfil | Avatar del encabezado | 1 (foto: 2) | `EncabezadoPantalla` con volver · `Avatar` de 96 (iniciales; con foto cuando exista) · nombre y correo (D5) · `Boton` secundario «Cambiar foto» (nivel 2) · `Boton` texto «Cerrar sesión», que también aparece en el error de carga del perfil y sin conexión (si el perfil nunca cargó), para que nadie quede atrapado en su sesión. Solo la propia persona (D4). En modo invitado: `EstadoPantalla` vacío con Nooby `saluda`, «Crea tu cuenta para ver tu perfil…» y `Boton` primario «Crear cuenta» |
| Mapa | Pestaña «Mapa» | 2 | `EncabezadoPantalla` · `PlanoMapa` con 12 `PuntoMapa` (S16) · línea con el lugar seleccionado · `LeyendaMapa` debajo · crédito de OpenStreetMap; si viene de la agenda, el punto llega seleccionado (E2, E3) · `BarraNavegacion`. No lee datos, así que no tiene estados de carga |
| Editar actividad (solo admin) | «+ Nueva actividad» o «Editar» en la Agenda | 1 | `EncabezadoPantalla` «Nueva actividad» o «Editar actividad» con volver y sin avatar · `SelectorDia` · `CampoTexto` hora de inicio y de fin (`hora`), título, lugar y descripción (`parrafo`) · `MensajeError` · `Boton` primario «Guardar actividad» · `Boton` texto «Borrar actividad» al editar, con una alerta del sistema que confirma (PRD S17) |
| Editar reto (solo admin) | «+ Nuevo reto» en Retos o «Editar reto» en el detalle | 1 (imagen: 2) | `EncabezadoPantalla` «Nuevo reto» o «Editar reto 02» con volver · `CampoTexto` número (`numero`), nombre, categoría y descripción (`parrafo`) · `SelectorImagen` (PRD S18) · `MensajeError` · `Boton` primario «Guardar reto» |
| Anuncios | Pestaña «Avisos» | 2 | `EncabezadoPantalla` · `Etiqueta` «DATOS DE PRUEBA» si hay avisos · `Boton` secundario «Enviar aviso de prueba» (PRD S19) · `MensajeError` si el teléfono no deja notificar · lista de `TarjetaAnuncio` (título, texto, hora), el más reciente primero · vacío con `EstadoPantalla` (S2) · `BarraNavegacion` |

**Cuenta admin (PRD S17).** Con la cuenta admin, la Agenda muestra un `Boton` secundario «+ Nueva actividad» sobre el `SelectorDia` y cada `TarjetaActividad` abierta muestra «Editar»; la lista de Retos muestra «+ Nuevo reto» arriba (y en su estado vacío); el detalle del reto termina con el `Boton` secundario «Editar reto» y el `Boton` texto «Borrar reto»; y el Perfil muestra la `Etiqueta` neutra «Cuenta admin» bajo el correo. Nada de esto usa lima. El usuario registrado y el invitado ven las pantallas sin ninguno de estos botones. Si alguien abre un formulario sin ser admin, ve `EstadoPantalla` error «✕ Solo para la cuenta admin».

En todas: fondo `fondo`, margen lateral 16 y área segura arriba y abajo. Las pantallas internas (las que usan `Pantalla`: pestañas, detalle de reto y Perfil) llevan abajo la `EscenaPixel` de fondo, animada y atenuada (§3). Sin internet, cada sección muestra lo último que cargó con `AvisoConexion` arriba; si nunca cargó, se reemplaza por `EstadoPantalla` `sinConexion` (PRD S8).

**Secciones en espera.** Una sección que todavía no tiene contenido o no se construyó (en el prototipo: Aliados) muestra `EncabezadoPantalla`, `EstadoPantalla` `vacio` con Nooby y su texto de la §6, y la `BarraNavegacion`. Nunca una pantalla en blanco.

## 5. Logo y Nooby

- Se usan los archivos de [`docs/diseno/marca/`](docs/diseno/marca/LEEME.md) **sin modificar**: no se recolorean, deforman, rotan ni redibujan, y no se les aplican filtros (tampoco efectos pixel al logo).
- **Logo:** solo sobre `fondo`, `superficie` o `profundo`, nunca sobre fondos claros (desaparece «HACK»). Mide al menos 96 de ancho, con un margen libre igual a la altura del «2». El ícono de la app es el monograma «I2H» del cliente (`icono-i2h.png`).
- **Nooby** es un gato morado con dos antenas verdes. La app usa su **versión pixel** (PRD D12), hecha por el equipo a partir del Nooby del cliente: sprites de 80 × 80 en `assets/nooby-pixel/`. En el splash, el acceso y los estados va dentro de su `CajaNooby`; fuera de ella también decora la app (ver «Nooby de decoración» abajo). Cada pose tiene un uso:

  | Variante | Archivo | Dónde |
  | --- | --- | --- |
  | `respira` | `nooby-respira/cuadro-0…7.png` (8 cuadros, 100 ms) | Splash y `EstadoPantalla` cargando |
  | `saluda` | `nooby-cuerpo.png` | Acceso y vacíos que invitan a hacer algo (perfil del invitado) |
  | `pose` | `nooby-pose-cintura.png` | Vacíos y secciones en espera |
  | `fuego` | `nooby-error.png` | `EstadoPantalla` error y acceso mientras se ve un error |
  | cartel | `nooby-cartel.png` (24 × 16: cabeza y patitas) | `NoobyCartel` y `NoobyAsoma` |
  | camina | `nooby-camina/cuadro-0…7.png` (32 × 32, de perfil, 100 ms) | `NoobyCamina` en la `EscenaPixel` y junto al punto seleccionado del mapa |

- El pixel nunca se suaviza: `scripts/escalar-nooby.ps1` escala cada sprite a ×6 con vecino más cercano (`assets/nooby-pixel/x6/`, los cuadros de `respira` recortados a 80 × 80) y la app lo muestra a múltiplos enteros del sprite (80 o 160). No se recolorea ni se redibuja.
- Los PNG del cliente (`nooby.png`, `nooby-fuego.png`) siguen en `docs/diseno/marca/` como referencia de su diseño.
- La `CajaNooby` mide al menos 96, con 16 libres alrededor. Aparece en el splash, el acceso y los estados cargando, vacío y error.
- **Nooby de decoración** (`src/componentes/NoobyDecoracion.tsx`). Fuera de su caja, Nooby puede adornar cualquier pantalla con tres condiciones: no tapa ningún texto ni número, no recibe toques (`pointerEvents="none"`) y el lector de pantalla no lo anuncia. Lo animado se detiene con «reducir movimiento». Hoy está en estos lugares:
  - `NoobyCartel`: Nooby asomado detrás de un cartel, con las patitas sobre el borde de arriba, sosteniendo el número de cada `TarjetaReto` y la hora de la `TarjetaActividad` en curso. El cartel es una vista `superficieAlta` con borde 2 `primario` y el número es texto real: las patitas se apoyan en el borde (`medidas.noobyCartel.solape`), no sobre las cifras.
  - `NoobyAsoma`: la cabeza de Nooby asomada sobre la barra lima de la pestaña activa. Los íconos de las pestañas siguen siendo los del brand board.
  - `NoobyCamina`: Nooby camina de perfil en la `EscenaPixel` (en su lugar, mientras la ciudad pasa detrás) y se queda parado junto al punto seleccionado del mapa.
  - `NoobyFinal`: Nooby al final de la agenda del día, de la lista de retos y de la leyenda del mapa.

## 6. Voz y textos

- Tuteo, frases cortas, verbo primero: «Revisa otro día arriba».
- Un error dice qué pasó y qué hacer: «✕ El celular debe tener 10 dígitos y empezar con 09. Revísalo y vuelve a intentar». Los mensajes de cada campo están en `CampoTexto`.
- Los vacíos acompañan: «Todavía no hay avisos. Nooby te cuenta cuando haya novedades».
- Sin conexión, con datos guardados: «! Sin conexión · datos de las 14:05» y «Puede haber cambios que todavía no ves». Si los datos son de otro día: «! Sin conexión · datos del 19/02, 14:05».
- Sin conexión, sin datos guardados: «! Estás sin conexión. Conéctate para ver la información al día».
- Cargando: «CARGANDO…».
- Error de carga: título «✕ No cargó la agenda» (o «los retos»), mensaje «Algo falló de nuestro lado. Toca reintentar en un momento.» y «Reintentar».
- Vacíos de cada sección:
  - Agenda del día: «Este día todavía no tiene actividades. Revisa otro día arriba».
  - Retos: «Todavía no hay retos publicados. Nooby te avisa aquí cuando estén listos».
  - Aliados en espera: «Pronto vas a conocer a los auspiciantes y a los mentores del evento».
  - Avisos: «Todavía no hay avisos. Nooby te cuenta cuando haya novedades».
- Aviso de prueba (PRD S19): botón «Enviar aviso de prueba»; el aviso dice «Aviso de prueba» y «Así te llega un aviso de la organización durante el evento.». Si el teléfono no deja notificar: «✕ El teléfono no dejó mostrar la notificación. Activa las notificaciones de Expo Go en Ajustes y vuelve a intentar.».
- Mapa: «Toca un punto o un lugar de la lista para ubicarlo» y, con un lugar seleccionado, «● 10 · Coliseo Alexandros». Al final, «Plano: © colaboradores de OpenStreetMap».
- Datos de prueba: una `Etiqueta` neutra «DATOS DE PRUEBA» bajo el título de Agenda y Retos mientras el cliente no entregue el contenido (PRD S15).
- Modo invitado: «Crea tu cuenta para ver tu perfil. Es gratis y toma un minuto».
- Cuenta admin (PRD S17): botones «+ Nueva actividad», «+ Nuevo reto», «Editar», «Editar reto», «Guardar actividad», «Guardar reto», «Borrar actividad», «Borrar reto», «Elegir imagen», «Cambiar imagen» y «Quitar imagen». La alerta de borrar dice qué se pierde («“Cena” desaparece de la agenda para todos. No se puede deshacer.») y tiene «Cancelar» y «Borrar». Los errores de cada campo siguen la forma de `CampoTexto` («✕ Escribe la hora como 09:00.», «✕ Ya hay un reto 02. Usa otro número.»). Sin permiso: «✕ Esta cuenta no puede editar el contenido. Entra con la cuenta admin.».
- Botones con la acción exacta: «Entrar», «Crear cuenta», «Ver en el mapa», «Reintentar». Nunca «Aceptar», «OK» ni «Enviar».
- El guiño de juego está en lo visual y en palabras como «Continuar», nunca en chistes que retrasen la información.

## 7. Accesibilidad

- Contraste mínimo de 4,5:1 para texto y 3:1 para bordes de controles. La tabla de §2.1 ya lo cumple. Si agregas una combinación nueva, mídela.
- Todo lo tocable mide al menos 44 × 44 (`toque.minimo`) y tiene `accessibilityRole` y una etiqueta que se entiende sin ver la pantalla.
- Los estados se comunican con texto y símbolo, no solo con color: «● AHORA», «✓ Terminó», «✕ …», «! Sin conexión», «! Estás sin conexión», «● NUEVO».
- Sora respeta el tamaño de texto del sistema. Jersey 10 crece como máximo 1,3×.
- La animación de la `EscenaPixel`, de la carga y de Nooby `respira` se detiene con «reducir movimiento», también la escena de fondo de las pantallas internas.
- Nada decorativo baja el contraste del texto: la escena de fondo está atenuada para que `textoSuave` sobre ella siga por encima de 4,5:1.

## 8. Sí y no

| Sí | No |
| --- | --- |
| Lima solo para lo que pasa ahora, y uno por pantalla | Lima como fondo de sección o en varios elementos a la vez |
| «● AHORA» con texto en la actividad en curso | Una actividad resaltada solo con color |
| Jersey 10 en títulos, horas y etiquetas desde 16 | Jersey 10 en párrafos o por debajo de 16 |
| Esquinas rectas y bordes de 2 | Esquinas redondeadas o bordes finos de 1 |
| Sombra dura desplazada 4, 4 en el botón primario | Sombras difusas, `elevation` o degradados en tarjetas |
| Nooby en su caja en el splash, el acceso y los estados, y de decoración donde no tape nada | Nooby encima de un texto o de un número, que reciba toques, o escalado con suavizado |
| El logo del cliente tal cual, sobre fondo oscuro | El logo pixelizado, recoloreado o sobre fondo claro |
| Lo último que cargó, con «! Sin conexión · datos de las 14:05» y «Reintentar» | Mostrar la agenda guardada sin avisar, o dejar la sección sin uso por perder internet |
| Reutilizar `Boton`, tarjetas y `EstadoPantalla` | Un `Pressable` con estilos nuevos en cada pantalla |
| Avisos de la organización en Anuncios | Publicidad, banners o videos (PRD D10) |

## 9. Decisiones pendientes

Cada una con a quién preguntarle (el punto abierto del PRD) y lo que se hace mientras tanto.

| Pendiente | A quién | Mientras tanto |
| --- | --- | --- |
| PNG oficiales de Nooby (PRD A11) | Cliente (equipo de diseño); el docente ya los pidió | Se usan dos capas exportadas sin cambios de `ARTE MADRE.psd`. Cuando lleguen, se reemplazan los archivos de `docs/diseno/marca/` y `assets/marca/` con los mismos nombres |
| Nooby en 8 bit (PRD D12, nivel 2) | Equipo, con visto bueno del cliente | En uso: sprites pixel de 80 × 80 del equipo (§5), con Nooby respirando en el splash y de decoración (cartel, caminando). Falta confirmar el visto bueno del cliente, también para la decoración |
| Arte final de la `EscenaPixel` | Organización (lugar, A2) | Edificios genéricos generados. Si se confirma el Campus Cumbayá, se dibuja su silueta |
| Qué ve el invitado (PRD A12) | Equipo y cliente | Todo el contenido; el Perfil muestra «Crea tu cuenta…» (PRD S1) |
| Fotos de mentores (PRD A10) | Organización | `Avatar` con iniciales; admite foto cuando llegue |
| Plano del mapa (PRD A6) | Organización | Plano pixel del Campus Cumbayá que hizo el equipo desde OpenStreetMap, con 12 lugares (PRD S16). Si la organización entrega su plano o sus puntos, se cambian `assets/mapa-usfq-pixel*.png` y `LUGARES` en `src/logica/mapa.ts` |
| Wifi del campus (PRD A3) | Organización | No aparece en la app. Si se incluye, va como tarjeta en Avisos |
