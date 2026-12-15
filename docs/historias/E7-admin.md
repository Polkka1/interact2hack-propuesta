# E7 · Contenido del admin global

Que la cuenta admin global mantenga al día la agenda y los retos desde la misma app, sin tocar la consola de Firebase.
**Sale de:** nivel 1 del MVP · D3 (P8), D13 (P9), D6 (P12) · S17, S18.

El usuario registrado y el invitado no cambian: no ven ninguna de estas acciones y Firestore rechaza sus escrituras.

## ★ H7.1 · Editar la agenda

**Como** admin global, **quiero** crear, cambiar y borrar actividades de la agenda desde mi teléfono **para** que el horario siga correcto cuando la organización lo cambie.

- **Decisión:** D3 (solo el admin global cambia el contenido), D13 (la agenda la entrega el cliente) y S17 (se edita desde la app).
- **CA1.** La app reconoce la cuenta admin porque existe `admins/{uid}`. Solo esa cuenta ve, en la Agenda, «+ Nueva actividad» y, al abrir una actividad, «Editar». El Perfil del admin dice «Cuenta admin». El usuario registrado y el invitado ven la Agenda igual que antes.
- **CA2.** El formulario pide el día (uno de los tres días del evento), la hora de inicio y de fin (formato 24 horas, `09:00`), el título, el lugar y una descripción opcional. Al editar, llega con los datos de la actividad.
- **CA3.** Al guardar se revisan los campos, con un mensaje «✕» en cada campo que falla: título o lugar vacío, hora que no tiene el formato `HH:MM`, y hora de fin que no va después de la de inicio.
- **CA4.** Al guardar, la actividad queda en Firestore y la Agenda se actualiza sola al volver, en el día de la actividad.
- **CA5.** «Borrar actividad» pide confirmación y, al confirmar, la actividad desaparece de la Agenda.
- **CA6.** Sin conexión, guardar o borrar muestra «✕ No hay conexión. Conéctate y vuelve a intentar.» y no cambia nada. Si Firestore rechaza la escritura, la app dice que esa cuenta no puede editar el contenido.

## ★ H7.2 · Editar los retos y su imagen

**Como** admin global, **quiero** crear, cambiar y borrar retos y ponerles una imagen **para** publicar los retos reales cuando lleguen y que se vean mejor en el detalle.

- **Decisión:** D3, D6 (los retos se cargan antes del evento), D7 (para los participantes, los retos siguen siendo solo información), S17 y S18 (imagen opcional).
- **CA1.** Solo la cuenta admin ve «+ Nuevo reto» en la lista de Retos y, en el detalle de un reto, «Editar reto» y «Borrar reto». Para el usuario registrado y el invitado, el detalle sigue sin acciones (D7).
- **CA2.** El formulario pide número, nombre, categoría y descripción (S5). Un reto nuevo propone el número que sigue al mayor. Al editar, llega con los datos del reto.
- **CA3.** Al guardar se revisan los campos, con un mensaje «✕» en cada campo que falla: número que no es un entero de 1 a 99 o que ya usa otro reto, y nombre, categoría o descripción vacíos.
- **CA4.** El formulario tiene un espacio opcional para la imagen: «Elegir imagen» abre la galería del teléfono, la imagen se ve antes de guardar y se puede cambiar o quitar. Se reduce a 800 px de ancho en JPEG antes de guardarla (S18).
- **CA5.** Si el reto tiene imagen, el detalle la muestra arriba, a todo el ancho y con borde recto. Sin imagen, el reto se ve como antes. La lista de retos no cambia.
- **CA6.** Al guardar o borrar, la lista y el detalle se actualizan solos. «Borrar reto» pide confirmación y vuelve a la lista.
- **CA7.** Sin conexión o si Firestore rechaza la escritura, pasa lo mismo que en H7.1 CA6.
