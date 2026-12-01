/*
 * The hero bars: one rounded column per period, growing from the baseline with
 * the stagger, a value over every bar and an optional dashed marker splitting
 * two periods. The current period is coral; a past period is the ink mixed into
 * the tile. ApexCharts draws the bars, so every one has a real hover and
 * tooltip; the marker is markup over the plot, placed by percentage.
 */
import { useRef } from 'react';

import { cx } from '@/lib/cx';

import { useApex } from './apex';
import { frame, tip } from './look';
import { chartColor, compact, mix, readTheme } from './tokens';
import { useWidth } from './useSize';

import type { ApexOptions } from 'apexcharts';

export interface Bar {
  label: string;
  value: number;
  /** The current period bar, drawn in chart-2 (coral). */
  current?: boolean;
  /** A past period bar, mixed into the tile. */
  muted?: boolean;
}

export interface BarsProps {
  data: Bar[];
  height?: number;
  max?: number;
  /** Index before which a dashed marker is drawn, with labels on both sides. */
  marker?: { before: number; leftLabel: string; rightLabel: string };
  format?: (v: number) => string;
  className?: string;
  label: string;
}

/** The gap the concept draws between two bars, in px. */
const GAP = 10;
/** How far a past-period bar is mixed into the tile it sits on. */
const MUTED = 0.55;
/** Height of the period label row under the bars, in px. */
const AXIS = 22;
/** Room over the bars for the marker's two labels, in px. */
const HEAD = 26;

let pen: CanvasRenderingContext2D | null = null;

/** The drawn width of a label in px, in the font it will be set in. */
function measure(text: string, font: string): number {
  pen ??= document.createElement('canvas').getContext('2d');
  if (!pen) return text.length * 7;
  pen.font = font;
  return pen.measureText(text).width;
}

export function Bars({
  data,
  height = 150,
  max,
  marker,
  format = compact,
  className,
  label,
}: BarsProps): React.JSX.Element {
  const box = useRef<HTMLDivElement>(null);
  const width = useWidth(box, 420);
  const n = Math.max(1, data.length);
  const slot = width / n;
  /* The period labels are markup under the plot, so the plot itself is drawn
     bare: the library's axis chrome would eat half the height of a 150px tile. */
  const plot = height - AXIS;
  /* On a narrow tile a period label is wider than its slot: every second or
     third one is shown, rather than all of them wrapped into a stack. */
  const face =
    getComputedStyle(document.documentElement).getPropertyValue('--tg-font-body') || 'sans-serif';
  const widest = Math.max(0, ...data.map((d) => measure(d.label, `600 11px ${face}`)));
  const every = Math.max(1, Math.ceil((widest + 6) / slot));

  const build = (el: HTMLElement): ApexOptions => {
    const t = readTheme(el);
    const ink = chartColor(t, 4);
    const values = data.map((d) => d.value);
    const peak = max ?? Math.max(...values, 1) * 1.12;
    /* A value wider than its slot runs into the next bar's. When the widest
       one does not fit, none are printed, and the tooltip gives the figure. */
    const fits =
      Math.max(...values.map((v) => measure(format(v), `700 11.5px ${t.fontBody}`))) <= slot - 2;
    return {
      chart: frame({ t, type: 'bar', height: plot, bare: true }),
      series: [{ name: label, data: values }],
      colors: data.map((d) =>
        d.current ? chartColor(t, 2) : d.muted ? mix(ink, t.surface, MUTED) : ink,
      ),
      plotOptions: {
        bar: {
          distributed: true,
          borderRadius: Math.max(2, Math.min(10, (slot - GAP) / 2)),
          borderRadiusApplication: 'around',
          /* A percentage of the slot, so the gap between two bars stays at GAP
             px however many periods the page hands over. */
          columnWidth: `${Math.max(40, Math.min(96, ((width - GAP * (n - 1)) / width) * 100)).toFixed(1)}%`,
          dataLabels: { position: 'top' },
        },
      },
      fill: { type: 'solid', opacity: 1 },
      dataLabels: {
        enabled: fits,
        offsetY: -16,
        formatter: (v) => (typeof v === 'number' ? format(v) : String(v)),
        style: {
          fontSize: '11.5px',
          fontWeight: 700,
          fontFamily: t.fontBody,
          colors: data.map(() => t.ink),
        },
        background: { enabled: false },
        dropShadow: { enabled: false },
      },
      /* Room above the tallest bar for its value, and for the marker's two
         labels over that. */
      grid: {
        show: false,
        padding: { top: marker ? HEAD : fits ? 18 : 4, right: 0, bottom: 0, left: 0 },
      },
      legend: { show: false },
      states: { hover: { filter: { type: 'none' } }, active: { filter: { type: 'none' } } },
      xaxis: {
        categories: data.map((d) => d.label),
        axisBorder: { show: false },
        axisTicks: { show: false },
        crosshairs: { show: false },
        tooltip: { enabled: false },
        /* Drawn as markup under the plot: see the row below. */
        labels: { show: false },
      },
      yaxis: { show: false, min: 0, max: peak },
      /* One series, and the chip already names the period: no marker dot. */
      tooltip: tip({ t, format, marker: false }),
    };
  };

  const sig = [
    data.map((d) => `${d.label}:${d.value}${d.current ? 'c' : ''}${d.muted ? 'm' : ''}`).join(','),
    max ?? '',
    marker ? `${marker.before}${marker.leftLabel}${marker.rightLabel}` : '',
    /* Coarse steps only: a resize re-measures, but the chart is not rebuilt for
       every frame of a drag. */
    Math.round(width / 60),
  ].join('|');
  const host = useApex(build, sig);

  return (
    <div ref={box} className={cx('w-full', className)}>
      <div className="tg-bars">
        <div ref={host} role="img" aria-label={label} style={{ minHeight: plot }} />
        {marker ? (
          /* The boundary between two slots is a fraction of the plot, and the
             plot is exactly as wide as this box: a percentage puts the marker
             in the middle of the gap at every width, with nothing to re-measure
             when the tile is resized. */
          <div
            className="tg-bars__split"
            style={{ left: `${((marker.before / n) * 100).toFixed(4)}%`, top: HEAD }}
            aria-hidden="true"
          >
            <span className="tg-bars__period tg-bars__period--left">{marker.leftLabel}</span>
            <span className="tg-bars__period tg-bars__period--right">{marker.rightLabel}</span>
          </div>
        ) : null}
      </div>
      <div className="tg-axis tg-axis--slots" style={{ height: AXIS }}>
        {data.map((d, i) => (
          <span key={`${d.label}-${i}`}>{i % every === 0 ? d.label : ''}</span>
        ))}
      </div>
    </div>
  );
}
