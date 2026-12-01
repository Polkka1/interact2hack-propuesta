# Interact2Hack · App del evento

Proyecto final de Tecnologías Emergentes 2026 · **Avance 2: PRD, brand board y DESIGN.md**.

Este repositorio contiene los documentos que guían la construcción de la app móvil del hackatón Interact2Hack. El **PRD** define qué se construye, y el **sistema de diseño** (brand board y DESIGN.md) define cómo se ve. Todavía no hay código: el proyecto Expo se crea en el Avance 3 a partir de estos documentos.

## Integrantes

- Nikolai Enríquez

## Contenido

```
README.md
DESIGN.md                      Sistema de diseño escrito para el agente (se referencia desde AGENTS.md en el Avance 3)
docs/
  cliente/
    respuestas.md              Preguntas del Avance 1 con las respuestas del cliente (fuente del PRD)
  prd/
    interact2hack.md           El PRD: qué se construye, para quién y con qué reglas
  diseno/
    BRIEF.md                   Personalidad, condiciones de uso y qué se toma de cada referencia
    referencias/               3 referencias visuales (ninguna es una app móvil)
    brand-board.html           Sistema de diseño para personas: se abre en el navegador
    marca/                     Logo, ícono y Nooby del cliente, sin modificar (origen de cada archivo en LEEME.md)
    fuentes/                   Jersey 10 y Sora (SIL Open Font License), para que el board se vea sin internet
```

| Archivo | Para qué sirve |
| --- | --- |
| [docs/cliente/respuestas.md](docs/cliente/respuestas.md) | Las 23 preguntas (P1–P23) con la respuesta literal del cliente. Cada decisión del PRD cita una de ellas |
| [docs/prd/interact2hack.md](docs/prd/interact2hack.md) | Resumen, evento, roles, las 8 secciones, reglas de negocio (D1–D13 del cliente y E1–E4 del equipo), MVP, requisitos no funcionales, métricas, supuestos y puntos abiertos |
| [docs/diseno/BRIEF.md](docs/diseno/BRIEF.md) | De dónde salen las decisiones visuales |
| [docs/diseno/brand-board.html](docs/diseno/brand-board.html) | Marca, color con contraste, tipografía, espacio y forma, componentes, 3 pantallas de ejemplo, referencias y voz |
| [DESIGN.md](DESIGN.md) | El mismo sistema para el agente: principios, tokens, componentes, pantallas, reglas de logo y Nooby, voz, accesibilidad, sí y no, y decisiones pendientes |

## Cómo abrir el brand board

1. Clona o descarga el repositorio completo. El board usa las carpetas `marca/`, `referencias/` y `fuentes/` con rutas relativas.
2. Abre `docs/diseno/brand-board.html` con doble clic, o desde una terminal en la raíz del repositorio:
   - Windows: `start docs/diseno/brand-board.html`
   - macOS: `open docs/diseno/brand-board.html`
   - Linux: `xdg-open docs/diseno/brand-board.html`

No necesita internet ni servidor. Las imágenes de Nooby son provisionales: son capas exportadas sin cambios de `ARTE MADRE.psd` del cliente, hasta que su equipo de diseño entregue los PNG oficiales (punto abierto A11 del PRD).

## Uso de IA

Se usó **Claude Code** (Anthropic) como asistente durante todo el avance:

- Transcribir y ordenar las respuestas del Avance 1 y encontrar huecos y contradicciones con nuestros supuestos iniciales (por ejemplo, Anuncios no es publicidad, no hay roles de staff y la respuesta de P13 es ambigua).
- Redactar el PRD a partir de esas respuestas. El equipo revisó cada decisión: las que no dijo el cliente quedaron como supuestos o puntos abiertos. El modo invitado y la pantalla «Estás sin conexión» son decisiones del equipo.
- **Identidad visual (plan B del taller):** no se usó Stitch. El agente propuso la identidad a partir del BRIEF, de las referencias que eligió el equipo y del brandboard del cliente «Señal Neón».
- Generar el brand board y DESIGN.md.
- Calcular el contraste WCAG de cada combinación de colores y verificar que los tokens coinciden entre el brand board y DESIGN.md.
- Extraer sin modificarlos el logo y el ícono del brandboard del cliente, y las dos imágenes de Nooby de las capas de `ARTE MADRE.psd`.

El equipo revisó y aprobó cada documento y cada valor antes de su commit. Las referencias, la dirección pixel/8 bit, el modo invitado y la decisión de no tener modo sin conexión son del equipo.
