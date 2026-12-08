#!/usr/bin/env node
// design-guard.mjs — Hook PostToolUse para Claude Code
// Sensor del harness: después de que el agente edita un archivo de UI,
// revisa que no haya colores escritos a mano (hex / rgb) en vez de tokens
// de DESIGN.md. Si encuentra alguno, sale con código 2: Claude Code le
// muestra el mensaje al agente y el agente lo corrige solo.

import { readFileSync, existsSync } from "node:fs";
import { join, relative, extname } from "node:path";

// ---- Configuración (ajústala a tu repo) ---------------------------------
const UI_EXTENSIONS = [".tsx", ".ts", ".jsx", ".js"];
// Carpetas donde SÍ se permiten valores de color (donde viven los tokens)
// En este repo los tokens viven en src/tema (AGENTS.md).
const ALLOWED_PATHS = ["src/tema", "src/theme", "theme", "constants", "node_modules", "__tests__"];
const DESIGN_FILE = "DESIGN.md";
// --------------------------------------------------------------------------

const HEX = /['"`](#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4}))['"`]/g;
const RGB = /['"`](rgba?\([^)]*\))['"`]/g;

function readStdin() {
  try { return JSON.parse(readFileSync(0, "utf8")); } catch { return null; }
}

function toRgb(hex) {
  let h = hex.replace("#", "");
  if (h.length === 3 || h.length === 4) h = h.slice(0, 3).split("").map((c) => c + c).join("");
  h = h.slice(0, 6);
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}

// Lee la paleta de DESIGN.md: cada hex con la línea donde aparece (su token)
function loadPalette(root) {
  const path = join(root, DESIGN_FILE);
  if (!existsSync(path)) return [];
  const palette = [];
  for (const line of readFileSync(path, "utf8").split("\n")) {
    for (const m of line.matchAll(/#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g)) {
      palette.push({ hex: m[0].toUpperCase(), line: line.replace(/[|*`]/g, " ").replace(/\s+/g, " ").trim().slice(0, 70) });
    }
  }
  return palette;
}

function nearest(hex, palette) {
  const [r, g, b] = toRgb(hex);
  let best = null;
  for (const p of palette) {
    const [r2, g2, b2] = toRgb(p.hex);
    const d = Math.hypot(r - r2, g - g2, b - b2);
    if (!best || d < best.d) best = { ...p, d };
  }
  return best;
}

function main() {
  const input = readStdin();
  const filePath = input?.tool_input?.file_path;
  if (!filePath || !UI_EXTENSIONS.includes(extname(filePath))) return 0;

  const root = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
  const rel = relative(root, filePath).replaceAll("\\", "/");
  if (ALLOWED_PATHS.some((p) => rel.startsWith(p + "/") || rel.includes("/" + p + "/"))) return 0;
  if (!existsSync(filePath)) return 0;

  const palette = loadPalette(root);
  const problems = [];

  readFileSync(filePath, "utf8").split("\n").forEach((text, i) => {
    if (text.trim().startsWith("//")) return;
    for (const m of text.matchAll(HEX)) {
      const color = m[1].toUpperCase();
      const exact = palette.find((p) => p.hex === color);
      const near = exact ? null : nearest(color, palette);
      let hint = "";
      if (exact) hint = `está en DESIGN.md (${exact.line}); usa ese token, no el valor`;
      else if (near) hint = `NO está en la paleta; el más cercano es ${near.hex} (${near.line})`;
      problems.push(`  línea ${i + 1}: ${color} → ${hint || "usa un token del tema"}`);
    }
    for (const m of text.matchAll(RGB)) {
      problems.push(`  línea ${i + 1}: ${m[1]} → usa un token del tema en vez de rgb()`);
    }
  });

  if (problems.length === 0) return 0;

  process.stderr.write(
    `design-guard: ${rel} tiene ${problems.length} color(es) escritos a mano.\n` +
    problems.join("\n") +
    `\nRegla del harness: las pantallas solo usan tokens de ${DESIGN_FILE} (importados desde el tema). ` +
    `Reemplaza estos valores por tokens y vuelve a guardar.\n`
  );
  return 2; // código 2 = el mensaje vuelve al agente
}

try { process.exit(main()); } catch { process.exit(0); } // nunca romper la sesión
