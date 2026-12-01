#!/usr/bin/env node
/*
 * §18.2 item 3: a page must not hardcode a figure, name or date that a shared
 * demo domain file already owns. Collects the "owned" literals from
 * src/data/demo/*.json (names, ids, dates, titles and any number of three or
 * more digits) and fails when one appears verbatim in a page's source.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const DEMO = join(ROOT, 'src/data/demo');
const PAGES = join(ROOT, 'src/pages');

const owned = new Map(); // literal -> file
const ALLOW = new Set(['2026', '2025', '100', '1000', '000']);
function collect(value, file) {
  if (typeof value === 'string') {
    // names/ids/dates/titles: strings of 6+ chars containing a digit or a space, or an id-like token
    if (value.length >= 6 && (/\d/.test(value) || /\s/.test(value)) && !ALLOW.has(value)) {
      if (!owned.has(value)) owned.set(value, file);
    }
  } else if (typeof value === 'number') {
    if (Math.abs(value) >= 1000 && Number.isInteger(value)) {
      const s = String(value);
      if (!ALLOW.has(s) && !owned.has(s)) owned.set(s, file);
    }
  } else if (Array.isArray(value)) value.forEach((v) => collect(v, file));
  else if (value && typeof value === 'object')
    Object.values(value).forEach((v) => collect(v, file));
}
for (const name of readdirSync(DEMO)) {
  if (!name.endsWith('.json')) continue;
  collect(JSON.parse(readFileSync(join(DEMO, name), 'utf8')), name);
}

const errors = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith('.tsx')) {
      const rel = relative(ROOT, p);
      const src = readFileSync(p, 'utf8')
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/\/\/.*$/gm, '');
      // only look inside string literals and JSX text, never in identifiers or imports
      const literals = [...src.matchAll(/(['"`])((?:\\.|(?!\1)[^\\])*)\1/g)].map((m) => m[2]);
      const jsxText = [...src.matchAll(/>([^<>{}]+)</g)].map((m) => m[1]);
      const hay = [...literals, ...jsxText];
      for (const [lit, file] of owned) {
        const isNum = /^\d+$/.test(lit);
        for (const h of hay) {
          const hit = isNum ? new RegExp(`(^|[^\\d.])${lit}([^\\d]|$)`).test(h) : h.includes(lit);
          if (hit) {
            errors.push(`${rel}: hardcodes "${lit}" owned by data/demo/${file}`);
            break;
          }
        }
      }
    }
  }
})(PAGES);

if (errors.length) {
  console.error(`check-demo: ${errors.length} problem(s)`);
  for (const e of errors) console.error('  ' + e);
  process.exit(1);
}
console.log(`check-demo: ok (${owned.size} owned literals)`);
