/*
 * The signature line: a smooth stroke that draws itself on mount, a soft area
 * under it, a coral dot on the last point and an optional dashed series for the
 * period before. ApexCharts draws it, so the line reads values on hover.
 */
import { cx } from '@/lib/cx';

import { useApex } from './apex';
import { frame, tip } from './look';
import { chartColor, readTheme, type ChartIndex } from './tokens';

import type { ApexOptions } from 'apexcharts';

export interface LineProps {
  data: number[];
  height?: number;
  max?: number;
  min?: number;
  area?: boolean;
  dot?: boolean;
  /** Axis labels, spread evenly across the series: usually three. */
  labels?: string[];
  /** Second series drawn in chart-5 as a dashed line, for comparisons. */
  compare?: number[];
  /** Tooltip formatter; the full figure by default. */
  format?: (v: number) => string;
  className?: string;
  label: string;
  /** Series color as a chart index (1 to 6). */
  color?: ChartIndex;
}

/** The area under the lead series, as flat as the rest of the product. */
const AREA = 0.16;
/** Height of the axis label row under the chart, in px. */
const AXIS = 18;

export function Line({
  data,
  height = 92,
  max,
  min = 0,
  area = true,
  dot = true,
  labels,
  compare,
  format,
  className,
  label,
  color = 1,
}: LineProps): React.JSX.Element {
  /* The axis row sits under the chart, so it comes out of the height the page
     asked for rather than being added to it. */
  const plot = labels?.length ? height - AXIS : height;

  const build = (el: HTMLElement): ApexOptions => {
    const t = readTheme(el);
    const n = data.length;
    const peak = max ?? Math.max(...data, ...(compare ?? []), 1) * 1.1;
    return {
      chart: frame({ t, type: area ? 'area' : 'line', height: plot, bare: true }),
      series: compare
        ? [
            { name: label, data },
            { name: label, data: compare },
          ]
        : [{ name: label, data }],
      colors: [chartColor(t, color), chartColor(t, 5)],
      stroke: {
        curve: 'smooth',
        lineCap: 'round',
        width: compare ? [t.stroke, 2] : t.stroke,
        dashArray: compare ? [0, 5] : 0,
      },
      fill: { type: 'solid', opacity: compare ? [area ? AREA : 0, 0] : area ? AREA : 0 },
      markers: {
        size: 0,
        strokeWidth: 0,
        hover: { size: 6 },
        discrete: dot
          ? [
              {
                seriesIndex: 0,
                dataPointIndex: n - 1,
                fillColor: chartColor(t, 2),
                strokeColor: t.surface,
                size: 6,
              },
            ]
          : [],
      },
      dataLabels: { enabled: false },
      legend: { show: false },
      /* Enough room for the round cap at the peak and the end dot at the edge. */
      grid: { show: false, padding: { top: 4, right: 7, bottom: 0, left: 6 } },
      states: { hover: { filter: { type: 'none' } }, active: { filter: { type: 'none' } } },
      xaxis: {
        axisBorder: { show: false },
        axisTicks: { show: false },
        crosshairs: { show: false },
        tooltip: { enabled: false },
        /* The axis labels are markup under the chart: three of them, anchored
           to the ends and the middle, which is not a shape a category axis
           makes. See the row below. */
        labels: { show: false },
      },
      yaxis: { show: false, min, max: peak },
      tooltip: tip({ t, format, title: false }),
    };
  };

  const sig = [data.join(','), compare?.join(',') ?? '', area, dot, min, max ?? '', plot].join('|');
  const host = useApex(build, sig);

  return (
    <div className={cx('w-full', className)}>
      <div ref={host} role="img" aria-label={label} style={{ minHeight: plot }} />
      {labels?.length ? (
        <div className="tg-axis">
          {labels.map((l, i) => (
            <span key={`${l}-${i}`}>{l}</span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
