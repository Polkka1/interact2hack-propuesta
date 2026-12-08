#!/usr/bin/env node
// Revisa que los valores de marca vivan solo en src/tema/ (AGENTS.md, regla 1).
//
//   node scripts/revisar-tokens.mjs    (npm run revisar) Revisa todo src/ y compara src/tema/ con DESIGN.md
//
// El hook de Claude Code (.claude/hooks/design-guard.mjs) importa estas mismas funciones y revisa
// solo el archivo editado: las reglas viven en un solo lugar.

import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, relative, resolve, sep, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const EXTENSIONES = new Set(['.ts', '.tsx', '.js', '.jsx']);
const CARPETAS = ['src'];

const HEX = /#[0-9a-fA-F]{3,8}\b/g;
const REGLAS = [
  { patron: HEX, que: 'color hexadecimal' },
  { patron: /\brgba?\s*\(/g, que: 'color rgb()' },
  { patron: /\bhsla?\s*\(/g, que: 'color hsl()' },
  { patron: /fontFamily\s*:\s*['"`]/g, que: 'fontFamily escrita a mano (usa fuentes.pixel o fuentes.texto)' },
];

export function rutaRelativa(ruta) {
  return relative(RAIZ, ruta).split(sep).join('/');
}

export function existe(rel) {
  return existsSync(join(RAIZ, rel));
}

/** Solo archivos de código dentro de src/, fuera de src/tema/ y que no sean tests. */
export function seRevisa(rel) {
  if (!EXTENSIONES.has(extname(rel))) return false;
  if (!CARPETAS.some((c) => rel.startsWith(c + '/'))) return false;
  if (rel.startsWith('src/tema/')) return false;
  if (/\.test\.[jt]sx?$/.test(rel)) return false;
  return true;
}

// --- Paleta de DESIGN.md y sugerencia de token ------------------------------------------------

let paleta;

/** Filas «| `colores.a` / `colores.b` | `#x` / `#y` |» de DESIGN.md → [{ token, hex }]. */
function leerPaleta() {
  if (paleta) return paleta;
  paleta = [];
  const design = leer('DESIGN.md') ?? '';
  for (const fila of design.split(/\r?\n/).filter((l) => l.startsWith('| `colores.'))) {
    const celdas = fila.split('|').map((c) => c.trim());
    const tokens = [...celdas[1].matchAll(/`(colores\.\w+)`/g)].map((m) => m[1]);
    const valores = [...celdas[2].matchAll(/`(#[0-9A-Fa-f]{6})`/g)].map((m) => m[1].toUpperCase());
    tokens.forEach((token, i) => valores[i] && paleta.push({ token, hex: valores[i] }));
  }
  return paleta;
}

/** Forma larga en mayúsculas (3 → 6 y 4 → 8 cifras), o null si no es un color válido. */
function normalizar(hex) {
  let h = hex.slice(1).toUpperCase();
  if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join('');
  return h.length === 6 || h.length === 8 ? '#' + h : null;
}

function aRgb(hex) {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
}

/** Qué token usar en lugar de un hex: el mismo valor o el más cercano de la paleta. */
export function sugerirToken(hex) {
  const color = normalizar(hex);
  const colores = leerPaleta();
  if (!color || colores.length === 0) return null;
  const igual = colores.find((c) => c.hex === color || c.hex + 'FF' === color);
  if (igual) return `es ${igual.token}: usa el token`;
  const [r, g, b] = aRgb(color);
  let cercano = null;
  for (const c of colores) {
    const [r2, g2, b2] = aRgb(c.hex);
    const d = Math.hypot(r - r2, g - g2, b - b2);
    if (!cercano || d < cercano.d) cercano = { ...c, d };
  }
  return `no está en la paleta; el más cercano es ${cercano.token} (${cercano.hex})`;
}

// --- Revisión de un archivo ---------------------------------------------------------------------

/** Una línea por valor suelto: «ruta:línea · qué [→ token] : línea». */
export function revisarArchivo(rel) {
  const problemas = [];
  const lineas = readFileSync(join(RAIZ, rel), 'utf8').split(/\r?\n/);
  lineas.forEach((linea, i) => {
    const sinComentario = linea.replace(/\/\/.*$/, '');
    for (const { patron, que } of REGLAS) {
      for (const m of sinComentario.matchAll(patron)) {
        const pista = patron === HEX ? sugerirToken(m[0]) : null;
        const detalle = pista ? `${que} ${m[0]} → ${pista}` : que;
        problemas.push(`${rel}:${i + 1} · ${detalle}: ${linea.trim()}`);
      }
    }
  });
  return problemas;
}

export const MENSAJE =
  'Valores de marca fuera de src/tema/ (AGENTS.md, regla 1). Importa el token de src/tema en su lugar, ' +
  'y si el valor no existe, agrégalo primero a DESIGN.md y a src/tema/:';

function listar(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((nombre) => {
    const ruta = join(dir, nombre);
    if (nombre === 'node_modules' || nombre.startsWith('.')) return [];
    return statSync(ruta).isDirectory() ? listar(ruta) : [ruta];
  });
}

// --- Comparación de src/tema/ con DESIGN.md -------------------------------------------------

function leer(rel) {
  const ruta = join(RAIZ, rel);
  return existsSync(ruta) ? readFileSync(ruta, 'utf8') : null;
}

function compararConDesign() {
  const design = leer('DESIGN.md');
  const colores = leer('src/tema/colores.ts');
  const espacio = leer('src/tema/espacio.ts');
  const texto = leer('src/tema/texto.ts');
  if (!design || !colores || !espacio || !texto) return ['src/tema/ todavía no existe: no hay tokens que comparar.'];

  const diferencias = [];
  const esperar = (grupo, nombre, enDesign, enTema) => {
    if (enTema === undefined) diferencias.push(`${grupo}.${nombre}: está en DESIGN.md (${enDesign}) y falta en src/tema/`);
    else if (String(enTema).toUpperCase() !== String(enDesign).toUpperCase())
      diferencias.push(`${grupo}.${nombre}: DESIGN.md dice ${enDesign} y src/tema/ dice ${enTema}`);
  };

  // Colores: filas «| `colores.a` / `colores.b` | `#x` / `#y` |»
  const valorEnTema = (fuente, nombre, patronValor) => {
    const m = fuente.match(new RegExp(`\\b${nombre}\\s*:\\s*${patronValor}`));
    return m ? m[1] : undefined;
  };
  for (const fila of design.split(/\r?\n/).filter((l) => l.startsWith('| `colores.'))) {
    const celdas = fila.split('|').map((c) => c.trim());
    const nombres = [...celdas[1].matchAll(/`colores\.(\w+)`/g)].map((m) => m[1]);
    const valores = [...celdas[2].matchAll(/`(#[0-9A-Fa-f]{6})`/g)].map((m) => m[1]);
    nombres.forEach((n, i) => esperar('colores', n, valores[i], valorEnTema(colores, n, `['"](#[0-9A-Fa-f]{6})['"]`)));
  }

  // Espacio: «`espacio.xs` 4 · …»
  for (const m of design.matchAll(/`espacio\.(\w+)` (\d+)/g)) {
    esperar('espacio', m[1], m[2], valorEnTema(espacio, m[1], '(\\d+)'));
  }

  // Texto: filas «| `texto.display` | Jersey 10 | 44 / 44 | …»
  for (const m of design.matchAll(/^\| `texto\.(\w+)` \| [^|]+ \| (\d+) \/ (\d+) \|/gm)) {
    const bloque = texto.match(new RegExp(`\\b${m[1]}\\s*:\\s*\\{([^}]*)\\}`));
    const tamano = bloque?.[1].match(/fontSize\s*:\s*(\d+)/)?.[1];
    const interlineado = bloque?.[1].match(/lineHeight\s*:\s*(\d+)/)?.[1];
    esperar('texto', `${m[1]}.fontSize`, m[2], tamano);
    esperar('texto', `${m[1]}.lineHeight`, m[3], interlineado);
  }
  return diferencias;
}

// --- npm run revisar (solo si se ejecuta este archivo, no al importarlo) ------------------------

const mismoArchivo = (a, b) => resolve(a).toLowerCase() === resolve(b).toLowerCase();

if (process.argv[1] && mismoArchivo(process.argv[1], fileURLToPath(import.meta.url))) {
  const archivos = CARPETAS.flatMap((c) => listar(join(RAIZ, c))).map(rutaRelativa).filter(seRevisa);
  const problemas = archivos.flatMap(revisarArchivo);
  const diferencias = compararConDesign();
  if (problemas.length) console.error('✕ ' + MENSAJE + '\n' + problemas.join('\n'));
  if (diferencias.length) console.error('✕ src/tema/ y DESIGN.md no coinciden:\n' + diferencias.join('\n'));
  if (problemas.length || diferencias.length) process.exit(1);
  console.log(`✓ ${archivos.length} archivos sin valores sueltos; src/tema/ coincide con DESIGN.md.`);
}
