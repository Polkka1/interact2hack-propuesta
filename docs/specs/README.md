# Specs del prototipo

Una spec por historia ★ de [docs/historias/](../historias/README.md), escrita y con commit **antes** de su código. Cada una dice qué pantallas y datos toca, qué componentes de [DESIGN.md](../../DESIGN.md) usa y cómo se comprueba cada criterio.

| Spec | Historia |
| --- | --- |
| [H1.1-splash.md](H1.1-splash.md) | Ver el splash con Nooby |
| [H1.2-crear-cuenta.md](H1.2-crear-cuenta.md) | Crear mi cuenta |
| [H1.3-entrar-y-salir.md](H1.3-entrar-y-salir.md) | Entrar y cerrar sesión |
| [H1.4-invitado.md](H1.4-invitado.md) | Continuar como invitado |
| [H2.1-navegacion.md](H2.1-navegacion.md) | Moverme entre las secciones |
| [H3.1-agenda.md](H3.1-agenda.md) | Ver qué pasa ahora y qué sigue |
| [H4.1-lista-retos.md](H4.1-lista-retos.md) | Ver la lista de retos |
| [H4.2-detalle-reto.md](H4.2-detalle-reto.md) | Ver el detalle de un reto |
| [H6.1-perfil.md](H6.1-perfil.md) | Ver mi perfil |
| [HT.1-sin-conexion.md](HT.1-sin-conexion.md) | Seguir usando la app sin conexión |
| [HT.3-mapa.md](HT.3-mapa.md) | Ubicar los lugares en el mapa |
| [HT.4-aviso-prueba.md](HT.4-aviso-prueba.md) | Probar cómo llega un aviso |
| [H7.1-editar-agenda.md](H7.1-editar-agenda.md) | Editar la agenda (admin) |
| [H7.2-editar-retos.md](H7.2-editar-retos.md) | Editar los retos y su imagen (admin) |

## Modelo de datos (común a todas las specs)

Firestore, con las reglas de [`firestore.rules`](../../firestore.rules). Solo el admin global escribe el contenido (D3), desde la misma app (S17, H7.1 y H7.2) o con `npm run datos`.

| Colección | Campos | Quién lee | Quién escribe |
| --- | --- | --- | --- |
| `actividades/{id}` | `titulo`, `lugar`, `descripcion`, `inicio` y `fin` (texto ISO con zona de Ecuador, `2027-02-19T09:00:00-05:00`), `esPrueba` | Cualquier sesión, también la de invitado | Admin global |
| `retos/{id}` | `numero`, `nombre`, `categoria`, `descripcion`, `esPrueba` e `imagen` opcional (`{ uri, ancho, alto }`, JPEG en base64, S18) | Cualquier sesión | Admin global |
| `usuarios/{uid}` | `nombre`, `apellido`, `correo`, `celular`, `creado` (D2; la contraseña no) | Su dueño y el admin global (D4) | Su dueño |
| `admins/{uid}` | — (existe o no) | Solo su dueño, para que la app sepa si es la cuenta admin | Solo desde la consola de Firebase |

El invitado entra con una sesión anónima de Firebase Authentication: puede leer el contenido, pero no tiene documento en `usuarios`.

## Cómo se verifica

- **revisar:** `npm run revisar` (valores fuera de `src/tema/` y tokens iguales a DESIGN.md).
- **test:** test de `src/logica/` con `npm test`.
- **Expo Go:** pasos manuales en el teléfono, con los datos de prueba cargados (`npm run datos`).
- **Consola:** revisar el dato en la consola de Firebase.
