#!/usr/bin/env node
// design-guard.mjs — Hook PostToolUse de Claude Code (único hook del proyecto).
// Después de cada Edit o Write revisa el archivo editado con las reglas de
// scripts/revisar-tokens.mjs (las mismas de `npm run revisar`): colores hex,
// rgb() y hsl() y fontFamily sueltos fuera de src/tema/. A cada hex le sugiere
// el token de DESIGN.md: el mismo valor o el más cercano de la paleta.
// Si encuentra algo sale con código 2: Claude Code le muestra el mensaje al
// agente y el agente lo corrige.

import { readFileSync } from "node:fs";
import { MENSAJE, existe, revisarArchivo, rutaRelativa, seRevisa } from "../../scripts/revisar-tokens.mjs";

function main() {
  let ruta;
  try {
    ruta = JSON.parse(readFileSync(0, "utf8"))?.tool_input?.file_path;
  } catch {
    return 0;
  }
  if (!ruta) return 0;

  const rel = rutaRelativa(ruta);
  if (!seRevisa(rel) || !existe(rel)) return 0;

  const problemas = revisarArchivo(rel);
  if (problemas.length === 0) return 0;

  process.stderr.write(`design-guard: ${MENSAJE}\n${problemas.join("\n")}\n`);
  return 2; // código 2 = el mensaje vuelve al agente
}

try { process.exit(main()); } catch { process.exit(0); } // nunca romper la sesión
