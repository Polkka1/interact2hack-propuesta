# E3 · Agenda

Saber qué actividad hay ahora, cuáles siguen y dónde son.
**Sale de:** nivel 1 del MVP · D13 (P9), E1 (P10), E2 (P11) · S10, S15.

## ★ H3.1 · Ver qué pasa ahora y qué sigue

**Como** participante del hackatón, **quiero** ver las actividades de cada día ordenadas por hora, con la de ahora marcada, **para** saber a dónde ir sin preguntarle al staff.

- **Decisión:** D13 (el contenido lo entrega el cliente; mientras tanto, datos de prueba S15) y E1 (lista por día, por hora, «AHORA»).
- **CA1.** La agenda tiene un selector con los tres días del evento: «VIE 19», «SÁB 20» y «DOM 21» (S10). Al abrir se selecciona el día de hoy si es un día del evento; si no, el primero.
- **CA2.** Cada actividad muestra hora de inicio y fin en formato de 24 horas, título y lugar. La lista está ordenada por hora de inicio.
- **CA3.** La actividad en curso tiene la etiqueta «● AHORA» con texto (no solo color), borde y hora en lima, y se ve sin desplazarse. Hay como máximo una actividad en lima.
- **CA4.** Las actividades que ya terminaron se ven en gris con «✓ Terminó».
- **CA5.** Al tocar una actividad se ve su descripción.
- **CA6.** Mientras carga: «CARGANDO…» con bloques. Si el día no tiene actividades: Nooby y «Este día todavía no tiene actividades. Revisa otro día arriba.». Si falla la carga: Nooby en llamas, «✕ No cargó la agenda» y «Reintentar», que vuelve a cargar.
- **CA7.** Mientras sean datos de ejemplo, se ve la etiqueta «DATOS DE PRUEBA».

## H3.2 · Ver el lugar de una actividad en el mapa

**Como** participante, **quiero** tocar el lugar de una actividad y verlo en el mapa **para** llegar sin perderme.

- **Decisión:** E2. Nivel 2: espera el plano (A6).
- **CA1.** El lugar de cada actividad es un enlace «Teatro · ver en el mapa».
- **CA2.** Al tocarlo se abre el mapa con ese punto seleccionado en lima.
