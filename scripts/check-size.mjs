#!/usr/bin/env node
/*
 * Gate 7: bundle sizes against TECH_SPEC.md §15.1, measured gzipped over dist/.
 * Initial JS = the entry chunk plus every chunk it imports statically (from the
 * modulepreload links in dist/index.html). Lazy chunks are everything else.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

const ROOT = new URL('..', import.meta.url).pathname;
const DIST = join(ROOT, 'dist');
if (!existsSync(DIST)) {
  console.error('check-size: dist/ missing, run `npm run build` first');
  process.exit(1);
}
const ASSETS = join(DIST, 'assets');
const gz = (f) => gzipSync(readFileSync(f)).length;
const kb = (n) => (n / 1024).toFixed(1) + ' KB';

const BUDGET = {
  css: 70 * 1024,
  cssHard: 90 * 1024,
  js: 140 * 1024,
  jsHard: 180 * 1024,
  lazy: 60 * 1024,
  lazyHard: 80 * 1024,
};

const html = readFileSync(join(DIST, 'index.html'), 'utf8');
const initial = new Set(
  [...html.matchAll(/(?:src|href)="[^"]*\/assets\/([^"]+\.js)"/g)].map((m) => m[1]),
);
const files = readdirSync(ASSETS).filter((f) => statSync(join(ASSETS, f)).isFile());

let css = 0;
let js = 0;
const lazy = [];
for (const f of files) {
  const size = gz(join(ASSETS, f));
  if (f.endsWith('.css')) css += size;
  else if (f.endsWith('.js')) {
    if (initial.has(f)) js += size;
    else lazy.push({ f, size });
  }
}
lazy.sort((a, b) => b.size - a.size);
const vendor = /^(react|router|floating-ui|apexcharts|leaflet)-/;
const largestPage = lazy.find((l) => !vendor.test(l.f)) ?? { f: '-', size: 0 };

const rows = [
  ['CSS (gz)', css, BUDGET.css, BUDGET.cssHard],
  ['Initial JS (gz)', js, BUDGET.js, BUDGET.jsHard],
  ['Largest lazy page chunk (gz)', largestPage.size, BUDGET.lazy, BUDGET.lazyHard, largestPage.f],
];
let fail = false;
for (const [label, size, budget, hard, note] of rows) {
  const state = size > hard ? 'OVER HARD LIMIT' : size > budget ? 'over budget' : 'ok';
  if (size > hard) fail = true;
  console.log(
    `${label.padEnd(32)} ${kb(size).padStart(10)}  budget ${kb(budget)}  hard ${kb(hard)}  ${state}${note ? '  ' + note : ''}`,
  );
}
console.log('Vendor chunks (lazy):');
for (const l of lazy.filter((l) => vendor.test(l.f)))
  console.log(`  ${l.f.padEnd(40)} ${kb(l.size).padStart(10)}`);
console.log(`Initial chunks: ${[...initial].join(', ')}`);
if (fail) {
  console.error('check-size: a hard limit was exceeded');
  process.exit(1);
}
console.log('check-size: ok');
