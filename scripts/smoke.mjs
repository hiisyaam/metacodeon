#!/usr/bin/env node
/* global document */
/*
 * Gate 8: the route smoke pass. With `vite preview` running, load every slug in
 * the manifest (plus the root and an unknown path) in headless Chrome and fail
 * on any uncaught exception or console error. No visual judgment is made here.
 *
 * playwright-core is not a project dependency (buyers never need it). Point
 * PLAYWRIGHT_CORE at an installed copy, or install it globally:
 *
 *   PLAYWRIGHT_CORE=/path/to/node_modules/playwright-core/index.mjs \
 *     node scripts/smoke.mjs http://localhost:5193
 *
 * It drives the installed Google Chrome (channel "chrome"); set PW_CHANNEL to
 * use another channel, or PW_EXECUTABLE for an explicit binary.
 */
import { readFileSync } from 'node:fs';

const base = (process.argv[2] ?? 'http://localhost:5193').replace(/\/$/, '');
const only = process.argv[3];
const mod = process.env.PLAYWRIGHT_CORE ?? 'playwright-core';
const { chromium } = await import(mod);

const manifest = JSON.parse(
  readFileSync(new URL('../src/data/nav-manifest.json', import.meta.url), 'utf8'),
);
const slugs = [];
for (const s of manifest.sections)
  for (const g of s.groups) for (const it of g.items) slugs.push(it.slug);
const routes = only ? [only] : ['', ...slugs, 'no/such-page'];

const browser = await chromium.launch({
  headless: true,
  channel: process.env.PW_EXECUTABLE ? undefined : (process.env.PW_CHANNEL ?? 'chrome'),
  executablePath: process.env.PW_EXECUTABLE,
});
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();

let current = { errors: [] };
const NETWORK = /Failed to load resource|net::ERR_|ERR_NAME_NOT_RESOLVED|tile\.openstreetmap/;
page.on('pageerror', (e) => current.errors.push(`pageerror: ${e.message}`));
page.on('console', (msg) => {
  if (msg.type() !== 'error') return;
  const text = msg.text();
  if (NETWORK.test(text)) return;
  current.errors.push(`console: ${text}`);
});

const results = [];
for (const slug of routes) {
  current = { errors: [] };
  const url = `${base}/${slug}`;
  let placeholder = false;
  let rendered = false;
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(250);
    rendered = await page.evaluate(
      () => !!document.querySelector('.tg-head, .tg-bare__card, .tg-frame, .tg-bare .tg-tile'),
    );
    placeholder = await page.evaluate(() => !!document.querySelector('.tg-placeholder'));
    if (!rendered) current.errors.push('nothing rendered (no page head, frame or card)');
  } catch (e) {
    current.errors.push(`navigation: ${e.message}`);
  }
  results.push({ slug: slug || '(root)', errors: current.errors, placeholder });
  const mark = current.errors.length ? 'FAIL' : placeholder ? 'placeholder' : 'ok';
  console.log(`${mark.padEnd(12)} /${slug}`);
  for (const e of current.errors) console.log(`             ${e}`);
}
await browser.close();

const failed = results.filter((r) => r.errors.length);
const placeholders = results.filter((r) => r.placeholder && r.slug !== 'no/such-page');
console.log(
  `\nsmoke: ${results.length} routes, ${failed.length} failed, ${placeholders.length} placeholder(s)`,
);
if (failed.length) process.exit(1);
if (placeholders.length && process.argv.includes('--strict')) process.exit(1);
