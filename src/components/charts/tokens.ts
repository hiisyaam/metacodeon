/*
 * Chart colors and fonts are read from computed style at mount and again on
 * tg:change, so charts re-theme live. Read from the element itself when given,
 * so a chart on a colored tile gets that tile's overrides.
 */
export interface ChartTheme {
  palette: string[];
  grid: string;
  track: string;
  axis: string;
  ink: string;
  ink2: string;
  ink3: string;
  surface: string;
  surface2: string;
  /** Role colors, for the single-value shapes that follow a tone. */
  primary: string;
  accent: string;
  good: string;
  bad: string;
  fontBody: string;
  fontDisplay: string;
  stroke: number;
  dark: boolean;
}

export type ChartIndex = 1 | 2 | 3 | 4 | 5 | 6;

export function token(name: string, el?: Element | null): string {
  return getComputedStyle(el ?? document.documentElement)
    .getPropertyValue(name)
    .trim();
}

export function readTheme(el?: Element | null): ChartTheme {
  const t = (n: string): string => token(n, el);
  return {
    palette: [1, 2, 3, 4, 5, 6].map((i) => t(`--tg-chart-${i}`)).filter(Boolean),
    grid: t('--tg-chart-grid'),
    track: t('--tg-chart-track'),
    axis: t('--tg-chart-axis'),
    ink: t('--tg-ink'),
    ink2: t('--tg-ink-2'),
    ink3: t('--tg-ink-3'),
    surface: t('--tg-surface'),
    surface2: t('--tg-surface-2'),
    primary: t('--tg-primary'),
    // The three signals as marks: a ring or a series is a graphic on the tile
    // and owes it 3:1, which the tile tones do not give on bone. Each reverts
    // to its tint on an ink or a colored tile, where the tint is the better
    // mark. `good` was already the only one of the three doing this.
    accent: t('--tg-accent-mark'),
    good: t('--tg-good-mark'),
    bad: t('--tg-bad-mark'),
    fontBody: t('--tg-font-body') || 'inherit',
    fontDisplay: t('--tg-font-display') || 'inherit',
    stroke: parseFloat(t('--tg-chart-stroke')) || 3,
    dark: document.documentElement.getAttribute('data-tg-theme') === 'dark',
  };
}

/** One series color by chart index, with the first as the fallback. */
export function chartColor(t: ChartTheme, i: ChartIndex = 1): string {
  return t.palette[i - 1] ?? t.palette[0] ?? '';
}

function channels(color: string): [number, number, number] | null {
  const s = color.trim();
  if (!s.startsWith('#')) return null;
  const h = s.slice(1);
  const full = h.length === 3 || h.length === 4 ? [...h.slice(0, 3)].map((c) => c + c).join('') : h;
  if (full.length < 6) return null;
  const n = Number.parseInt(full.slice(0, 6), 16);
  if (Number.isNaN(n)) return null;
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/**
 * Blend two token colors, `t` of the way from `a` to `b`. Flat design means a
 * muted bar is the color mixed into the tile rather than the color at an
 * opacity. Hex only, which is what every primitive is; a
 * token that resolves to a mix function instead comes back as `a`, unmixed.
 */
export function mix(a: string, b: string, amount: number): string {
  const x = channels(a);
  const y = channels(b);
  if (!x || !y) return a;
  const clamp = (v: number): number => Math.max(0, Math.min(255, Math.round(v)));
  return (
    '#' +
    x
      .map((v, i) =>
        clamp(v + ((y[i] ?? v) - v) * amount)
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  );
}

/** Compact axis numbers: 1.2k, 12k, 3.4M. */
export function compact(n: number): string {
  const a = Math.abs(n);
  const sign = n < 0 ? '-' : '';
  const cut = (v: number, s: string): string =>
    sign + (v >= 100 ? Math.round(v) : Math.round(v * 10) / 10) + s;
  if (a >= 1e9) return cut(a / 1e9, 'B');
  if (a >= 1e6) return cut(a / 1e6, 'M');
  if (a >= 1e3) return cut(a / 1e3, 'k');
  return sign + (Math.round(a * 10) / 10).toString();
}
