# Brief visual · App Interact2Hack

De este brief salen las decisiones del [brand board](brand-board.html) y de [DESIGN.md](../../DESIGN.md). Las referencias a P# apuntan a las [respuestas del cliente](../cliente/respuestas.md); las D#, E# y S#, al [PRD](../prd/interact2hack.md).

## 1. Personalidad

La app es **la pantalla de inicio de un videojuego retro, encendida en una sala oscura**. Toma la marca del evento (el negro, el morado neón y el lima del logo) y la pasa a pixel: tipografía pixel, bordes rectos y duros, botones que parecen de juego y a Nooby en 8 bit. El estilo pixel está al servicio de la lectura: lo retro está en la forma, no en complicar la información.

**Tres adjetivos:** retro · nocturna · directa.

- **Retro:** pixel, 8 bit, como un juego (P3, E4).
- **Nocturna:** fondo negro y un solo neón, para usarla de madrugada sin encandilar.
- **Directa:** cada pantalla responde una pregunta («¿qué pasa ahora?», «¿dónde es?») sin rodeos y sin publicidad (D10).

## 2. Quién la usa y en qué condiciones

Según las respuestas del cliente:

- **Cualquier persona**, se haya inscrito o no: el registro es abierto (P6, D1). Además existe un modo invitado (S1). No hay roles (P8): todos ven lo mismo y solo un admin cambia el contenido.
- **En un evento presencial** (P14) de varios días y con jornadas que siguen de noche (19–21 de febrero de 2027, 32 horas; por confirmar, A1). La usan de pie, caminando entre salas, con prisa y muchas veces de madrugada y cansados.
- **Solo para informarse** (P14, D7): consultan la agenda, los retos, el mapa, los mentores y los auspiciantes. No entregan nada desde la app.
- **Con conexión incierta** (A3): si no hay internet, la app lo dice con una pantalla clara en vez de mostrar datos viejos (S8).

## 3. Qué debe sentir el asistente al abrirla

Que acaba de **encender un juego**: Nooby lo recibe en el splash sobre una escena pixel nocturna, y en dos segundos sabe qué está pasando ahora y a dónde ir. Tiene que sentirse parte del evento (cercano, divertido), nunca perdido ni con el teléfono lleno de anuncios.

## 4. Cómo conviven el logo, Nooby y la propuesta

- **El logo no se toca** (D11). Es un logotipo 3D, no pixel. Va sobre fondo negro en el splash y en la pantalla de registro. El contraste entre el logo «liso» y la interfaz pixel es intencional: el logo es la firma del evento y la interfaz es el juego.
- **Los colores de la interfaz salen del logo:** el morado de «INTERACT» es el color primario, el lima del «2» marca lo que pasa *ahora* y el blanco de «HACK» es el texto. El negro de la marca es el fondo.
- **Nooby se reinterpreta en 8 bit** (P2, P3, D12), manteniendo su diseño: chibi y tierno, con contorno oscuro y pocos tonos planos, presentado dentro de una «caja» de color como un personaje de juego cuando lo eliges. Aparece en el splash y en los estados vacíos y de error, nunca encima de información. Mientras no estén los PNG oficiales (A11), se usan las dos imágenes del cliente en `ARTE MADRE.psd`: el gato morado con antenas verdes, de cuerpo entero y en llamas. Como Nooby es morado, su caja es el único fondo claro (lavanda) de la app.
- **Escena pixel de fondo:** el splash y el encabezado del inicio usan un paisaje pixel nocturno por capas (cielo, edificios del campus, primer plano) con paralaje suave. Sigue la regla de la marca: profundidad por luz y capas, no por sombras. Con «reducir movimiento» activado, la escena queda quieta.

## 5. Referencias

Las imágenes están en [`referencias/`](referencias/). Ninguna es una app móvil: dos son sitios web y una es una ilustración.

| # | Archivo | Qué es | Qué tomamos de ella |
| --- | --- | --- | --- |
| R1 | [`01-stepperize-hero.webp`](referencias/01-stepperize-hero.webp) | Hero del sitio de la librería Stepperize | La organización y la lectura: un hero simple con una sola acción principal y una secundaria, el título con una frase destacada en morado, y el brillo radial morado sobre negro para dar profundidad sin sombras. |
| R2 | [`02-gato-pixel.png`](referencias/02-gato-pixel.png) | Ilustración pixel art de un gato (no es app) | El estilo de Nooby en 8 bit: chibi y tierno, contorno negro de un pixel, sombreado con 2 o 3 tonos planos y la figura dentro de una caja de color plano, como la vista previa de un personaje en un juego. |
| R3 | [`03-wizardshock.jpg`](referencias/03-wizardshock.jpg) | Landing del juego o colección Wizard Shock | La tipografía pixel en mayúsculas para títulos, el botón con sombra dura desplazada (como un botón de juego) y el fondo ilustrado en pixel por capas, que inspira la escena con paralaje del splash. |

## 6. Cómo se exploró la identidad

Stitch no se usó. Se siguió el **plan B del taller**: el agente (Claude Code) propuso la identidad a partir de este brief, de las referencias y del brandboard del cliente «Señal Neón». El equipo revisó y aprobó cada valor del brand board y de DESIGN.md antes del commit.
