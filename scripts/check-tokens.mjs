#!/usr/bin/env node
/*
 * Gate 4: no literal color, radius or shadow in src/** outside styles/tokens/,
 * and no Tailwind palette utilities anywhere. Exit 1 with a list on failure.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const SRC = join(ROOT, 'src');
const TOKENS = join(SRC, 'styles', 'tokens');

const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(css|tsx|ts)$/.test(name)) files.push(p);
  }
})(SRC);

const HEX = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})(?![\w-])/g;
const COLOR_FN = /\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb|color-mix)\(/g;
const RADIUS_PX = /border(?:-[a-z]+)*-radius\s*:\s*[^;]*\d+px/g;
const SHADOW = /\b(?:box-shadow|text-shadow)\s*:/g;
const INLINE_RADIUS = /borderRadius\s*:\s*['"`]?\d+px/g;
const INLINE_SHADOW = /boxShadow\s*:/g;
const TW_PALETTE =
  /\b(?:bg|text|border|ring|from|to|via|fill|stroke|outline|decoration|divide|accent|caret|shadow)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b/g;
const TW_ARBITRARY_COLOR = /\[(?:#[0-9a-fA-F]{3,8}|rgb|hsl)[^\]]*\]/g;

const problems = [];
for (const file of files) {
  const rel = relative(ROOT, file);
  const inTokens = file.startsWith(TOKENS);
  const text = readFileSync(file, 'utf8');
  const lines = text.split('\n');
  lines.forEach((line, i) => {
    const where = `${rel}:${i + 1}`;
    if (line.includes('tg-tokens-ignore')) return;
    if (!inTokens) {
      for (const m of line.matchAll(HEX)) problems.push(`${where} literal color ${m[0]}`);
      for (const m of line.matchAll(COLOR_FN)) problems.push(`${where} color function ${m[0]}`);
      for (const m of line.matchAll(RADIUS_PX)) problems.push(`${where} literal radius "${m[0]}"`);
      for (const m of line.matchAll(INLINE_RADIUS))
        problems.push(`${where} literal radius "${m[0]}"`);
    }
    for (const m of line.matchAll(SHADOW)) problems.push(`${where} shadow "${m[0]}"`);
    for (const m of line.matchAll(INLINE_SHADOW)) problems.push(`${where} shadow "${m[0]}"`);
    for (const m of line.matchAll(TW_PALETTE))
      problems.push(`${where} Tailwind palette utility ${m[0]}`);
    for (const m of line.matchAll(TW_ARBITRARY_COLOR))
      problems.push(`${where} arbitrary color ${m[0]}`);
  });
}

if (problems.length) {
  console.error(`check-tokens: ${problems.length} problem(s)`);
  for (const p of problems) console.error('  ' + p);
  process.exit(1);
}
console.log(`check-tokens: ok (${files.length} files)`);
