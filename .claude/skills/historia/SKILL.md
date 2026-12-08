---
name: historia
description: Implementa una historia del prototipo Interact2Hack a partir de su spec (por ejemplo «implementa H3.1»). Úsala cada vez que se pida construir, continuar o revisar el código de una historia Hx.y; no la uses para escribir historias o specs nuevas.
---

# Implementar una historia desde su spec

Sigue estos pasos en orden. No te saltes ninguno.

## 1. Encuentra la spec y su origen

1. Abre `docs/specs/` y busca el archivo que empieza con el código de la historia (`H3.1-…md`).
2. **Si no existe, detente.** Di que la historia no tiene spec y que primero hay que escribirla y hacerle commit (AGENTS.md: el código nunca va antes que su spec).
3. Lee la historia en `docs/historias/` y las decisiones del PRD que cita (`docs/prd/interact2hack.md`).
4. Lee en `DESIGN.md` los componentes y pantallas que la spec nombra, y la §6 de voz.

## 2. Revisa el alcance antes de escribir

- Lista lo que vas a crear o cambiar (rutas en `src/app/`, componentes en `src/componentes/`, lógica en `src/logica/`, tokens o textos en `src/tema/`).
- Si la spec pide algo que el PRD no respalda, o necesitas algo que no está ni en la spec ni en DESIGN.md, **no lo inventes**: proponlo como supuesto (S#) o punto abierto (A#) del PRD y pregunta.
- Reutiliza los componentes que ya existen en `src/componentes/` antes de crear uno nuevo.

## 3. Implementa

- Valores solo desde `src/tema` (`colores`, `espacio`, `radio`, `grosor`, `sombra`, `texto`, `fuentes`, `toque`, `voz`). Si falta un token o un texto, agrégalo en `src/tema/` y en DESIGN.md en el mismo cambio.
- Si el hook design-guard (`.claude/hooks/design-guard.mjs`) te devuelve un error de «valores de marca fuera de src/tema/», corrige el archivo; no lo desactives.
- Lógica pura (validaciones, cálculos de agenda) en `src/logica/` con su archivo `.test.ts`.
- Cada pantalla que lee datos usa `EstadoPantalla` para cargando, vacío, error y sin conexión.

## 4. Verifica

Corre y muestra el resultado de:

```
npm run revisar
npm run tipos
npm test
```

Luego recorre la tabla **criterio → verificación** de la spec. Para cada fila di cómo quedó: ✓ comprobado (con qué), o «manual en Expo Go» con los pasos exactos que debe seguir la persona. No marques como comprobado lo que no corriste.

## 5. Cierra

1. Cambia el estado de la historia a «Hecha» en `docs/historias/README.md`.
2. Propón el mensaje de commit (`feat(Hx.y): …` en español) con los archivos de la historia. Haz el commit solo si la persona lo pide.
