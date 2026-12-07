# E2 · Navegación

Llegar a cualquiera de las 8 secciones del PRD desde cualquier pantalla.
**Sale de:** PRD §4 (columna «Dónde está en la app») · S11 · DESIGN.md `BarraNavegacion` y `EncabezadoPantalla`.

## ★ H2.1 · Moverme entre las secciones

**Como** asistente, **quiero** una barra con las secciones del evento y mi perfil a la mano **para** encontrar cualquier información en un toque.

- **Decisión:** PRD §4, S11 (nombres cortos «Aliados» y «Avisos»).
- **CA1.** Después de entrar, la barra inferior muestra cinco pestañas con ícono pixel y nombre: Agenda, Retos, Mapa, Aliados y Avisos. Agenda es la que se abre primero.
- **CA2.** La pestaña activa se ve en lima con una barra lima arriba; las demás en gris (`textoSuave`). Lector de pantalla: cada pestaña se anuncia como pestaña y dice si está seleccionada.
- **CA3.** El encabezado de cada pestaña muestra su título y, a la derecha, el avatar con las iniciales de la persona; al tocarlo se abre el perfil (en modo invitado, «Entrar»).
- **CA4.** Con el splash y el registro, las 8 secciones del PRD §4 se pueden alcanzar.
- **CA5.** Mapa, Aliados y Avisos, que todavía no tienen contenido, muestran a Nooby en su caja con un título y el texto de espera de DESIGN.md §6. Ninguna pantalla queda en blanco.
- **CA6.** Cada pestaña y el avatar miden al menos 44 de alto.
