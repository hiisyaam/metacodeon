#!/usr/bin/env node
/*
 * Gate 5: the manifest, scripts/registry.json (the machine copy of §8.3) and
 * the page files agree; the anti-flash IIFE's key list equals the theme
 * registry's; every slug in the manifest has a page file (Placeholder policy:
 * none reachable at release).
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const manifest = JSON.parse(readFileSync(join(ROOT, 'src/data/nav-manifest.json'), 'utf8'));
const registry = JSON.parse(readFileSync(join(ROOT, 'scripts/registry.json'), 'utf8'));
const allowPlaceholders = process.argv.includes('--allow-placeholders');

const errors = [];

// 1. manifest ↔ registry
const manifestItems = new Map();
for (const s of manifest.sections)
  for (const g of s.groups)
    for (const it of g.items) {
      if (manifestItems.has(it.slug)) errors.push(`manifest: duplicate slug ${it.slug}`);
      manifestItems.set(it.slug, it);
    }
const registryItems = new Map();
for (const g of registry.groups) for (const r of g.routes) registryItems.set(r.slug, r);

for (const [slug, it] of manifestItems) {
  const r = registryItems.get(slug);
  if (!r) errors.push(`manifest slug not in registry: ${slug}`);
  else {
    if (r.title !== it.title)
      errors.push(`${slug}: title differs (manifest "${it.title}", registry "${r.title}")`);
    if (r.kind !== it.kind)
      errors.push(`${slug}: kind differs (manifest ${it.kind}, registry ${r.kind})`);
    if (r.shell !== it.shell)
      errors.push(`${slug}: shell differs (manifest ${it.shell}, registry ${r.shell})`);
  }
}
for (const slug of registryItems.keys())
  if (!manifestItems.has(slug)) errors.push(`registry slug not in manifest: ${slug}`);

// 2. ledger counts
let total = 0;
for (const g of registry.groups) {
  if (g.routes.length !== g.count)
    errors.push(`registry group "${g.title}" count ${g.count} != ${g.routes.length} routes`);
  total += g.routes.length;
}
if (total !== registry.total) errors.push(`registry total ${registry.total} != ${total}`);
if (!manifestItems.has(manifest.default))
  errors.push(`default slug ${manifest.default} is not in the manifest`);

// 3. page files ↔ slugs
const PAGES = join(ROOT, 'src/pages');
const overridesSrc = readFileSync(join(PAGES, 'pageRegistry.ts'), 'utf8');
const overrides = {};
for (const m of overridesSrc.matchAll(/'([^']+\.tsx)':\s*'([^']+)'/g)) overrides[m[1]] = m[2];
const kebab = (s) =>
  s
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .toLowerCase();
const pageSlugs = new Map();
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith('.tsx')) {
      const rel = relative(PAGES, p);
      if (rel === 'Placeholder.tsx') continue;
      const slug =
        overrides[rel] ??
        (rel.includes('/')
          ? `${rel.slice(0, rel.lastIndexOf('/'))}/${kebab(rel.slice(rel.lastIndexOf('/') + 1, -4))}`
          : null);
      if (!slug) {
        errors.push(`page file outside a group: ${rel}`);
        continue;
      }
      pageSlugs.set(slug, rel);
      if (!manifestItems.has(slug)) errors.push(`page file has no manifest slug: ${rel} → ${slug}`);
      const src = readFileSync(p, 'utf8');
      if (!/export default/.test(src)) errors.push(`page has no default export: ${rel}`);
      if (/from ['"]react-router['"]/.test(src)) errors.push(`page imports the router: ${rel}`);
      if (/@\/context\//.test(src)) errors.push(`page imports a context: ${rel}`);
      if (/\bfetch\(/.test(src)) errors.push(`page fetches: ${rel}`);
    }
  }
})(PAGES);
const missing = [...manifestItems.keys()].filter((s) => !pageSlugs.has(s));
if (missing.length && !allowPlaceholders)
  errors.push(`${missing.length} slug(s) render <Placeholder/>: ${missing.join(', ')}`);
else if (missing.length)
  console.warn(
    `check-manifest: ${missing.length} placeholder slug(s) allowed: ${missing.join(', ')}`,
  );

// 4. anti-flash keys ↔ theme registry
const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
const iifeKeys = (html.match(/\/\* tg-keys: ([a-z,]+) \*\//) ?? [])[1]?.split(',') ?? [];
const themeSrc = readFileSync(join(ROOT, 'src/lib/theme.ts'), 'utf8');
const themeKeys = [...themeSrc.matchAll(/key:\s*'([a-z]+)'/g)].map((m) => m[1]);
if (iifeKeys.join(',') !== themeKeys.join(','))
  errors.push(`anti-flash keys [${iifeKeys}] differ from theme registry keys [${themeKeys}]`);
if (!existsSync(join(ROOT, 'src/data/nav-manifest.json'))) errors.push('manifest missing');

if (errors.length) {
  console.error(`check-manifest: ${errors.length} problem(s)`);
  for (const e of errors) console.error('  ' + e);
  process.exit(1);
}
console.log(
  `check-manifest: ok (${manifestItems.size} slugs, ${pageSlugs.size} pages, keys ${themeKeys.join(',')})`,
);
