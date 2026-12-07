@AGENTS.md

## Notas para Claude Code

- Para implementar una historia usa la skill `historia` (`.claude/skills/historia/`): parte de la spec y termina con la tabla criterio → verificación.
- El hook de `.claude/settings.json` corre `scripts/revisar-tokens.mjs` después de cada Edit o Write. Si te bloquea, mueve el valor a `src/tema/` en lugar de saltarte el hook.
