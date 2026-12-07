#!/usr/bin/env node
// Revisa que los valores de marca vivan solo en src/tema/ (AGENTS.md, regla 1).
//
//   node scripts/revisar-tokens.mjs           Revisa todo app/ y src/, y compara src/tema/ con DESIGN.md
//   node scripts/revisar-tokens.mjs --hook    Modo hook de Claude Code: lee el JSON de la herramienta por
//                                             stdin y revisa solo el archivo editado. Sale con 2 si falla.

import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, relative, sep, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const EXTENSIONES = new Set(['.ts', '.tsx', '.js', '.jsx']);
const CARPETAS = ['src'];

const REGLAS = [
  { patron: /#[0-9a-fA-F]{3,8}\b/, que: 'color hexadecimal' },
  { patron: /\brgba?\s*\(/, que: 'color rgb()' },
  { patron: /\bhsla?\s*\(/, que: 'color hsl()' },
  { patron: /fontFamily\s*:\s*['"`]/, que: 'fontFamily escrita a mano (usa fuentes.pixel o fuentes.texto)' },
];

function rutaRelativa(ruta) {
  return relative(RAIZ, ruta).split(sep).join('/');
}

function seRevisa(rel) {
  if (!EXTENSIONES.has(extname(rel))) return false;
  if (!CARPETAS.some((c) => rel.startsWith(c + '/'))) return false;
  if (rel.startsWith('src/tema/')) return false;
  if (/\.test\.[jt]sx?$/.test(rel)) return false;
  return true;
}

function revisarArchivo(rel) {
  const problemas = [];
  const lineas = readFileSync(join(RAIZ, rel), 'utf8').split(/\r?\n/);
  lineas.forEach((linea, i) => {
    const sinComentario = linea.replace(/\/\/.*$/, '');
    for (const { patron, que } of REGLAS) {
      if (patron.test(sinComentario)) problemas.push(`${rel}:${i + 1} · ${que}: ${linea.trim()}`);
    }
  });
  return problemas;
}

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

// --- Modos -----------------------------------------------------------------------------------

if (process.argv.includes('--hook')) {
  let entrada = '';
  process.stdin.on('data', (d) => (entrada += d));
  process.stdin.on('end', () => {
    let ruta;
    try {
      ruta = JSON.parse(entrada)?.tool_input?.file_path;
    } catch {
      process.exit(0);
    }
    if (!ruta) process.exit(0);
    const rel = rutaRelativa(ruta);
    if (!seRevisa(rel) || !existsSync(join(RAIZ, rel))) process.exit(0);
    const problemas = revisarArchivo(rel);
    if (problemas.length === 0) process.exit(0);
    console.error(
      'Valores de marca fuera de src/tema/ (AGENTS.md, regla 1). Importa el token de src/tema en su lugar, ' +
        'y si el valor no existe, agrégalo primero a DESIGN.md y a src/tema/:\n' +
        problemas.join('\n'),
    );
    process.exit(2);
  });
} else {
  const archivos = CARPETAS.flatMap((c) => listar(join(RAIZ, c))).map(rutaRelativa).filter(seRevisa);
  const problemas = archivos.flatMap(revisarArchivo);
  const diferencias = compararConDesign();
  if (problemas.length) console.error('✕ Valores de marca fuera de src/tema/:\n' + problemas.join('\n'));
  if (diferencias.length) console.error('✕ src/tema/ y DESIGN.md no coinciden:\n' + diferencias.join('\n'));
  if (problemas.length || diferencias.length) process.exit(1);
  console.log(`✓ ${archivos.length} archivos sin valores sueltos; src/tema/ coincide con DESIGN.md.`);
}
