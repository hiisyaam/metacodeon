#!/usr/bin/env node
/* global document, window, getComputedStyle */
/*
 * Gate 9: the accessibility pass. With `vite preview` running, load every slug
 * in the manifest in each theme and fail on any axe-core violation, then focus
 * every control on a sample of routes and fail on a focus ring or a control
 * boundary under 3:1.
 *
 * The second half exists because axe does not check WCAG 1.4.11 (non-text
 * contrast) at all, and that is where this product is most exposed: it has no
 * shadows and no hairlines, so a boundary and a ring are the only things
 * separating a control from what it sits on.
 *
 * playwright-core is not a project dependency (buyers never need it), the same
 * arrangement scripts/smoke.mjs uses. Point PLAYWRIGHT_CORE at an installed
 * copy, or install it globally:
 *
 *   PLAYWRIGHT_CORE=/path/to/node_modules/playwright-core/index.mjs \
 *     node scripts/check-a11y.mjs http://localhost:5193
 *
 * It drives the installed Google Chrome (channel "chrome"); set PW_CHANNEL to
 * use another channel, or PW_EXECUTABLE for an explicit binary. axe-core comes
 * in with eslint-plugin-jsx-a11y and is read off disk, never bundled.
 *
 * Flags: --themes light,dark   --schemes green,cocoa,navy,plum,calm
 *        --routes a/b,c/d      --quick (the design-kit pages only)
 */
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';

const require = createRequire(import.meta.url);

const base = (process.argv[2] ?? 'http://localhost:5193').replace(/\/$/, '');
const arg = (name, fallback) => {
  const i = process.argv.indexOf(name);
  return i < 0 ? fallback : process.argv[i + 1];
};

let AXE;
try {
  AXE = readFileSync(require.resolve('axe-core'), 'utf8');
} catch {
  console.error(
    'check-a11y: axe-core not found. It ships with eslint-plugin-jsx-a11y; run `npm install`.',
  );
  process.exit(1);
}

const mod = process.env.PLAYWRIGHT_CORE ?? 'playwright-core';
const { chromium } = await import(mod);

const manifest = JSON.parse(
  readFileSync(new URL('../src/data/nav-manifest.json', import.meta.url), 'utf8'),
);
const ALL = [];
for (const s of manifest.sections) for (const g of s.groups) for (const it of g.items) ALL.push(it);

const themes = arg('--themes', 'light,dark').split(',');
const schemes = arg('--schemes', 'green').split(',');
const only = arg('--routes', '');
const routes = only
  ? only.split(',')
  : process.argv.includes('--quick')
    ? ALL.filter((i) => i.kind === 'kit').map((i) => i.slug)
    : ALL.map((i) => i.slug);

/* The tags the product claims. `best-practice` is in because the landmark and
   heading-order rules live there and both are part of the claim. */
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

/* ── WCAG 1.4.11, which axe does not cover ──
   Focus every control, read the ring it draws and the border it rests on, and
   measure each against what is actually behind it. Runs in the page. */
const NON_TEXT = () => {
  const lin = (v) => {
    v /= 255;
    return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  const parse = (c) => {
    if (!c || c === 'transparent' || c === 'none') return null;
    let m = c.match(/^rgba?\(([^)]+)\)$/);
    if (m) {
      const p = m[1]
        .split(/[\s,/]+/)
        .filter(Boolean)
        .map(Number);
      return [p[0], p[1], p[2], p[3] ?? 1];
    }
    m = c.match(/^color\(srgb ([^)]+)\)$/);
    if (m) {
      const p = m[1]
        .split(/[\s/]+/)
        .filter(Boolean)
        .map(Number);
      return [p[0] * 255, p[1] * 255, p[2] * 255, p[3] ?? 1];
    }
    return null;
  };
  const over = (f, b) => [0, 1, 2].map((i) => f[i] * f[3] + b[i] * (1 - f[3]));
  const ratio = (a, b) => {
    const [x, y] = [lum(a), lum(b)];
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  };
  const hex = (c) =>
    '#' +
    c
      .slice(0, 3)
      .map((v) => Math.round(v).toString(16).padStart(2, '0'))
      .join('');
  /* The opaque color behind an element, compositing every translucent layer. */
  const bgOf = (el) => {
    const stack = [];
    let n = el;
    while (n && n !== document.documentElement.parentNode) {
      const c = parse(getComputedStyle(n).backgroundColor);
      if (c && c[3] > 0) {
        stack.push(c);
        if (c[3] === 1) break;
      }
      n = n.parentElement;
    }
    let out = [255, 255, 255];
    for (let i = stack.length - 1; i >= 0; i--) out = over(stack[i], out);
    return out;
  };
  const sig = (el) => {
    const cls = (el.getAttribute('class') || '')
      .split(/\s+/)
      .filter((c) => c && !/^(is-|tg-s\d|tg-r\d)/.test(c))
      .slice(0, 3)
      .join('.');
    return el.tagName.toLowerCase() + (cls ? '.' + cls : '');
  };

  const out = [];
  const seen = new Set();
  const FOCUSABLE = 'a[href],button,input,select,textarea,[tabindex]:not([tabindex="-1"]),summary';
  for (const el of document.querySelectorAll(FOCUSABLE)) {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height || el.closest('[inert]') || el.hasAttribute('disabled')) continue;
    const s = sig(el);
    if (seen.has('F' + s)) continue;
    seen.add('F' + s);
    el.focus({ preventScroll: true });
    /* A field clears its own outline and lets the pill around it wear the ring
       (:focus-within), so the ring is looked for on the element and then on a
       couple of ancestors before calling it missing. */
    let ring = null;
    let host = el;
    for (let up = 0; up < 3 && host; up++, host = host.parentElement) {
      const cs = getComputedStyle(host);
      const oc = parse(cs.outlineColor);
      if (oc && parseFloat(cs.outlineWidth) > 0 && cs.outlineStyle !== 'none') {
        ring = { oc, host };
        break;
      }
    }
    if (ring) {
      const behind = bgOf(ring.host.parentElement || document.body);
      const own = bgOf(ring.host);
      const best = Math.max(ratio(over(ring.oc, behind), behind), ratio(over(ring.oc, own), own));
      if (best < 3)
        out.push({
          kind: 'focus ring',
          sig: s,
          ratio: best,
          detail: `${hex(over(ring.oc, behind))} on ${hex(behind)} / ${hex(own)}`,
        });
    } else {
      out.push({ kind: 'no focus ring', sig: s, ratio: 0, detail: getComputedStyle(el).outline });
    }
    el.blur();
  }
  const EDGED = 'button,input,select,textarea,.tg-chip,.tg-btn,.tg-check,.tg-radio,.tg-input';
  for (const el of document.querySelectorAll(EDGED)) {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const s = sig(el);
    if (seen.has('B' + s)) continue;
    seen.add('B' + s);
    const cs = getComputedStyle(el);
    const bw = parseFloat(cs.borderTopWidth);
    if (!bw || cs.borderTopStyle === 'none') continue;
    const bc = parse(cs.borderTopColor);
    if (!bc || bc[3] === 0) continue;
    const behind = bgOf(el.parentElement || document.body);
    const edge = over(bc, behind);
    const got = ratio(edge, behind);
    if (got < 3)
      out.push({
        kind: 'control edge',
        sig: s,
        ratio: got,
        detail: `${hex(edge)} on ${hex(behind)}`,
      });
  }
  return out;
};

const browser = await chromium.launch({
  headless: true,
  channel: process.env.PW_EXECUTABLE ? undefined : (process.env.PW_CHANNEL ?? 'chrome'),
  executablePath: process.env.PW_EXECUTABLE,
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  reducedMotion: 'reduce',
});
/* Nothing off the preview origin: the web fonts and the map tiles would
   otherwise decide how long a page takes to settle. */
await context.route('**/*', (r) => (r.request().url().startsWith(base) ? r.continue() : r.abort()));
await context.addInitScript(AXE);

const problems = [];
let checked = 0;
const total = routes.length * themes.length * schemes.length;

for (const theme of themes) {
  for (const scheme of schemes) {
    const page = await context.newPage();
    page.setDefaultTimeout(20000);
    await page.addInitScript(
      ([t, s]) => {
        try {
          localStorage.setItem('tg:schema', '1');
          localStorage.setItem('tg:theme', t);
          localStorage.setItem('tg:scheme', s);
          localStorage.setItem('tg:motion', 'reduced');
        } catch {
          /* storage blocked: the attributes below still apply */
        }
      },
      [theme, scheme],
    );
    for (const slug of routes) {
      checked++;
      const where = `${theme}/${scheme} /${slug}`;
      try {
        await page.goto(`${base}/${slug}`, { waitUntil: 'domcontentloaded', timeout: 30000 });
        await page.waitForSelector('.tg-app, .tg-bare', { timeout: 15000 }).catch(() => {});
        /* The route chunk is lazy: wait for the page, not just the shell, or
           axe reports a document that has not mounted yet. */
        await page.waitForSelector('main h1, main h2', { timeout: 15000 }).catch(() => {});
        await page.waitForTimeout(900);
        const violations = await page.evaluate(async (tags) => {
          const res = await window.axe.run(document, {
            resultTypes: ['violations'],
            runOnly: { type: 'tag', values: tags },
          });
          return res.violations.map((v) => ({
            id: v.id,
            impact: v.impact,
            count: v.nodes.length,
            sample: v.nodes.slice(0, 3).map((n) => ({
              target: n.target.join(' '),
              why: (n.failureSummary || '').replace(/\s+/g, ' ').slice(0, 200),
            })),
          }));
        }, TAGS);
        for (const v of violations)
          problems.push({ where, rule: v.id, impact: v.impact, count: v.count, sample: v.sample });

        const nonText = await page.evaluate(NON_TEXT);
        for (const n of nonText)
          problems.push({
            where,
            rule: `non-text-contrast (${n.kind})`,
            impact: 'serious',
            count: 1,
            sample: [{ target: n.sig, why: `${n.ratio.toFixed(2)}:1, needs 3:1 — ${n.detail}` }],
          });
      } catch (e) {
        problems.push({
          where,
          rule: 'page-error',
          impact: 'critical',
          count: 1,
          sample: [{ target: '(navigation)', why: String(e).slice(0, 200) }],
        });
      }
      if (checked % 25 === 0) console.log(`  ${checked}/${total}`);
    }
    await page.close();
  }
}
await browser.close();

if (!problems.length) {
  console.log(`check-a11y: ok (${total} page-loads, ${routes.length} routes)`);
  process.exit(0);
}

const byRule = new Map();
for (const p of problems) {
  const e = byRule.get(p.rule) ?? {
    rule: p.rule,
    impact: p.impact,
    nodes: 0,
    where: new Set(),
    sample: new Map(),
  };
  e.nodes += p.count;
  e.where.add(p.where);
  for (const s of p.sample) if (e.sample.size < 5) e.sample.set(s.target, s);
  byRule.set(p.rule, e);
}
console.error(`\ncheck-a11y: ${byRule.size} rule(s) failing over ${total} page-loads`);
for (const e of [...byRule.values()].sort((a, b) => b.nodes - a.nodes)) {
  console.error(`\n  [${e.impact}] ${e.rule} — ${e.nodes} node(s), ${e.where.size} page-load(s)`);
  console.error(`    ${[...e.where].slice(0, 6).join(', ')}${e.where.size > 6 ? ' …' : ''}`);
  for (const s of e.sample.values()) console.error(`    · ${s.target}\n      ${s.why}`);
}
process.exit(1);
