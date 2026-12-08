# Interact2Hack · App del evento

Proyecto final de Tecnologías Emergentes 2026 · **Avance 3: prototipo funcional en Expo Go**.

App móvil informativa del hackatón Interact2Hack, construida con la cadena spec-driven del curso: el [PRD](docs/prd/interact2hack.md) define qué se construye, [DESIGN.md](DESIGN.md) cómo se ve, las [historias](docs/historias/README.md) y las [specs](docs/specs/README.md) qué se implementa y cómo se comprueba, y [AGENTS.md](AGENTS.md) las reglas para el agente.

> **Datos de prueba.** El cliente todavía no entrega la agenda ni los retos (PRD A10). La app muestra datos de ejemplo de [`datos-prueba/`](datos-prueba/), marcados en pantalla con la etiqueta «DATOS DE PRUEBA» (PRD S15).

## Integrantes

- Nikolai Enríquez

## Qué hace el prototipo

| Parte | Estado |
| --- | --- |
| Splash con Nooby | Logo y Nooby del cliente, carga en bloques y escena pixel con paralaje |
| Registro e inicio de sesión | Contra Firebase Authentication, con los campos de D2 y las reglas S12 a S14; modo invitado (S1) |
| Navegación principal | Cinco pestañas (Agenda, Retos, Mapa, Aliados, Avisos) y el Perfil desde el avatar: con el splash y el acceso, las 8 secciones del PRD |
| Agenda y Retos | Datos de prueba en Firestore, con «● AHORA», detalle del reto y los estados de carga, vacío, error y sin conexión |
| Mapa, Aliados y Avisos | Pantalla de espera con Nooby y su texto |
| Perfil | Nombre, correo e iniciales de la propia cuenta, y cerrar sesión |

## Historias

| Historia | Estado |
| --- | --- |
| H1.1 Splash con Nooby | Hecha |
| H1.2 Crear mi cuenta | Hecha |
| H1.3 Entrar y cerrar sesión | Hecha |
| H1.4 Continuar como invitado | Hecha |
| H2.1 Moverme entre las secciones | Hecha |
| H3.1 Agenda: qué pasa ahora y qué sigue | Hecha |
| H4.1 Lista de retos | Hecha |
| H4.2 Detalle de un reto | Hecha |
| H6.1 Ver mi perfil | Hecha |
| HT.1 Seguir usando la app sin conexión | Hecha |
| H3.2 Ver el lugar en el mapa · HT.3 Mapa | Faltan: esperan el plano (A6) |
| H5.1 Auspiciantes · H5.2 Mentores | Faltan: esperan el contenido (A10) |
| H6.2 Foto de perfil | Falta (nivel 2) |
| HT.2 Avisos | Falta: espera confirmar qué son (A4) |

El detalle, con épicas y criterios, está en [docs/historias/README.md](docs/historias/README.md).

## Cómo instalar y correr la app

Requisitos: Node.js 20 o superior y la app **Expo Go** (SDK 58) en el teléfono, conectado a la misma red wifi que la computadora.

```bash
npm install
cp .env.example .env      # y completa los valores (ver «Firebase»)
npx expo start            # escanea el QR con Expo Go (Android) o con la cámara (iOS)
```

Si la red no deja conectar el teléfono, usa `npx expo start --tunnel`.

### Firebase (una sola vez)

La configuración va en `.env`, que está en `.gitignore`. El repositorio solo tiene [`.env.example`](.env.example) con los nombres de las variables.

1. En [console.firebase.google.com](https://console.firebase.google.com) crea un proyecto y, dentro, una **app web**. Copia los valores de su configuración en las variables `EXPO_PUBLIC_FIREBASE_*` de `.env`.
2. **Authentication → Método de acceso:** activa **Correo electrónico/contraseña** y **Anónimo** (modo invitado).
3. **Firestore Database:** crea la base de datos y, en **Reglas**, pega el contenido de [`firestore.rules`](firestore.rules) y publica.
4. **Cuenta admin global (D3):** en Authentication, agrega un usuario con correo y contraseña. Copia su UID y, en Firestore, crea el documento `admins/<UID>` (puede quedar sin campos). Pon ese correo y esa contraseña en `ADMIN_CORREO` y `ADMIN_CONTRASENA` de `.env`.
5. Carga los datos de prueba: `npm run datos`.

### Para la demostración

- `EXPO_PUBLIC_HORA_DEMO=2027-02-20T11:00:00-05:00` en `.env` hace que la agenda abra en «SÁB 20» con «Mentorías por reto» como actividad **AHORA**. Reinicia `npx expo start` después de cambiar `.env`.
- «DOM 21» no tiene actividades: muestra el estado vacío.
- `npm run datos -- --vaciar retos` deja Retos vacío; `npm run datos` lo vuelve a llenar.
- Con el modo avión, la agenda y los retos que ya cargaron siguen visibles con la franja «! Sin conexión · datos de las …». Si una sección nunca cargó en ese teléfono, muestra «! Estás sin conexión».

## Comandos

| Comando | Para qué |
| --- | --- |
| `npx expo start` | Servidor de desarrollo para Expo Go |
| `npm run revisar` | Sin colores ni fuentes sueltas fuera de `src/tema/`, y tokens iguales a DESIGN.md |
| `npm run tipos` | Revisión de tipos (TypeScript) |
| `npm test` | Tests de la lógica (`src/logica/`) |
| `npm run datos` | Carga los datos de prueba en Firestore con la cuenta admin |

## Contenido

```
README.md
AGENTS.md                Reglas del proyecto para el agente (stack, estructura, convenciones, DESIGN.md)
CLAUDE.md                Importa @AGENTS.md
DESIGN.md                Sistema de diseño para el agente
.env.example             Nombres de las variables de entorno, sin valores
.claude/
  settings.json          Hook: después de cada edición revisa que no haya valores de marca fuera de src/tema/
  skills/historia/       Skill: implementar una historia a partir de su spec
src/
  app/                   Pantallas (expo-router)
  tema/                  Tokens de DESIGN.md: colores, espacio, radio, texto, toque, medidas y textos de la voz
  componentes/           Componentes de DESIGN.md §3
  logica/                Validaciones y reglas de la agenda y los retos, con tests
  servicios/ hooks/      Firebase, sesión, conexión y lectura de datos
assets/                  Logo, Nooby y la fuente Jersey 10 (copias sin modificar de docs/diseno/)
datos-prueba/            Agenda y retos de ejemplo
scripts/                 revisar-tokens.mjs (npm run revisar y hook design-guard) y cargar-datos-prueba.mjs
firestore.rules          Reglas de seguridad de Firestore
docs/
  cliente/respuestas.md  Preguntas del Avance 1 con las respuestas del cliente
  prd/interact2hack.md   El PRD, con la tabla de cambios del Avance 3 (§10)
  historias/             Épicas e historias del MVP
  specs/                 Una spec por historia del prototipo
  diseno/                BRIEF, referencias, marca, fuentes y el brand board
```

## Brand board

[`docs/diseno/brand-board.html`](docs/diseno/brand-board.html) es un solo archivo: el logo, Nooby, las referencias y las fuentes van incrustados. Se abre con doble clic, sin internet y sin el resto del repositorio. Las imágenes de Nooby son capas exportadas sin cambios de `ARTE MADRE.psd` del cliente, hasta que lleguen los PNG oficiales (PRD A11).

## Lo que sigue (hasta el 15 de diciembre)

- Auspiciantes y mentores (H5.1, H5.2) en cuanto llegue el contenido, y la foto de perfil (H6.2).
- Mapa y enlace desde la agenda (HT.3, H3.2) cuando exista el plano.
- Preguntas para el cliente y la organización: los puntos abiertos A1 a A12 del PRD, en especial qué tan confiable es el wifi en las salas del evento (A3, prioridad), fechas y lugar (A1, A2), qué es Anuncios (A4), el plano (A6), los datos personales después del evento (A7) y el formato del contenido (A10).

## Uso de IA

Se usó **Claude Code** (Anthropic) como asistente:

- **Avance 2:** ordenar las respuestas del cliente, redactar el PRD, proponer la identidad visual (plan B del taller, sin Stitch), generar el brand board y DESIGN.md, y calcular el contraste WCAG. El equipo revisó y aprobó cada documento y cada valor.
- **Avance 3:** corregir el PRD y DESIGN.md con el feedback (MVP en tres niveles, huecos con dueño, brand board en un solo archivo, PRD y DESIGN.md alineados), escribir el harness (AGENTS.md, el hook y la skill), las historias y las specs, y luego el código de cada historia a partir de su spec. Cada historia pasó `npm run revisar`, `npm run tipos` y `npm test` antes de su commit; las filas de su tabla criterio → verificación marcadas «Expo Go» se comprueban a mano en el teléfono.
- Lo que el agente propuso y el cliente no dijo quedó como supuesto (S10 a S15) o punto abierto del PRD, no como regla.
