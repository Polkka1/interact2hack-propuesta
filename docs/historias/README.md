# Épicas e historias del MVP

Salen del nivel 1 del MVP ([PRD §6](../prd/interact2hack.md#6-alcance-del-mvp)), más las del nivel 2 que el prototipo necesita para mostrar las 8 secciones. Cada historia cita la decisión del PRD de la que sale y tiene criterios de aceptación que se pueden comprobar en la app.

- **Formato:** «Como… quiero… para…», decisión del PRD y criterios (CA1, CA2…).
- **Prototipo:** las historias marcadas con ★ entran al prototipo del Avance 3 y tienen su spec en [docs/specs/](../specs/).
- **Estado:** se actualiza en el mismo commit que termina la historia.

| Épica | Historia | Nivel MVP | Decisión | Prototipo | Spec | Estado |
| --- | --- | --- | --- | --- | --- | --- |
| [E1 Entrada a la app](E1-entrada.md) | H1.1 Ver el splash con Nooby | 1 | D11 | ★ | [H1.1](../specs/H1.1-splash.md) | Hecha |
| | H1.2 Crear mi cuenta | 1 | D1, D2 | ★ | [H1.2](../specs/H1.2-crear-cuenta.md) | Hecha |
| | H1.3 Entrar y cerrar sesión | 1 | D2 (P7) | ★ | [H1.3](../specs/H1.3-entrar-y-salir.md) | Hecha |
| | H1.4 Continuar como invitado | 2 | S1 | ★ | [H1.4](../specs/H1.4-invitado.md) | Hecha |
| [E2 Navegación](E2-navegacion.md) | H2.1 Moverme entre las secciones | 1 | PRD §4, S11 | ★ | [H2.1](../specs/H2.1-navegacion.md) | Hecha |
| [E3 Agenda](E3-agenda.md) | H3.1 Ver qué pasa ahora y qué sigue | 1 | D13, E1 | ★ | [H3.1](../specs/H3.1-agenda.md) | Hecha |
| | H3.2 Ver el lugar de una actividad en el mapa | 2 | E2 | — | — | Pendiente (el plano ya está; falta que la organización diga qué lugares usa la agenda, A6) |
| [E4 Retos](E4-retos.md) | H4.1 Ver la lista de retos | 1 | D6, S5 | ★ | [H4.1](../specs/H4.1-lista-retos.md) | Hecha |
| | H4.2 Ver el detalle de un reto | 1 | D7 | ★ | [H4.2](../specs/H4.2-detalle-reto.md) | Hecha |
| [E5 Auspiciantes y mentores](E5-aliados.md) | H5.1 Ver la página de un auspiciante | 1 | D8, D9 | — | — | Pendiente (sin contenido, A10) |
| | H5.2 Ver el perfil de un mentor | 1 | D8, D9 | — | — | Pendiente (sin contenido, A10) |
| [E6 Perfil](E6-perfil.md) | H6.1 Ver mi perfil | 1 | D4, D5 | ★ | [H6.1](../specs/H6.1-perfil.md) | Hecha |
| | H6.2 Subir mi foto de perfil | 2 | D5, S3 | — | — | Pendiente |
| [ET Transversal](ET-transversal.md) | HT.1 Seguir usando la app sin conexión | 1 | S8 | ★ | [HT.1](../specs/HT.1-sin-conexion.md) | Hecha |
| | HT.2 Ver los avisos de la organización | 2 | S2 | — | — | Pendiente (A4) |
| | HT.3 Ubicar los lugares en el mapa | 2 | E3, S16 | ★ | [HT.3](../specs/HT.3-mapa.md) | Hecha |
| | HT.4 Probar cómo llega un aviso | 2 | S19 | ★ | [HT.4](../specs/HT.4-aviso-prueba.md) | Código listo (falta la prueba en Expo Go) |
| [E7 Contenido del admin](E7-admin.md) | H7.1 Editar la agenda | 1 | D3, D13, S17 | ★ | [H7.1](../specs/H7.1-editar-agenda.md) | Código listo (falta la prueba en Expo Go) |
| | H7.2 Editar los retos y su imagen | 1 (imagen: 2) | D3, D6, S17, S18 | ★ | [H7.2](../specs/H7.2-editar-retos.md) | Código listo (falta la prueba en Expo Go) |

**Por qué H1.4 entra al prototipo aunque es nivel 2:** vive en la misma pantalla de acceso que H1.2 y H1.3, no agrega secciones y permite recorrer la app sin crear una cuenta.

**Por qué H5.1 y H5.2 no entran aunque son nivel 1:** el cliente todavía no entregó auspiciantes ni mentores (A10). La pestaña «Aliados» aparece con su pantalla de espera (H2.1). Para la entrega final del 15 de diciembre el contenido todavía no llegó, así que siguen pendientes; cuando llegue, la cuenta admin lo podrá editar como la agenda y los retos (S17).

**Por qué entra E7:** D3 dice que el admin global actualiza el contenido, pero hasta ahora solo podía hacerlo con el script `npm run datos`. Con E7 lo hace desde la app (S17), y cada reto admite una imagen opcional (S18).
