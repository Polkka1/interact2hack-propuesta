# E1 · Entrada a la app

Abrir la app, reconocer el evento y entrar con una cuenta propia o como invitado.
**Sale de:** nivel 1 del MVP (splash, registro e inicio de sesión) · PRD §4, D1, D2, D11, S1, S12 a S14.

## ★ H1.1 · Ver el splash con Nooby

**Como** asistente que abre la app, **quiero** ver el logo del evento y a Nooby al arrancar **para** reconocer que es la app oficial de Interact2Hack.

- **Decisión:** D11, D12 (P1, P2, P4).
- **CA1.** Al abrir la app se ve el logo de Interact2Hack, a Nooby pixel respirando dentro de su caja lavanda y la escena pixel, sobre fondo negro, sin otro texto.
- **CA2.** El logo es el archivo del cliente sin modificar (`assets/marca/` es una copia exacta de `docs/diseno/marca/`) y Nooby es la versión pixel del equipo (D12), escalada sin suavizar el pixel.
- **CA3.** El splash dura entre 1,5 y 3 segundos y luego lleva a la agenda si hay sesión (registrada o invitada) o a la pantalla de acceso si no la hay.
- **CA4.** Con «reducir movimiento» activado en el teléfono, la escena, los bloques de carga y Nooby no se animan.

## ★ H1.2 · Crear mi cuenta

**Como** persona que va al hackatón, **quiero** crear una cuenta con mis datos **para** usar la app con mi perfil.

- **Decisión:** D1 (P6), D2 (P7). Reglas de los campos: S12, S13, S14.
- **CA1.** La pestaña «Crear cuenta» pide exactamente nombre, apellido, correo, celular y contraseña. Ningún otro campo.
- **CA2.** Cualquier correo puede registrarse: no se compara contra una lista de inscritos.
- **CA3.** Si un campo no cumple su regla, la cuenta no se crea y el campo muestra su mensaje con «✕» (DESIGN.md, `CampoTexto`): nombre o apellido vacío, correo sin formato, celular que no tiene 10 dígitos o no empieza con 09, contraseña de menos de 8 caracteres.
- **CA4.** Si el correo ya tiene cuenta, se muestra «✕ Ese correo ya tiene una cuenta. Inicia sesión.»
- **CA5.** Con datos válidos, la cuenta se crea, la persona queda con la sesión iniciada y llega a la agenda.
- **CA6.** Se guardan solo nombre, apellido, correo y celular; la contraseña no queda en los datos de la persona.

## ★ H1.3 · Entrar y cerrar sesión

**Como** persona con cuenta, **quiero** entrar con mi correo y mi contraseña, y poder salir, **para** usar la app en mi teléfono sin que otros usen mi cuenta.

- **Decisión:** D2 (P7). Sin inicio de sesión con Google (A5).
- **CA1.** La pestaña «Entrar» pide solo correo y contraseña.
- **CA2.** Con datos correctos, llega a la agenda. Al cerrar y volver a abrir la app sigue con la sesión iniciada.
- **CA3.** Con datos incorrectos, se muestra «✕ El correo o la contraseña no coinciden. Revísalos y vuelve a intentar.» y no entra.
- **CA4.** Mientras se envía, el botón muestra que está cargando y no se puede tocar dos veces.
- **CA5.** «Cerrar sesión» en el perfil lleva a la pantalla de acceso; al volver a abrir la app, pide entrar.

## ★ H1.4 · Continuar como invitado

**Como** persona que solo quiere consultar el evento, **quiero** usar la app sin crear una cuenta **para** ver la agenda y los retos rápido.

- **Decisión:** S1, con la propuesta de A12. Nivel 2 del MVP.
- **CA1.** La pantalla de acceso tiene el botón de texto «Continuar como invitado».
- **CA2.** Al tocarlo, llega a la agenda y puede ver todas las pestañas con su contenido.
- **CA3.** En el encabezado, en lugar del avatar, aparece «Entrar», que lleva a la pantalla de acceso.
- **CA4.** El invitado no ve datos de ninguna persona (D4).
