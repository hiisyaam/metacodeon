/*
 * Tangram theming runtime: pure DOM and storage, no React.
 *
 * Every axis is an attribute on <html>, persisted under a tg: key, with the
 * default writing no attribute and no key. The anti-flash IIFE in index.html
 * derives the same attributes from the same keys; scripts/check-manifest.mjs
 * diffs its KEYS list against REGISTRY below so the two never drift.
 *
 * Every mutation goes through set(): it writes the attribute, persists or
 * clears the key, and dispatches `tg:change` on window so the chart wrapper
 * and the customizer re-read the DOM.
 */
import * as store from './storage';

export type Axis = 'mode' | 'scheme' | 'density' | 'island' | 'dir' | 'motion';

export interface AxisDef {
  attr: string;
  key: string;
  def: string;
  values: readonly string[];
  label: string;
}

export const REGISTRY: Record<Axis, AxisDef> = {
  mode: {
    attr: 'data-tg-theme',
    key: 'theme',
    def: 'light',
    values: ['light', 'dark', 'system'],
    label: 'Mode',
  },
  scheme: {
    attr: 'data-tg-scheme',
    key: 'scheme',
    def: 'green',
    values: ['green', 'cocoa', 'navy', 'plum', 'calm'],
    label: 'Color scheme',
  },
  density: {
    attr: 'data-tg-density',
    key: 'density',
    def: 'comfortable',
    values: ['comfortable', 'compact'],
    label: 'Density',
  },
  island: {
    attr: 'data-tg-island',
    key: 'island',
    def: 'expanded',
    values: ['expanded', 'rail'],
    label: 'Island',
  },
  dir: { attr: 'dir', key: 'dir', def: 'ltr', values: ['ltr', 'rtl'], label: 'Direction' },
  motion: {
    attr: 'data-tg-motion',
    key: 'motion',
    def: 'full',
    values: ['full', 'reduced'],
    label: 'Motion',
  },
};

export const AXES = Object.keys(REGISTRY) as Axis[];
export const KEYS = AXES.map((a) => REGISTRY[a].key);

export type Snapshot = Record<Axis, string>;

const D = () => document.documentElement;

function systemDark(): boolean {
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  } catch {
    return false;
  }
}

export function resolveMode(raw: string): 'light' | 'dark' {
  if (raw === 'system') return systemDark() ? 'dark' : 'light';
  return raw === 'dark' ? 'dark' : 'light';
}

/** Write one axis to the DOM from a raw (stored) value. */
function apply(axis: Axis, raw: string): void {
  const def = REGISTRY[axis];
  const html = D();
  if (axis === 'mode') {
    const resolved = resolveMode(raw);
    if (resolved === 'dark') html.setAttribute(def.attr, 'dark');
    else html.removeAttribute(def.attr);
    return;
  }
  if (raw && raw !== def.def) html.setAttribute(def.attr, raw);
  else html.removeAttribute(def.attr);
}

function emit(axis: Axis | 'all', value: string): void {
  window.dispatchEvent(new CustomEvent('tg:change', { detail: { axis, value } }));
}

/** Raw stored value (or the default) for an axis. */
export function getAxis(axis: Axis): string {
  const def = REGISTRY[axis];
  const raw = store.get(def.key);
  return raw && def.values.includes(raw) ? raw : def.def;
}

export function snapshot(): Snapshot {
  return Object.fromEntries(AXES.map((a) => [a, getAxis(a)])) as Snapshot;
}

/** Set an axis: attribute, storage, event. The default clears the key. */
export function set(axis: Axis, value: string): void {
  const def = REGISTRY[axis];
  if (!def.values.includes(value)) return;
  if (value === def.def) store.remove(def.key);
  else store.set(def.key, value);
  apply(axis, value);
  emit(axis, value);
}

export function reset(): void {
  AXES.forEach((a) => {
    store.remove(REGISTRY[a].key);
    apply(a, REGISTRY[a].def);
  });
  emit('all', '');
}

/** Re-apply every axis from storage. The IIFE already did this before paint;
 *  this keeps React's view honest if storage changed in another tab. */
export function bootTheme(): void {
  store.guardSchema(KEYS);
  AXES.forEach((a) => apply(a, getAxis(a)));
  window.addEventListener('storage', (e) => {
    if (!e.key?.startsWith('tg:')) return;
    AXES.forEach((a) => apply(a, getAxis(a)));
    emit('all', '');
  });
}

/** Follow live prefers-color-scheme changes while mode is `system`. */
export function listenSystem(): void {
  try {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener('change', () => {
      if (getAxis('mode') === 'system') {
        apply('mode', 'system');
        emit('mode', 'system');
      }
    });
  } catch {
    /* matchMedia unavailable */
  }
}

/** Is motion currently reduced, by either the axis or the OS? */
export function motionReduced(): boolean {
  if (getAxis('motion') === 'reduced') return true;
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

/** The attribute set as a JSON snippet buyers can paste into index.html. */
export function exportSettings(): string {
  const attrs: Record<string, string> = {};
  AXES.forEach((a) => {
    const v = getAxis(a);
    if (v !== REGISTRY[a].def) attrs[REGISTRY[a].attr] = a === 'mode' ? resolveMode(v) : v;
  });
  return JSON.stringify(attrs, null, 2);
}
