/*
 * Counts once on mount with requestAnimationFrame, honors reduced motion by
 * rendering the final value, and never re-counts on re-render: the animation is
 * keyed to the mount, not to the value.
 */
import { useEffect, useRef, useState } from 'react';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import { fmtNumber } from '@/lib/format';

export interface CountUpProps {
  value: number;
  /** Formats the current value; defaults to a grouped number with the value's decimals. */
  format?: (v: number) => string;
  duration?: number;
  className?: string;
  prefix?: string;
  suffix?: string;
}

function readDuration(): number {
  const raw = getComputedStyle(document.documentElement).getPropertyValue('--tg-count-dur').trim();
  const n = parseFloat(raw);
  return Number.isFinite(n) ? (raw.endsWith('ms') ? n : n * 1000) : 1300;
}

export function CountUp({
  value,
  format,
  duration,
  className,
  prefix = '',
  suffix = '',
}: CountUpProps): React.JSX.Element {
  const still = useReducedMotion();
  const decimals = Number.isInteger(value) ? 0 : (String(value).split('.')[1]?.length ?? 0);
  const fmt = format ?? ((v: number) => fmtNumber(v, decimals));
  const [shown, setShown] = useState(() => (still ? value : 0));
  const done = useRef(still);

  useEffect(() => {
    if (done.current) return;
    done.current = true;
    const total = duration ?? readDuration();
    const t0 = performance.now();
    let raf = 0;
    const ease = (t: number): number => 1 - Math.pow(1 - t, 3);
    const step = (now: number): void => {
      const p = Math.min(1, (now - t0) / total);
      const v = value * ease(p);
      setShown(decimals === 0 ? Math.round(v) : Number(v.toFixed(decimals)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // Mount-only by design: the count runs once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const current = done.current && !still ? shown : still ? value : shown;
  // A bare <span> may not carry aria-label (ARIA forbids it on a role-less
  // generic, and screen readers ignore it), so the final figure is real text
  // that is visually hidden, and the ticking digits are the decoration.
  return (
    <span className={className}>
      <span className="sr-only">{`${prefix}${fmt(value)}${suffix}`}</span>
      <span aria-hidden="true">
        {prefix}
        {fmt(current)}
        {suffix}
      </span>
    </span>
  );
}
