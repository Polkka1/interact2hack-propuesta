# PRD · App Interact2Hack

- **Versión:** 1.0 · 1 de diciembre de 2026
- **Equipo:** Nikolai Enríquez
- **Fuente:** [respuestas del cliente](../cliente/respuestas.md). Cada decisión cita la pregunta de la que sale (P1, P2…).
- **Otras fuentes:**
  - **[BB] Brandboard «Señal Neón»:** documento de marca del cliente para la edición 2027.
  - **[RI] Reportes de impacto:** cifras de las ediciones 2025 y 2026 que cita el brandboard.

  Lo que sale de [BB] o de [RI] no se trató en la sesión. Por eso se marca *por confirmar* y nunca se usa como regla de negocio.

## 1. Resumen

Interact2Hack es un hackatón presencial. La app es solo informativa: reúne en el teléfono lo que alguien necesita saber durante el evento. Muestra qué actividad hay y dónde es, qué retos existen, dónde queda cada lugar, quiénes son los mentores y los auspiciantes, y qué avisó la organización. Cualquier persona puede descargarla y registrarse, o usarla como invitada. Solo un administrador global cambia el contenido. La app no tiene publicidad.

## 2. El evento

El cliente no respondió preguntas sobre el evento en sí. Los datos de esta tabla salen de su material de marca y hay que confirmarlos (ver A1 a A3).

| Dato | Valor | Fuente | Estado |
| --- | --- | --- | --- |
| Modalidad | Presencial; los retos son solo on site | P14 | Confirmado |
| Fechas | 19, 20 y 21 de febrero de 2027 (viernes a domingo) | BB | Por confirmar |
| Duración del hackatón | 32 horas | BB | Por confirmar |
| Lugar | Campus Cumbayá, Universidad San Francisco de Quito | BB | Por confirmar |
| Asistentes | Sin dato para 2027. Como referencia: 247 participantes, 55 equipos y 53 mentores en 2026 | RI | Por confirmar |
| Retos | 5 retos | BB | Por confirmar |
| Conectividad | Sin información | — | Punto abierto A3 |

## 3. Usuarios y roles

| Rol | Qué ve y qué hace en la app | Fuente |
| --- | --- | --- |
| Invitado | Entra sin cuenta y ve parte del contenido. Qué secciones o acciones quedan solo para cuentas registradas está por definir (A12) | S1 (decisión del equipo) |
| Usuario registrado | Cualquier persona: se registra sola, inicia sesión y consulta agenda, retos, mapa, auspiciantes y mentores y anuncios. Ve y edita solo su propio perfil | P6, P8, P22, P23 |
| Admin global | Una sola cuenta. Es la única que actualiza el contenido del evento y la única que puede ver el perfil de otra persona | P8, P23 |

- No hay rol de staff ni de organizador: las personas del staff, si usan la app, la usan como cualquier usuario registrado (P8).
- Mentores y auspiciantes no son roles: aparecen en la app como contenido, cada uno con su ficha (P17).

## 4. Secciones de la app

| Sección | Qué hace | Qué información muestra | Quién actualiza el contenido |
| --- | --- | --- | --- |
| Splash con Nooby | Abre la app con la identidad del evento | Nooby y el logo de Interact2Hack | Fijo (material del cliente, P1, P4) |
| Registro e inicio de sesión | Crea una cuenta, entra a una existente o continúa como invitado (supuesto S1) | Formulario de registro con nombre, apellido, correo, celular y contraseña; inicio de sesión con correo y contraseña | La propia persona (P6, P7) |
| Agenda | Dice qué actividad hay ahora y cuáles siguen | Actividades de cada día con hora de inicio y fin, título, lugar y descripción | Admin global, con la agenda que entrega el cliente (P8, P9) |
| Retos | Presenta los retos del evento | Para cada reto: nombre, categoría y descripción (campos propuestos por el equipo, S5) | Admin global, antes del evento (P8, P12) |
| Mapa | Ayuda a ubicar los lugares del evento | Plano 2D del lugar con puntos numerados y una leyenda | Admin global (P8); el plano lo provee la organización (A6) |
| Auspiciantes y mentores | Muestra quién apoya el evento y quién mentorea | Lista de auspiciantes con página propia (logo, descripción e información) y lista de mentores con perfil propio | Admin global (P8, P17) |
| Anuncios | Comunica avisos durante el evento | Lista de avisos con título, texto y hora de publicación, el más reciente primero (supuesto S2) | Admin global (P8) |
| Perfil | Muestra los datos de la propia cuenta | Nombre, correo y foto de perfil | La propia persona: nombre y correo al registrarse, la foto después (P22, supuesto S3) |

## 5. Reglas de negocio

### 5.1 Decisiones del cliente

| # | Decisión | Fuente |
| --- | --- | --- |
| D1 | Cualquier persona puede crear una cuenta. El registro no se compara contra una lista de inscritos | P6 |
| D2 | El registro pide exactamente estos datos: nombre, apellido, correo, celular y contraseña. Ningún otro | P7 |
| D3 | La app no tiene roles: todas las cuentas registradas ven las mismas secciones. Existe una sola cuenta de admin global y el staff no tiene cuentas especiales | P8 |
| D4 | Solo el admin global puede ver el perfil de otra persona. Ningún usuario registrado puede ver los datos de otro, ni aparece una lista de participantes | P23 |
| D5 | El perfil muestra nombre, correo y foto de perfil | P22 |
| D6 | Los retos se cargan antes del evento y no cambian mientras dura | P12 |
| D7 | Los retos solo se informan. La app no permite inscribirse a un reto, entregar soluciones ni hacer otra acción sobre ellos | P13, P14 |
| D8 | Cada mentor tiene un perfil propio. Cada auspiciante tiene una página propia con su descripción e información | P17 |
| D9 | Las fichas de auspiciantes y mentores solo informan: no ofrecen beneficios, cupones ni descuentos | P18 |
| D10 | La app no muestra publicidad de ningún tipo: ni videos, ni banners, ni anuncios que bloqueen el acceso a una sección | P19, P20, P21 |
| D11 | El splash y la marca usan el logo de Interact2Hack y a Nooby entregados por el cliente | P1, P4 |
| D12 | Nooby puede redibujarse en otros estilos (por ejemplo, 8 bit) siempre que se mantenga su diseño | P2, P3 |
| D13 | El contenido de la agenda (horarios y actividades) lo entrega el cliente | P9 |

### 5.2 Decisiones del equipo (el cliente las dejó a elección del equipo)

| # | Decisión | Fuente |
| --- | --- | --- |
| E1 | La agenda es una lista por día ordenada por hora de inicio. La actividad en curso se marca con la etiqueta «AHORA» | P10 |
| E2 | Cada actividad de la agenda tiene un lugar. Al tocarlo se abre el mapa con ese punto marcado | P11 |
| E3 | El mapa es un plano 2D con puntos numerados y leyenda. No hay mapa 3D ni realidad aumentada | P15, P16 |
| E4 | La marca se aplica con estilo pixel (8 bit), con los colores del logo. Ver [DESIGN.md](../../DESIGN.md) | P3, P5 |

## 6. Alcance del MVP

El cliente no definió prioridades, así que esta tabla es una **propuesta del equipo** (supuesto S4) y hay que confirmarla con el cliente.

| Prioridad | Qué incluye | Fuente |
| --- | --- | --- |
| Imprescindible para el evento | Splash (D11), registro e inicio de sesión (D1, D2), agenda (D13, E1), retos (D6, D7), mapa (E2, E3) | S4 |
| Puede esperar al final del proyecto | Auspiciantes y mentores (D8, D9), anuncios (S2), perfil con foto (D5), Nooby en 8 bit (D12) | S4 |
| Fuera de alcance | Publicidad (D10), roles de staff (D3), inscripción o entrega de retos (D7), beneficios para participantes (D9), lista pública de participantes (D4), mapa 3D y realidad aumentada (E3), actividades virtuales (P14) | P8, P14, P18, P19-21, P23 |

## 7. Requisitos no funcionales

- **Plataformas:** teléfonos Android e iOS (supuesto S6).
- **Idioma:** español (supuesto S7).
- **Accesibilidad:** texto con contraste mínimo de 4,5:1, controles de al menos 44 de alto, y estados comunicados con texto, no solo con color.
- **Sin conexión:** la app no tiene modo sin conexión. Si no hay internet, cualquier sección muestra la pantalla «Estás sin conexión» con un botón para reintentar, en lugar de información que podría estar desactualizada (un aviso o un cambio de agenda que no llegó). Decisión del equipo, S8.
- **Privacidad:** solo se guardan los datos de D2 más la foto de perfil (D5). Nadie, salvo el admin global, ve los datos de otra persona (D4). Qué pasa con los datos después del evento es un punto abierto (A7).
- **Restricción técnica del curso:** la app se construye con React Native, Expo y Firebase.

## 8. Métricas de éxito

El cliente no dio métricas. Estas son **propuestas del equipo** (supuesto S9) y hay que confirmarlas (A9).

| Métrica | Meta propuesta | Fuente |
| --- | --- | --- |
| Cuentas registradas | Al menos el 60 % de los asistentes del evento | S9 |
| Uso durante el evento | Al menos la mitad de las cuentas abre la agenda en cada día del evento | S9 |
| Preguntas a la organización sobre horarios y lugares | Menos que en la edición 2026, según el staff | S9 |

## 9. Supuestos y puntos abiertos

**Supuestos del equipo** (el cliente no los dijo; se confirman antes del Avance 3):

- S1. Decisión del equipo: existe un modo invitado. Se puede usar la app sin registrarse, con acceso limitado. Qué es exclusivo para cuentas registradas se define en A12.
- S2. «Anuncios» son avisos de la organización publicados por el admin global (no es publicidad, D10).
- S3. La foto de perfil la sube cada persona desde su perfil y es opcional.
- S4. Las prioridades del MVP de la sección 6.
- S5. Cada reto muestra nombre, categoría y descripción.
- S6. La app funciona en Android y en iOS.
- S7. La app está solo en español.
- S8. Decisión del equipo: sin modo sin conexión. Sin internet, la app muestra «Estás sin conexión» y no muestra datos guardados, para que nadie actúe con información vieja.
- S9. Las métricas de la sección 8.

**Puntos abiertos:**

| # | Pregunta | A quién | Fuente |
| --- | --- | --- | --- |
| A1 | ¿Las fechas son el 19, 20 y 21 de febrero de 2027 y el hackatón dura 32 horas? | Organización | BB |
| A2 | ¿El evento es en el Campus Cumbayá de la USFQ? ¿En qué edificios o espacios? | Organización | BB |
| A3 | ¿Cuántos asistentes se esperan? ¿Hay wifi para asistentes en el campus y qué tan confiable es? Si existe, ¿se incluyen en la app la red y la forma de conectarse? | Organización | — |
| A4 | ¿Qué es exactamente la sección Anuncios: avisos de la organización, novedades de la agenda u otra cosa? | Cliente | P19-21 |
| A5 | ¿Se puede iniciar sesión con una cuenta de Google además de correo y contraseña? | Cliente | P7 |
| A6 | ¿Quién entrega el plano del lugar y cuáles son los puntos que deben aparecer en el mapa? | Organización | P15 |
| A7 | ¿Qué pasa con los datos personales (incluido el celular) después del evento? | Cliente | P7, P23 |
| A8 | La respuesta «No» de P13: ¿significa que los retos no tienen ninguna funcionalidad, solo información? | Cliente | P13 |
| A9 | ¿Cómo va a medir el cliente que la app funcionó? | Cliente | — |
| A10 | ¿Cuándo y en qué formato llegan la agenda, los retos, los auspiciantes y los mentores? ¿Los mentores tienen foto? | Organización | P9, P17 |
| A11 | ¿Cuándo llegan los PNG oficiales de Nooby? Mientras tanto se usan dos capas exportadas sin cambios de `ARTE MADRE.psd`; el docente ya los pidió al equipo de diseño | Cliente (equipo de diseño) | P1 |
| A12 | En modo invitado, ¿qué secciones o acciones quedan solo para cuentas registradas (por ejemplo, perfil y anuncios)? | Equipo y cliente | S1 |
