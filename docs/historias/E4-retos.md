# E4 · Retos

Conocer los retos del hackatón antes y durante el evento.
**Sale de:** nivel 1 del MVP · D6 (P12), D7 (P13, P14) · S5, S15.

## ★ H4.1 · Ver la lista de retos

**Como** participante, **quiero** ver todos los retos con su categoría **para** decidir con mi equipo en cuál trabajar.

- **Decisión:** D6 (los retos se cargan antes y no cambian) y S5 (número, nombre, categoría, descripción).
- **CA1.** La pestaña Retos muestra un texto de apoyo y una tarjeta por reto con su número, la etiqueta de categoría, el nombre y una descripción corta, ordenados por número.
- **CA2.** Las tarjetas no tienen botones de inscripción, entrega ni ninguna otra acción (D7).
- **CA3.** Mientras carga: «CARGANDO…». Sin retos: Nooby y «Todavía no hay retos publicados. Nooby te avisa aquí cuando estén listos.». Si falla: «✕ No cargaron los retos» y «Reintentar».
- **CA4.** Mientras sean datos de ejemplo, se ve la etiqueta «DATOS DE PRUEBA».

## ★ H4.2 · Ver el detalle de un reto

**Como** participante, **quiero** leer la descripción completa de un reto **para** entender qué problema hay que resolver.

- **Decisión:** D7 (solo se informa).
- **CA1.** Al tocar una tarjeta se abre el detalle con número, categoría, nombre y descripción completa.
- **CA2.** El detalle tiene «volver» en el encabezado y ninguna acción sobre el reto.
- **CA3.** Si el reto no existe (por ejemplo, un enlace viejo), se muestra el estado de error con «Reintentar».
