@AGENTS.md

## Notas para Claude Code

- Para implementar una historia usa la skill `historia` (`.claude/skills/historia/`): parte de la spec y termina con la tabla criterio → verificación.
- `.claude/settings.json` tiene dos hooks que corren después de cada Edit o Write:
  - `scripts/revisar-tokens.mjs`: colores (`#…`, `rgb(`, `hsl(`) y familias de fuente sueltas fuera de `src/tema/`.
  - `.claude/hooks/design-guard.mjs`: colores hex o `rgb` escritos a mano en archivos de UI; dice si el valor ya es un token de DESIGN.md o cuál es el más cercano de la paleta.

  Si alguno te bloquea, usa el token o mueve el valor a `src/tema/` en lugar de saltarte el hook.
