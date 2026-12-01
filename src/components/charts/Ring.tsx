/*
 * A progress ring that sweeps to its value once, with the number in Bricolage
 * at the center. Two slices of a donut: the value in its tone, the remainder in
 * the track color. A donut rather than a radial bar because its thickness is
 * exactly the share of the radius `stroke` asks for. The center sits over the
 * chart as markup, so a page can pass a styled numeral and not just a string.
 */
import { cx } from '@/lib/cx';

import { useApex } from './apex';
import { frame } from './look';
import { readTheme, type ChartTheme } from './tokens';

import type { ApexOptions } from 'apexcharts';

export type RingTone = 'primary' | 'bad' | 'accent' | 'good' | 'ink';

export interface RingProps {
  value: number;
  size?: number;
  stroke?: number;
  /** Center content; defaults to the percentage. */
  center?: React.ReactNode;
  tone?: RingTone;
  label: string;
  className?: string;
}

function toneColor(t: ChartTheme, tone: RingTone): string {
  if (tone === 'bad') return t.bad;
  if (tone === 'accent') return t.accent;
  if (tone === 'good') return t.good;
  if (tone === 'ink') return t.ink;
  return t.primary;
}

export function Ring({
  value,
  size = 96,
  stroke = 14,
  center,
  tone = 'primary',
  label,
  className,
}: RingProps): React.JSX.Element {
  const pct = Math.max(0, Math.min(100, value));

  const build = (el: HTMLElement): ApexOptions => {
    const t = readTheme(el);
    return {
      chart: frame({ t, type: 'donut', height: size, width: size, bare: true }),
      series: [pct, 100 - pct],
      labels: [label, label],
      colors: [toneColor(t, tone), t.track],
      /* The hollow leaves the ring `stroke` px thick, as a share of the radius:
         what is left when both sides of the ring are taken off the diameter. */
      plotOptions: {
        pie: {
          expandOnClick: false,
          donut: {
            size: `${(((size - stroke * 2) / size) * 100).toFixed(1)}%`,
            labels: { show: false },
          },
        },
      },
      stroke: { width: 0 },
      fill: { type: 'solid', opacity: 1 },
      dataLabels: { enabled: false },
      legend: { show: false },
      states: { hover: { filter: { type: 'none' } }, active: { filter: { type: 'none' } } },
      tooltip: { enabled: false },
    };
  };

  const host = useApex(build, [pct, size, stroke, tone].join('|'));

  return (
    <div
      className={cx('tg-gauge', className)}
      style={{ width: size, height: size }}
      role="img"
      aria-label={`${label}: ${Math.round(pct)}%`}
    >
      <div ref={host} className="tg-gauge__chart" />
      <span className="tg-gauge__value" style={{ fontSize: Math.round(size * 0.21) }}>
        {center ?? `${Math.round(pct)}%`}
      </span>
    </div>
  );
}
