# PRD · App Interact2Hack

- **Versión:** 1.5 · 15 de diciembre de 2026 (los cambios frente a la 1.0 están en la [§10](#10-tabla-de-cambios))
- **Equipo:** Nikolai Enríquez
- **Fuente:** [respuestas del cliente](../cliente/respuestas.md). Cada decisión cita la pregunta de la que sale (P1, P2…).
- **Otras fuentes:**
  - **[BB] Brandboard «Señal Neón»:** documento de marca del cliente para la edición 2027.
  - **[RI] Reportes de impacto:** cifras de las ediciones 2025 y 2026 que cita el brandboard.

  Lo que sale de [BB] o de [RI] no se trató en la sesión. Por eso nunca es regla de negocio: entra como supuesto (S#), con la propuesta que usa la app mientras tanto y el punto abierto (A#) que dice a quién preguntarle.

## 1. Resumen

Interact2Hack es un hackatón presencial. La app es solo informativa: reúne en el teléfono lo que alguien necesita saber durante el evento. Muestra qué actividad hay y dónde es, qué retos existen, dónde queda cada lugar, quiénes son los mentores y los auspiciantes, y qué avisó la organización. Cualquier persona puede descargarla y registrarse, o usarla como invitada. Solo un administrador global cambia el contenido. La app no tiene publicidad.

## 2. El evento

El cliente no respondió preguntas sobre el evento en sí. Los datos de esta tabla salen de su material de marca. La app usa la propuesta de la columna «Mientras tanto» hasta que la organización responda el punto abierto.

| Dato | Valor | Fuente | Mientras tanto | Punto abierto |
| --- | --- | --- | --- | --- |
| Modalidad | Presencial; los retos son solo on site | P14 | Confirmado | — |
| Fechas | 19, 20 y 21 de febrero de 2027 (viernes a domingo) | BB | Supuesto S10: la agenda muestra «VIE 19», «SÁB 20» y «DOM 21» | A1 · Organización |
| Duración del hackatón | 32 horas | BB | Supuesto S10: los datos de prueba de la agenda cubren ese rango | A1 · Organización |
| Lugar | Campus Cumbayá, Universidad San Francisco de Quito | BB | Supuesto S10: los lugares de la agenda usan nombres genéricos («Teatro», «Salas por reto») | A2 · Organización |
| Asistentes | Sin dato para 2027. Como referencia: 247 participantes, 55 equipos y 53 mentores en 2026 | RI | Se diseña para unas 250 personas usando la app al mismo tiempo | A3 · Organización |
| Retos | 5 retos | BB | Supuesto S10: los datos de prueba tienen 5 retos | A10 · Organización |
| Conectividad | Sin información | — | Se asume un wifi débil: sin internet, la app sigue mostrando lo último que cargó, con un aviso que dice de qué hora son esos datos (S8) | A3 · Organización |

## 3. Usuarios y roles

| Rol | Qué ve y qué hace en la app | Fuente |
| --- | --- | --- |
| Invitado | Entra sin cuenta y ve todas las secciones de contenido (agenda, retos, mapa, auspiciantes y mentores, anuncios). En lugar del perfil ve una invitación a crear su cuenta | S1 (decisión del equipo), propuesta de A12 |
| Usuario registrado | Cualquier persona: se registra sola, inicia sesión y consulta agenda, retos, mapa, auspiciantes y mentores y anuncios. Ve y edita solo su propio perfil | P6, P8, P22, P23 |
| Admin global | Una sola cuenta. Es la única que actualiza el contenido del evento y la única que puede ver el perfil de otra persona. Entra como cualquier usuario y, en la misma app, crea, edita y borra las actividades de la agenda y los retos (S17) | P8, P23 |

- No hay rol de staff ni de organizador: las personas del staff, si usan la app, la usan como cualquier usuario registrado (P8).
- Mentores y auspiciantes no son roles: aparecen en la app como contenido, cada uno con su ficha (P17).

## 4. Secciones de la app

Las 8 secciones se pueden alcanzar desde la app: dos son la entrada y seis están en la navegación principal (cinco pestañas y el perfil en el encabezado).

| Sección | Dónde está en la app | Qué hace | Qué información muestra | Quién actualiza el contenido |
| --- | --- | --- | --- | --- |
| Splash con Nooby | Al abrir la app | Abre la app con la identidad del evento | Nooby y el logo de Interact2Hack | Fijo (material del cliente, P1, P4) |
| Registro e inicio de sesión | Después del splash si no hay sesión; desde «Entrar» en el encabezado si se usa como invitado | Crea una cuenta, entra a una existente o continúa como invitado (S1) | Registro: nombre, apellido, correo, celular y contraseña (D2), con las reglas S12 a S14. Inicio de sesión: correo y contraseña | La propia persona (P6, P7) |
| Agenda | Pestaña «Agenda», la primera que se ve al entrar | Dice qué actividad hay ahora y cuáles siguen | Actividades de cada día con hora de inicio y fin, título, lugar y descripción | Admin global desde la app (S17), con la agenda que entrega el cliente (P8, P9) |
| Retos | Pestaña «Retos» | Presenta los retos del evento | Para cada reto: número, nombre, categoría, descripción (S5) y una imagen opcional (S18). Al tocarlo, su detalle | Admin global desde la app (S17), antes del evento (P8, P12) |
| Mapa | Pestaña «Mapa» | Ayuda a ubicar los lugares del evento | Plano 2D del lugar con puntos numerados y una leyenda | Fijo en la app mientras la organización no entregue el plano (S16, A6) |
| Auspiciantes y mentores | Pestaña «Aliados» (S11) | Muestra quién apoya el evento y quién mentorea | Lista de auspiciantes con página propia (logo, descripción e información) y lista de mentores con perfil propio | Admin global (P8, P17) |
| Anuncios | Pestaña «Avisos» (S11) | Comunica avisos durante el evento | Lista de avisos con título, texto y hora de publicación, el más reciente primero (S2) | Admin global (P8) |
| Perfil | Avatar con las iniciales, a la derecha del encabezado | Muestra los datos de la propia cuenta y permite cerrar sesión | Nombre, correo y foto de perfil (sin foto se ven las iniciales) | La propia persona: nombre y correo al registrarse, la foto después (P22, S3) |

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

Tres niveles. El primero es lo que el cliente pidió de forma explícita en la sesión; el segundo, lo que el cliente dejó a elección del equipo o lo que propuso el equipo; el tercero, lo que el cliente descartó. El orden dentro de los niveles es una propuesta del equipo (S4) que se confirma con el cliente (A9).

| Nivel | Qué incluye | Fuente |
| --- | --- | --- |
| **1. Lo que pidió el cliente** | Splash con Nooby y el logo (D11) · Registro e inicio de sesión con los datos de D2 (D1, D2) · Agenda con el contenido que entrega el cliente, en la forma de E1 (D13) · Retos solo informativos (D6, D7) · Auspiciantes con página propia y mentores con perfil propio (D8, D9) · Perfil propio con nombre y correo, visible solo para su dueño (D4, D5) · El admin global actualiza la agenda y los retos desde la app (D3, D13, S17) | P1, P4, P6, P7, P9, P12–P14, P17, P22, P23 |
| **2. Puede esperar** | Mapa 2D enlazado desde la agenda (E2, E3: forma a elección del equipo; plano del equipo mientras llega el de la organización, S16 y A6) · Anuncios como avisos de la organización (S2: falta confirmar qué son, A4) · Subir la foto de perfil (D5, S3: mientras tanto el perfil muestra las iniciales) · Modo invitado (S1) · Nooby en 8 bit (D12) · Datos del wifi del campus (A3) · Imagen opcional en cada reto (S18) · Aviso de prueba con notificación en el teléfono (S19) | P2, P3, P11, P15, P16, P22 |
| **3. Queda fuera** | Publicidad (D10) · Roles de staff (D3) · Inscripción o entrega de retos (D7) · Beneficios para participantes (D9) · Lista pública de participantes (D4) · Mapa 3D y realidad aumentada (E3) · Actividades virtuales (P14) | P8, P13, P14, P18, P19–P21, P23 |

**Prototipo del Avance 3.** De las seis partes del nivel 1, el prototipo construye completas el splash, el registro y el inicio de sesión, la agenda y los retos (con datos de prueba, S15), y el perfil sin foto. El mapa muestra el plano del Campus Cumbayá con 12 lugares (S16). Auspiciantes y mentores y anuncios ya aparecen en la navegación con una pantalla de espera que muestra a Nooby. El modo invitado (nivel 2) entra porque vive en la misma pantalla de acceso y no agrega secciones.

**Entrega final (15 de diciembre).** Se suma que el admin global edite la agenda y los retos desde la app, con una imagen opcional por reto (S17, S18). Auspiciantes y mentores siguen en espera del contenido (A10). Anuncios espera que se confirme qué son (A4); mientras tanto muestra un aviso de prueba que llega como notificación al teléfono (S19).

## 7. Requisitos no funcionales

- **Plataformas:** teléfonos Android e iOS (supuesto S6).
- **Idioma:** español (supuesto S7).
- **Accesibilidad:** texto con contraste mínimo de 4,5:1, controles de al menos 44 de alto, y estados comunicados con texto, no solo con color.
- **Sin conexión:** el wifi del campus puede ser débil (A3), así que la app no se queda sin uso cuando se cae internet. Cada sección guarda lo último que cargó: la agenda y los retos quedan en el teléfono aunque se cierre la app; el perfil, solo mientras la app sigue abierta. Sin internet, la sección muestra esos datos con un aviso arriba, «! Sin conexión · datos de las 14:05», y un botón para reintentar, para que nadie confunda información vieja con información al día (un aviso o un cambio de agenda que no llegó). Solo si la sección nunca cargó en ese teléfono, muestra la pantalla «Estás sin conexión». Al volver la conexión, se actualiza sola. Decisión del equipo, S8.
- **Privacidad:** solo se guardan los datos de D2 más la foto de perfil (D5). La contraseña no se guarda junto a los demás datos. Nadie, salvo el admin global, ve los datos de otra persona (D4). Qué pasa con los datos después del evento es un punto abierto (A7).
- **Restricción técnica del curso:** la app se construye con React Native, Expo y Firebase.

## 8. Métricas de éxito

El cliente no dio métricas. Estas son **propuestas del equipo** (supuesto S9) y se confirman con el cliente (A9).

| Métrica | Meta propuesta | Fuente |
| --- | --- | --- |
| Cuentas registradas | Al menos el 60 % de los asistentes del evento | S9 |
| Uso durante el evento | Al menos la mitad de las cuentas abre la agenda en cada día del evento | S9 |
| Preguntas a la organización sobre horarios y lugares | Menos que en la edición 2026, según el staff | S9 |

## 9. Supuestos y puntos abiertos

**Supuestos del equipo.** El cliente no los dijo. La app funciona con ellos hasta que el punto abierto indicado tenga respuesta.

| # | Supuesto | Se confirma en |
| --- | --- | --- |
| S1 | Decisión del equipo: existe un modo invitado. Se puede usar la app sin registrarse; el invitado ve todo el contenido y el perfil le pide crear una cuenta | A12 |
| S2 | «Anuncios» son avisos de la organización publicados por el admin global (no es publicidad, D10) | A4 |
| S3 | La foto de perfil la sube cada persona desde su perfil y es opcional | A7 |
| S4 | El orden de prioridades del MVP de la sección 6 | A9 |
| S5 | Cada reto muestra número, nombre, categoría y descripción | A10 |
| S6 | La app funciona en Android y en iOS | A9 |
| S7 | La app está solo en español | A9 |
| S8 | Decisión del equipo: sin internet, cada sección muestra lo último que cargó con un aviso que dice de qué hora son esos datos. La pantalla «Estás sin conexión» queda solo para una sección que nunca cargó. Así la app sirve con un wifi débil y nadie confunde datos viejos con datos al día | A3 |
| S9 | Las métricas de la sección 8 | A9 |
| S10 | Los datos del evento que vienen del brandboard (fechas, 32 horas, Campus Cumbayá, 5 retos) son los de 2027 | A1, A2, A10 |
| S11 | En la barra de navegación, «Auspiciantes y mentores» se llama «Aliados» y «Anuncios» se llama «Avisos», para que el nombre quepa en una pestaña del teléfono | A4 |
| S12 | El celular tiene 10 dígitos y empieza con 09 (formato de Ecuador) | A7 |
| S13 | La contraseña tiene al menos 8 caracteres | A5 |
| S14 | Un correo solo puede tener una cuenta. Nombre y apellido son obligatorios y el correo debe tener formato válido | A5 |
| S15 | Mientras el cliente no entregue la agenda y los retos, la app usa datos de ejemplo, marcados como datos de prueba. Para la demostración se puede fijar una hora que simula estar durante el evento, para que se vea la actividad «AHORA» | A10 |
| S16 | Decisión del equipo: el mapa es un plano pixel del Campus Cumbayá de la USFQ, dibujado a partir de OpenStreetMap (con su crédito en pantalla), con 12 lugares numerados elegidos por el equipo. El plano y los lugares van dentro de la app, no en Firestore, porque las posiciones dependen del dibujo | A2, A6 |
| S17 | Decisión del equipo: el admin global edita el contenido desde la misma app, sin un panel aparte. La app lo reconoce porque existe `admins/{uid}` con su uid (se crea solo en la consola de Firebase). Con esa cuenta, la Agenda y los Retos muestran botones para crear, editar y borrar; el usuario registrado y el invitado no los ven, y las reglas de Firestore rechazan sus escrituras. Los avisos, auspiciantes y mentores se editarán igual cuando se construyan | A13 |
| S18 | Decisión del equipo: cada reto puede tener una imagen opcional, que el admin elige de la galería de su teléfono y se ve en el detalle del reto. Se reduce a 800 px de ancho en JPEG y se guarda dentro del mismo documento del reto en Firestore, para no depender de Firebase Storage (pide el plan de pago Blaze). Sin imagen, el reto se ve como antes | A10 |
| S19 | Decisión del equipo: para mostrar cómo llegaría un aviso, la pestaña Avisos tiene el botón «Enviar aviso de prueba». Crea en ese teléfono un aviso marcado como de prueba y lo muestra también como notificación del sistema. El aviso no se guarda en Firestore ni llega a otros teléfonos, y se borra al cerrar la app. Cualquier sesión puede usarlo, porque no cambia el contenido del evento. Mandar el aviso a todos los teléfonos (push) no funciona en Expo Go y pide una versión instalable de la app | A4, A14 |

**Puntos abiertos.** Cada uno tiene a quién preguntarle y lo que el equipo hace mientras no hay respuesta.

| # | Pregunta | A quién | Mientras tanto (propuesta del equipo) | Fuente |
| --- | --- | --- | --- | --- |
| A1 | ¿Las fechas son el 19, 20 y 21 de febrero de 2027 y el hackatón dura 32 horas? | Organización | Se usan esas fechas y esa duración (S10) | BB |
| A2 | ¿El evento es en el Campus Cumbayá de la USFQ? ¿En qué edificios o espacios? | Organización | Lugares genéricos en los datos de prueba; se reemplazan con los nombres reales | BB |
| A3 | ¿Cuántos asistentes se esperan? ¿Hay wifi para asistentes y qué tan confiable es en las salas del evento con todos conectados? ¿Hay zonas sin señal de datos móviles? Si existe, ¿se incluyen en la app la red y la forma de conectarse? | Organización | Se diseña para unas 250 personas y un wifi débil: sin internet, la app muestra lo último que cargó, con aviso (S8). El wifi no aparece en la app. **Prioridad:** se pregunta antes de la presentación final del 15 de diciembre | RI |
| A4 | ¿Qué es exactamente la sección Anuncios: avisos de la organización, novedades de la agenda u otra cosa? | Cliente | Avisos de la organización (S2); en el prototipo, pantalla de espera con Nooby | P19–P21 |
| A5 | ¿Se puede iniciar sesión con una cuenta de Google además de correo y contraseña? | Cliente | Solo correo y contraseña (D2), con las reglas S13 y S14 | P7 |
| A6 | ¿Quién entrega el plano del lugar y cuáles son los puntos que deben aparecer en el mapa? | Organización | Plano del equipo con 12 lugares (S16), sin lugares de la agenda enlazados todavía (H3.2). Cuando la organización diga los puntos, se cambia la lista de lugares | P15 |
| A7 | ¿Qué pasa con los datos personales (incluido el celular) después del evento? | Cliente | Proponer borrar las cuentas y sus datos 30 días después del evento y avisarlo en el registro | P7, P23 |
| A8 | La respuesta «No» de P13: ¿significa que los retos no tienen ninguna funcionalidad, solo información? | Cliente | Los retos solo informan (D7): sin botones de acción | P13 |
| A9 | ¿Cómo va a medir el cliente que la app funcionó? ¿Está de acuerdo con el orden del MVP? | Cliente | Las métricas de la sección 8 (S9) y los niveles de la sección 6 (S4) | — |
| A10 | ¿Cuándo y en qué formato llegan la agenda, los retos, los auspiciantes y los mentores? ¿Los mentores tienen foto? | Organización | Datos de prueba (S15). Proponer una hoja de cálculo (actividades: día, inicio, fin, título, lugar, descripción; retos: nombre, categoría, descripción) antes del 31 de enero de 2027. Mentores con iniciales hasta tener foto | P9, P17 |
| A11 | ¿Cuándo llegan los PNG oficiales de Nooby? | Cliente (equipo de diseño) | Se usan dos capas exportadas sin cambios de `ARTE MADRE.psd`; el docente ya los pidió al equipo de diseño | P1 |
| A12 | En modo invitado, ¿qué secciones o acciones quedan solo para cuentas registradas? | Equipo y cliente | El invitado ve todo el contenido; solo el perfil le pide crear una cuenta (S1) | S1 |
| A13 | ¿Quién de la organización maneja la cuenta admin global y quiere editar el contenido desde el teléfono durante el evento? | Organización | La cuenta admin edita la agenda y los retos desde la app (S17). Mientras no se defina la persona, la cuenta la crea el equipo y se entrega a la organización | P8 |
| A14 | ¿La organización quiere que los avisos lleguen como notificación a todos los teléfonos, aunque la app esté cerrada? | Cliente | Solo el aviso de prueba local (S19). Las notificaciones push piden publicar una versión instalable de la app (development build), no Expo Go | S2 |

## 10. Tabla de cambios

| Versión | Qué se cambió | Por qué |
| --- | --- | --- |
| 1.1 | §6: el MVP pasa a tres niveles (lo que pidió el cliente, lo que puede esperar, lo que queda fuera). Auspiciantes y mentores y el perfil suben al nivel 1; el mapa baja al nivel 2 | Feedback del Avance 2: el nivel 1 debe salir de lo que el cliente pidió. P17 y P22 lo piden; el mapa quedó «a elección del equipo» (P15, P16) y falta el plano (A6) |
| 1.1 | §6: párrafo «Prototipo del Avance 3» con lo que se construye | Las secciones del prototipo salen del nivel 1 |
| 1.1 | §2: la columna «Estado: por confirmar» se reemplaza por «Mientras tanto» y «Punto abierto» | Feedback: ningún hueco sin propuesta ni dueño |
| 1.1 | §9: los puntos abiertos tienen la columna «Mientras tanto»; los supuestos pasan a tabla y cada uno dice en qué punto abierto se confirma | Feedback: huecos con dueño |
| 1.1 | §9: supuestos nuevos S10 a S15 (datos del brandboard, nombres de pestaña, celular, contraseña, correo único, datos de prueba y hora de demostración) | DESIGN.md ya usaba esas reglas (por ejemplo, el celular de 10 dígitos en la voz) sin que el PRD las dijera |
| 1.1 | §3 y A12: el invitado ve todo el contenido y el perfil le pide crear cuenta | A12 decía «por definir» sin propuesta |
| 1.1 | §4: columna «Dónde está en la app» y número del reto en Retos | El prototipo debe mostrar las 8 secciones en la navegación; PRD y DESIGN.md deben decir lo mismo |
| 1.1 | §7: la contraseña no se guarda con los demás datos | Aclara la regla de privacidad para el registro |
| 1.2 | §2, §7, S8 y A3: sin internet, la app muestra lo último que cargó con el aviso «! Sin conexión · datos de las 14:05» y «Reintentar». La pantalla «Estás sin conexión» queda solo para una sección que nunca cargó | Feedback del Avance 2: si el wifi del campus es débil, reemplazar todo por «Estás sin conexión» deja la app sin uso |
| 1.2 | A3: pregunta más precisa (confiabilidad en las salas con todos conectados, zonas sin datos móviles) y prioridad antes del 15 de diciembre | Feedback del Avance 2: confirmar A3 con la organización |
| 1.3 | §4, §6, S16 y A6: el mapa muestra un plano pixel del Campus Cumbayá con 12 lugares elegidos por el equipo, fijos en la app | El prototipo necesita el mapa (HT.3) y la organización todavía no entrega el plano |
| 1.4 | §3, §4, §6, S17 y A13: el admin global crea, edita y borra actividades y retos desde la misma app; el usuario y el invitado siguen igual | D3 dice que el admin actualiza el contenido, pero hasta ahora solo podía hacerlo con el script `npm run datos` |
| 1.4 | §4, §6 y S18: imagen opcional en cada reto, guardada dentro del documento del reto | Pedido del equipo para la presentación final; Firebase Storage pide el plan Blaze |
| 1.5 | §6, S19 y A14: la pestaña Avisos muestra un aviso de prueba, con un botón, que llega como notificación al teléfono | Pedido del equipo para la presentación final: mostrar cómo llegaría un aviso mientras se confirma A4 |
