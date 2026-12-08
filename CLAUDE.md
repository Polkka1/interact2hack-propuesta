@AGENTS.md

## Notas para Claude Code

- Para implementar una historia usa la skill `historia` (`.claude/skills/historia/`): parte de la spec y termina con la tabla criterio → verificación.
- `.claude/settings.json` tiene un hook, `.claude/hooks/design-guard.mjs`, que corre después de cada Edit o Write. Revisa el archivo editado con las mismas reglas de `npm run revisar` (`scripts/revisar-tokens.mjs`): colores (`#…`, `rgb(`, `hsl(`) y familias de fuente sueltas fuera de `src/tema/`. A cada hex le dice si ya es un token de DESIGN.md o cuál es el más cercano de la paleta.

  Si te bloquea, usa el token o mueve el valor a `src/tema/` (y a DESIGN.md) en lugar de saltarte el hook.
