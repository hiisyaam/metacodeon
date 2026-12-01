/*
 * Intl formatters. The template is US English everywhere: one fixed locale,
 * exported so pages that build their own Intl formatter use the same one.
 */
export const LOCALE = 'en-US';

const cache = new Map<string, Intl.NumberFormat>();
function nf(key: string, opts: Intl.NumberFormatOptions): Intl.NumberFormat {
  let f = cache.get(key);
  if (!f) {
    f = new Intl.NumberFormat(LOCALE, opts);
    cache.set(key, f);
  }
  return f;
}

export function fmtCurrency(n: number, currency = 'USD', fraction = 2): string {
  return nf(`c${currency}${fraction}`, {
    style: 'currency',
    currency,
    minimumFractionDigits: fraction,
    maximumFractionDigits: fraction,
  }).format(n);
}

export function fmtMoney(n: number): string {
  return fmtCurrency(n, 'USD', Number.isInteger(n) ? 0 : 2);
}

export function fmtNumber(n: number, fraction = 0): string {
  return nf(`n${fraction}`, { maximumFractionDigits: fraction }).format(n);
}

export function fmtCompact(n: number): string {
  return nf('k', { notation: 'compact', maximumFractionDigits: 1 }).format(n);
}

export function fmtPercent(n: number, fraction = 1): string {
  return nf(`p${fraction}`, {
    style: 'percent',
    minimumFractionDigits: fraction,
    maximumFractionDigits: fraction,
  }).format(n / 100);
}

export function fmtDate(
  iso: string,
  style: 'short' | 'medium' | 'long' | 'weekday' = 'medium',
): string {
  const d = new Date(iso.length === 10 ? `${iso}T12:00:00` : iso);
  const opts: Intl.DateTimeFormatOptions =
    style === 'short'
      ? { month: 'short', day: 'numeric' }
      : style === 'long'
        ? { year: 'numeric', month: 'long', day: 'numeric' }
        : style === 'weekday'
          ? { weekday: 'long', day: 'numeric', month: 'long' }
          : { year: 'numeric', month: 'short', day: 'numeric' };
  return new Intl.DateTimeFormat(LOCALE, opts).format(d);
}

/** Weekday on its own: "Mon" or "Monday". */
export function fmtWeekday(iso: string, style: 'short' | 'long' = 'short'): string {
  const d = new Date(iso.length === 10 ? `${iso}T12:00:00` : iso);
  return new Intl.DateTimeFormat(LOCALE, { weekday: style }).format(d);
}

export function fmtTime(iso: string): string {
  return new Intl.DateTimeFormat(LOCALE, { hour: '2-digit', minute: '2-digit' }).format(
    new Date(iso),
  );
}

export function fmtDateTime(iso: string): string {
  return `${fmtDate(iso)} · ${fmtTime(iso)}`;
}

/** Relative to the demo's "now", never to the real clock, so screenshots are stable. */
export function fmtRelative(iso: string, now: string): string {
  const diff = (new Date(now).getTime() - new Date(iso).getTime()) / 60000;
  const rtf = new Intl.RelativeTimeFormat(LOCALE, { numeric: 'auto', style: 'narrow' });
  if (Math.abs(diff) < 60) return rtf.format(-Math.round(diff), 'minute');
  if (Math.abs(diff) < 60 * 24) return rtf.format(-Math.round(diff / 60), 'hour');
  return rtf.format(-Math.round(diff / (60 * 24)), 'day');
}

/** Short elapsed time for feeds: "12 min", "1 h", "3 d". Relative to the demo's now. */
export function fmtAgo(iso: string, now: string): string {
  const mins = Math.max(0, Math.round((new Date(now).getTime() - new Date(iso).getTime()) / 60000));
  if (mins < 60) return `${mins} min`;
  if (mins < 60 * 24) return `${Math.round(mins / 60)} h`;
  return `${Math.round(mins / (60 * 24))} d`;
}

export function fmtBytes(gb: number): string {
  return `${fmtNumber(gb, gb < 10 ? 1 : 0)} GB`;
}

export type AvatarTone = 'butter' | 'coral' | 'mint' | 'green' | 'bone' | 'ink';
const TONES: AvatarTone[] = ['butter', 'coral', 'mint', 'green', 'bone', 'ink'];

/** Deterministic avatar tone for a name when the demo data does not assign one. */
export function toneFor(name: string): AvatarTone {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return TONES[h % TONES.length] ?? 'bone';
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');
}
