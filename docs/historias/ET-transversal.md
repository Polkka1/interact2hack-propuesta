# ET · Transversal y secciones de nivel 2

Comportamientos que valen para todas las secciones y las secciones que pueden esperar.
**Sale de:** PRD §7 (sin conexión), S8 · nivel 2 del MVP: S2, E3, S19.

## ★ HT.1 · Seguir usando la app sin conexión

**Como** participante en un campus con wifi débil, **quiero** seguir viendo lo último que cargó la app y saber de qué hora es **para** no quedarme sin la agenda y no confundir información vieja con información al día.

- **Decisión:** S8 (PRD 1.2: lo último que cargó, con aviso). Sale del feedback del Avance 2 sobre A3.
- **CA1.** Sin internet, si la agenda, los retos o el detalle de un reto ya cargaron alguna vez en el teléfono, siguen visibles y se pueden usar, con una franja arriba: «! Sin conexión · datos de las 14:05», «Puede haber cambios que todavía no ves.» y «Reintentar». Si los datos son de otro día, la franja dice la fecha: «datos del 19/02, 14:05».
- **CA2.** La agenda y los retos guardados siguen disponibles después de cerrar y volver a abrir la app sin internet.
- **CA3.** Si la sección nunca cargó en ese teléfono, se reemplaza por completo con «! Estás sin conexión», «Conéctate para ver la información al día.» y «Reintentar», sobre el fondo de aviso.
- **CA4.** La franja y la pantalla se anuncian como alerta al lector de pantalla.
- **CA5.** Al volver la conexión, los datos se actualizan solos (o con «Reintentar») y la franja desaparece.
- **CA6.** Crear cuenta o entrar sin internet muestra un mensaje de error con «✕» que dice que no hay conexión.
- **CA7.** Al cerrar sesión, el perfil guardado se borra del teléfono.

## HT.2 · Ver los avisos de la organización

**Como** participante, **quiero** ver los avisos de la organización, el más reciente primero, **para** enterarme de los cambios durante el evento.

- **Decisión:** S2 (pendiente de A4). Nivel 2.
- **CA1.** La pestaña Avisos lista título, texto y hora de cada aviso, el más reciente primero; los no leídos llevan «● NUEVO».
- **CA2.** Ningún aviso es publicidad (D10).

## ★ HT.3 · Ubicar los lugares en el mapa

**Como** participante, **quiero** un plano del lugar con puntos numerados **para** encontrar cada sala.

- **Decisión:** E3, S16. Nivel 2: el plano es del equipo mientras la organización no entregue el suyo (A6).
- **CA1.** La pestaña Mapa muestra el plano 2D del campus con 12 puntos numerados y, debajo, la leyenda con el número y el nombre de cada lugar.
- **CA2.** Cada punto mide al menos 44 para tocarlo y ningún punto tapa a otro.
- **CA3.** Al tocar un punto o una fila de la leyenda, ese punto se marca en lima y debajo del plano se lee «● 10 · Coliseo Alexandros». Tocarlo otra vez lo desmarca.
- **CA4.** El plano y la leyenda se ven sin conexión desde la primera vez, sin pantalla de carga.
- **CA5.** El lector de pantalla anuncia cada punto y cada fila como «Lugar 10, Coliseo Alexandros» y dice si está seleccionado.
- **CA6.** Debajo de la leyenda se lee el crédito «Plano: © colaboradores de OpenStreetMap».

## ★ HT.4 · Probar cómo llega un aviso

**Como** equipo que presenta la app, **quiero** enviar un aviso de prueba desde la pestaña Avisos y verlo como notificación del teléfono **para** mostrar cómo se enteraría un participante de un aviso de la organización.

- **Decisión:** S19 (mientras se confirman A4 y A14). Nivel 2.
- **CA1.** La pestaña Avisos muestra el botón «Enviar aviso de prueba», para cualquier sesión (cuenta, invitado o admin). Sin avisos, debajo se ve el estado vacío con Nooby.
- **CA2.** Al tocarlo, el teléfono muestra una notificación del sistema con el título y el texto del aviso, también con la app abierta. La primera vez, el teléfono pide permiso para mostrar notificaciones.
- **CA3.** El aviso aparece arriba de la lista con su título, su texto, su hora («14:05») y «● NUEVO», con la etiqueta «DATOS DE PRUEBA» bajo el título de la sección. Varios avisos se ordenan del más reciente al más antiguo.
- **CA4.** Al tocar un aviso nuevo se marca como leído: pierde el borde de color y «● NUEVO», y muestra «Leído».
- **CA5.** Si el teléfono no deja mostrar notificaciones, el aviso igual aparece en la lista y un mensaje con «✕» dice cómo activarlas.
- **CA6.** El aviso de prueba no se guarda en Firestore ni llega a otros teléfonos.
