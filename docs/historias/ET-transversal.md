# ET · Transversal y secciones de nivel 2

Comportamientos que valen para todas las secciones y las secciones que pueden esperar.
**Sale de:** PRD §7 (sin conexión), S8 · nivel 2 del MVP: S2, E3.

## ★ HT.1 · Saber que estoy sin conexión

**Como** participante en un campus con internet irregular, **quiero** saber cuándo me quedé sin conexión **para** no actuar con información vieja.

- **Decisión:** S8 (sin modo sin conexión: no se muestran datos guardados).
- **CA1.** Sin internet, la agenda, los retos y el detalle de un reto se reemplazan por completo con «! Estás sin conexión», el texto «Conéctate para ver la información al día.» y «Reintentar», sobre el fondo de aviso.
- **CA2.** El aviso se anuncia como alerta al lector de pantalla.
- **CA3.** Al volver la conexión, «Reintentar» (o la vuelta automática de la conexión) muestra de nuevo el contenido al día.
- **CA4.** Crear cuenta o entrar sin internet muestra un mensaje de error con «✕» que dice que no hay conexión.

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
