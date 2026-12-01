/*
 * A small inline trend for KPI tiles and table cells: a line that draws or bars
 * that grow, 96 by 28 by default, with no axis and a real tooltip.
 */
import { cx } from '@/lib/cx';

import { useApex } from './apex';
import { frame, tip } from './look';
import { chartColor, readTheme, type ChartIndex } from './tokens';

import type { ApexOptions } from 'apexcharts';

export interface SparkProps {
  data: number[];
  width?: number;
  height?: number;
  color?: ChartIndex;
  /** Tooltip formatter; the full figure by default. */
  format?: (v: number) => string;
  className?: string;
  label: string;
  bars?: boolean;
}

/** The gap between two spark bars, in px. */
const GAP = 2;

export function Spark({
  data,
  width = 96,
  height = 28,
  color = 1,
  format,
  className,
  label,
  bars,
}: SparkProps): React.JSX.Element {
  const build = (el: HTMLElement): ApexOptions => {
    const t = readTheme(el);
    const n = Math.max(1, data.length);
    const low = Math.min(...data);
    const range = Math.max(...data) - low || 1;
    return {
      chart: frame({ t, type: bars ? 'bar' : 'line', height, width, bare: true }),
      series: [{ name: label, data }],
      colors: [chartColor(t, color)],
      stroke: bars
        ? { width: 0 }
        : { curve: 'smooth', lineCap: 'round', width: Math.max(2, t.stroke - 0.5) },
      fill: { type: 'solid', opacity: 1 },
      plotOptions: bars
        ? {
            bar: {
              borderRadius: 2,
              borderRadiusApplication: 'around',
              columnWidth: `${Math.max(30, ((width - GAP * (n - 1)) / width) * 100).toFixed(1)}%`,
            },
          }
        : {},
      markers: { size: 0, strokeWidth: 0, hover: { size: 4 } },
      dataLabels: { enabled: false },
      legend: { show: false },
      states: { hover: { filter: { type: 'none' } }, active: { filter: { type: 'none' } } },
      /* Bars keep the shape the line has by sitting on a floating baseline
         rather than on zero: at this size the silhouette is the information. */
      yaxis: { show: false, ...(bars ? { min: Math.max(0, low - range * 0.6) } : {}) },
      tooltip: tip({ t, format, title: false, marker: false }),
    };
  };

  const host = useApex(build, [data.join(','), width, height, color, bars ? 'b' : 'l'].join('|'));

  return (
    <div
      ref={host}
      className={cx('tg-spark', className)}
      role="img"
      aria-label={label}
      style={{ width, height }}
    />
  );
}
