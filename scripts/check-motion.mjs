#!/usr/bin/env node
/*
 * Gate 6: no entrance animation on shell regions (sticky or fixed chrome); no
 * animation or transition of banned properties in CSS; the overlay timing in
 * lib/motion.ts matches the motion scale.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const errors = [];

// 1. CSS: keyframes and transitions on banned properties
const cssFiles = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith('.css')) cssFiles.push(p);
  }
})(join(ROOT, 'src/styles'));

const BANNED = [
  'box-shadow',
  'filter',
  'width',
  'height',
  'top',
  'left',
  'right',
  'bottom',
  'margin',
  'padding',
  'font-size',
];
const CHROME = [
  '.tg-island',
  '.tg-toasts',
  '.tg-actionbar',
  '.tg-frame__bar',
  '#tg-layer',
  '.tg-app',
  '.tg-main',
  '.tg-bare',
];

for (const file of cssFiles) {
  const rel = relative(ROOT, file);
  const css = readFileSync(file, 'utf8');
  // keyframes blocks
  for (const m of css.matchAll(/@keyframes\s+([\w-]+)\s*{([\s\S]*?)}\s*}/g)) {
    const body = m[2];
    for (const prop of BANNED) {
      const re = new RegExp(`(^|[\\s;{])${prop}\\s*:`, 'm');
      if (re.test(body))
        errors.push(`${rel}: @keyframes ${m[1]} animates banned property "${prop}"`);
    }
  }
  // transitions
  for (const m of css.matchAll(/transition\s*:([^;]+);/g)) {
    const value = m[1];
    for (const prop of BANNED) {
      const re = new RegExp(`(^|[\\s,])${prop}(\\s|$|,)`);
      if (re.test(value))
        errors.push(
          `${rel}: transition on banned property "${prop}" (${value.trim().replace(/\s+/g, ' ')})`,
        );
    }
  }
  // entrance animations on chrome selectors
  const rules = css.split('}');
  for (const rule of rules) {
    const open = rule.lastIndexOf('{');
    if (open < 0) continue;
    const selector = rule.slice(0, open).split('{').pop().trim();
    const body = rule.slice(open + 1);
    if (!/animation(?:-name)?\s*:\s*tg-(rise|pop|fade-in|slide)/.test(body)) continue;
    for (const c of CHROME) {
      const sel = selector.split(',').map((s) => s.trim());
      if (sel.some((s) => s === c || s.endsWith(' ' + c)))
        errors.push(`${rel}: entrance animation on chrome selector "${selector}"`);
    }
  }
}

// 2. The overlay timing is written twice: once in the motion scale, once in
// lib/motion.ts, because a CSS transition cannot tell React when to unmount.
{
  const prims = readFileSync(join(ROOT, 'src/styles/tokens/_primitives.css'), 'utf8');
  const css = /--tg-dur-1:\s*(\d+)ms/.exec(prims)?.[1];
  const ts = /OVERLAY_MS\s*=\s*(\d+)/.exec(
    readFileSync(join(ROOT, 'src/lib/motion.ts'), 'utf8'),
  )?.[1];
  if (!css || !ts) errors.push('cannot read --tg-dur-1 or OVERLAY_MS');
  else if (css !== ts) errors.push(`OVERLAY_MS (${ts}ms) has drifted from --tg-dur-1 (${css}ms)`);
}

// 3. TSX: shell components must not apply entrance classes to their own root chrome
const shellDir = join(ROOT, 'src/components/shell');
for (const name of readdirSync(shellDir)) {
  if (!name.endsWith('.tsx')) continue;
  const src = readFileSync(join(shellDir, name), 'utf8');
  for (const m of src.matchAll(
    /className="([^"]*\b(?:tg-island|tg-toasts|tg-actionbar|tg-frame__bar)\b[^"]*)"/g,
  )) {
    if (/\btg-rise\b|\btg-fade-late\b/.test(m[1]))
      errors.push(`components/shell/${name}: chrome element carries an entrance class (${m[1]})`);
  }
}

if (errors.length) {
  console.error(`check-motion: ${errors.length} problem(s)`);
  for (const e of errors) console.error('  ' + e);
  process.exit(1);
}
console.log(`check-motion: ok (${cssFiles.length} stylesheets)`);
