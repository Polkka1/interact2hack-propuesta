# Respuestas del cliente · Avance 1

- **Proyecto:** app del Interact2Hack
- **Integrante:** Nikolai Enríquez
- **Sesión con el cliente:** 19 de noviembre de 2026
- **Origen:** documento del Avance 1 (preguntas del equipo y respuestas del cliente que se registraron durante la sesión)

Esta es la fuente del PRD ([docs/prd/interact2hack.md](../prd/interact2hack.md)). Cada decisión del PRD cita la pregunta de la que sale con el formato **P#**. Las respuestas del cliente se copian literalmente.

## 1. Lo que entendíamos antes de la sesión

Interact2Hack es un hackatón y el cliente quiere una app móvil que acompañe a los asistentes durante el evento. Entendíamos que la usarían principalmente los participantes y el staff de la organización. Los participantes se registrarían con correo o Gmail y, desde la app, consultarían la agenda, los retos, el mapa del lugar y la información de auspiciantes y mentores, además de tener un perfil propio. El staff se encargaría del contenido del evento. Nooby, la mascota, le da identidad a la app desde el splash. Lo que todavía no sabíamos era qué puede hacer cada tipo de usuario en cada sección y de dónde salen los datos.

### Supuestos con los que llegamos a la sesión

- La app la usan dos tipos de usuario: participantes y staff de la organización.
- El cliente nos entregará el material de marca (Nooby y logo) y el contenido del evento (agenda, retos, auspiciantes y mentores).
- La sección «Anuncios» se refiere a publicidad dentro de la app (por ejemplo, de los auspiciantes) y no a avisos de la organización.
- El evento es presencial (on site), aunque podría tener actividades virtuales.

## 2. Preguntas y respuestas

| # | Sección o área | Pregunta | Por qué la hacemos | Prioridad | Respuesta del cliente |
| --- | --- | --- | --- | --- | --- |
| P1 | Splash con Nooby | ¿Nos darán assets de Nooby prehechos? | Define si diseñamos a Nooby desde cero o trabajamos con material del cliente | Alta | Sí, nos darán el material. |
| P2 | Splash con Nooby | ¿Podemos crear nuestros propios assets de Nooby? | Define cuánto trabajo de ilustración/animación entra en el alcance | Media | Sí, mientras se mantenga el diseño de Nooby. |
| P3 | Identidad visual | ¿Podemos cambiar el estilo visual de Nooby? | Define cuánta libertad tenemos frente a la marca existente | Media | Sí. Debe mantenerse el diseño, pero puede reinterpretarse con otros estilos (8 bit, temático, etc.). |
| P4 | Identidad visual | ¿Nos darán el logo de Interact2Hack? | Lo necesitamos para el brand board del Avance 2 | Alta | Sí. |
| P5 | Identidad visual | ¿Cómo quieren que se vea la marca de Interact2Hack dentro de la app? | Define la base del sistema de diseño (DESIGN.md) | Media | A elección del equipo. |
| P6 | Registro e inicio de sesión | ¿El registro es para todo público o se necesita una verificación previa de inscripción por parte de la organización? | Define si la app es abierta o solo para inscritos, y si necesitamos una lista de inscritos | Alta | Es abierta para todo público; cualquiera puede registrarse. |
| P7 | Registro e inicio de sesión | ¿Qué datos se deben tomar para el registro de un participante? | Define el formulario de registro y qué datos personales se guardan | Media | Nombre y apellido, correo, celular y contraseña. |
| P8 | Usuarios y roles | ¿El staff tendrá un login prehecho o tendrá que registrarse también? | Define cómo se crean las cuentas con permisos especiales | Alta | No. El staff no tendrá login ni habrá ningún tipo de rol dentro de la app; solo habrá un admin global. |
| P9 | Agenda | ¿Cuál es el formato de la agenda? ¿Nos entregarán el horario y las descripciones de las actividades? | Define de dónde salen los datos y cómo se cargan en la app | Media | Se otorgará la agenda. |
| P10 | Agenda | ¿Qué datos tiene cada actividad del cronograma? | Define qué muestra cada actividad en pantalla | Media | A elección del equipo: puede ser una agenda audiovisual o en lista, según los recursos. |
| P11 | Agenda | ¿El cronograma funcionará en conjunto con el mapa? | Define si las actividades se enlazan con ubicaciones del mapa | Baja | A elección del equipo. |
| P12 | Retos | ¿Los retos serán dinámicos? | Define si los retos son contenido fijo o cambian durante el evento | Media | No, se mantienen definidos con antelación. |
| P13 | Usuarios y roles | ¿Los retos tendrán funcionalidades para todos los usuarios o solo para el staff? | Define qué puede hacer cada rol en la sección de retos | Alta | No. |
| P14 | Retos | ¿Los retos son solo on site o también habrá actividades virtuales mediante la app? | Define si la app solo informa o si también es donde se realizan los retos | Alta | Solo on site; la app es solo informativa. |
| P15 | Mapa interactivo | ¿El mapa será en 3D o en 2D? | Define el tipo de mapa y el esfuerzo de producción | Media | A elección del equipo. |
| P16 | Mapa interactivo | ¿Se usará realidad aumentada? | Cambia por completo la complejidad del mapa | Baja | A elección del equipo. |
| P17 | Auspiciantes y mentores | ¿Se requerirán descripciones de los auspiciantes y mentores? | Define qué información tiene cada ficha | Media | Sí. Cada mentor debe tener su perfil y cada auspiciante una página propia con su descripción e información. |
| P18 | Auspiciantes y mentores | ¿Se añadirán beneficios para los participantes? | Define si la sección es solo informativa o incluye beneficios | Baja | Solo información. |
| P19 | Anuncios | ¿Se usarán anuncios en video? | Define el tipo de contenido que debe soportar la sección | Baja | No, la app no debe incluir ads. |
| P20 | Anuncios | ¿Se necesitará ver anuncios para ingresar a partes de la app? | Cambia el flujo de navegación de toda la app | Media | No, la app no debe incluir ads. |
| P21 | Anuncios | ¿Los anuncios interrumpen la funcionalidad o se colocan en los bordes de la app? | Define dónde y cómo aparecen los anuncios en el diseño | Media | No, la app no debe incluir ads. |
| P22 | Perfil | ¿Qué datos se requerirán para el perfil? | Define qué muestra el perfil | Media | Nombre, correo y foto de perfil. |
| P23 | Datos y privacidad | ¿Quiénes pueden acceder al perfil de un miembro? | Define la privacidad de los datos y qué ve cada rol | Alta | Solo el admin. |

## 3. Orden en que se hicieron las preguntas prioritarias

| Orden | # | Por qué era de las más importantes |
| --- | --- | --- |
| 1 | P6 | Define quién puede entrar a la app; de eso dependen el registro y el resto de secciones. |
| 2 | P8 | Define los roles y quién administra el contenido. |
| 3 | P14 | Es la pregunta que más cambia el alcance: informar los retos o realizarlos dentro de la app. |
| 4 | P1 | Sin los assets de Nooby no se pueden armar el splash ni el brand board. |
| 5 | P4 | El logo es la base del brand board y del sistema de diseño. |

## 4. Qué cambió después de la sesión

Notas del equipo, no son respuestas del cliente.

- **Anuncios no es publicidad.** Suponíamos que «Anuncios» era publicidad de los auspiciantes. Las respuestas P19, P20 y P21 la descartan: la app no incluye ads. La sección Anuncios se mantiene en la app, pero su contenido queda como supuesto en el PRD (avisos de la organización) y hay que confirmarlo.
- **No hay staff con rol.** Suponíamos dos tipos de usuario (participante y staff). Según P8, solo existen el usuario registrado y un admin global.
- **Gmail sin confirmar.** Suponíamos registro con correo o Gmail. P7 pide correo y contraseña; el inicio de sesión con Gmail no se confirmó.
- **Solo presencial.** Suponíamos que podía haber actividades virtuales. P14 confirma que los retos son solo presenciales y que la app es solo informativa.
- **Respuesta ambigua en P13.** La pregunta ofrecía dos opciones («para todos los usuarios o solo para el staff») y la respuesta fue «No». Junto con P14, la interpretamos como «los retos no tienen funcionalidades: solo se informan», pero hay que confirmarlo.
- **Lo que no se preguntó.** No hubo preguntas sobre fechas, duración, lugar, número de asistentes, conectividad, idioma, prioridades del MVP ni métricas de éxito. El PRD los trata como supuestos o puntos abiertos.
