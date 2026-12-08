# ET · Transversal y secciones de nivel 2

Comportamientos que valen para todas las secciones y las secciones que pueden esperar.
**Sale de:** PRD §7 (sin conexión), S8 · nivel 2 del MVP: S2, E3.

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

## HT.3 · Ubicar los lugares en el mapa

**Como** participante, **quiero** un plano del lugar con puntos numerados **para** encontrar cada sala.

- **Decisión:** E3. Nivel 2, pendiente del plano (A6).
- **CA1.** La pestaña Mapa muestra el plano 2D con puntos numerados y una leyenda debajo.
- **CA2.** Cada punto mide al menos 44 para tocarlo.
