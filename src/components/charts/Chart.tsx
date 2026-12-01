/*
 * ApexCharts behind one typed wrapper: the catalog of shapes a report page
 * needs, all on the same palette and motion as the signature set. Options are
 * built from the --tg-chart-* tokens read off the element, so a chart on a
 * colored tile takes that tile's colors and re-themes on tg:change.
 */
import { fmtNumber } from '@/lib/format';

import { useApex } from './apex';
import { frame, tip } from './look';
import { chartColor, compact, mix, readTheme } from './tokens';

import type { ApexOptions } from 'apexcharts';

export type ChartType =
  | 'area'
  | 'line'
  | 'bar'
  | 'column'
  | 'donut'
  | 'pie'
  | 'radialBar'
  | 'polarArea'
  | 'heatmap'
  | 'radar'
  | 'treemap'
  | 'candlestick'
  | 'scatter';

export interface ChartProps {
  type: ChartType;
  series: ApexOptions['series'];
  categories?: string[];
  labels?: string[];
  height?: number;
  /** Force one color: a chart index (1 to 6). */
  color?: 1 | 2 | 3 | 4 | 5 | 6;
  stacked?: boolean;
  sparkline?: boolean;
  legend?: boolean;
  tooltip?: boolean;
  horizontal?: boolean;
  /** Print each value beside its mark. */
  values?: boolean;
  /** Paint the unfilled remainder of a bar in the track color. */
  track?: boolean;
  unit?: string;
  centerLabel?: string;
  centerValue?: string;
  curve?: 'smooth' | 'straight' | 'stepline';
  className?: string;
  label: string;
}

/** The largest number anywhere in a series, whatever shape the series takes. */
function seriesPeak(series: ApexOptions['series']): number {
  let peak = 0;
  const visit = (v: unknown): void => {
    if (typeof v === 'number') {
      if (Number.isFinite(v) && v > peak) peak = v;
      return;
    }
    if (Array.isArray(v)) {
      v.forEach(visit);
      return;
    }
    if (v && typeof v === 'object') {
      const o = v as { y?: unknown; data?: unknown };
      if ('y' in o) visit(o.y);
      if ('data' in o) visit(o.data);
    }
  };
  visit(series);
  return peak;
}

/** Bands of one color scale, light to dark, for the heatmap. */
const HEAT_BANDS = 5;

function build(p: ChartProps, el: HTMLElement): ApexOptions {
  const t = readTheme(el);
  const isBar = p.type === 'bar' || p.type === 'column';
  const isRound =
    p.type === 'donut' || p.type === 'pie' || p.type === 'polarArea' || p.type === 'radialBar';
  const isRadar = p.type === 'radar';
  const colors = p.color ? [chartColor(t, p.color)] : t.palette;
  const unit = p.unit ?? '';
  const peak = seriesPeak(p.series);
  const marks = p.categories?.length ?? 0;
  const fmt = (v: number): string => `${compact(v)}${unit}`;
  const opts: ApexOptions = {
    chart: frame({
      t,
      type: p.type === 'column' ? 'bar' : p.type,
      height: p.height,
      bare: p.sparkline,
      stacked: p.stacked,
    }),
    colors,
    theme: { mode: t.dark ? 'dark' : 'light' },
    stroke: {
      width:
        p.type === 'area' || p.type === 'line' || p.type === 'radar'
          ? t.stroke
          : isBar
            ? 0
            : isRound
              ? 3
              : 2,
      curve: p.curve ?? 'smooth',
      lineCap: 'round',
      ...(isRound ? { colors: [t.surface] } : {}),
    },
    fill: { type: 'solid', opacity: p.type === 'area' ? 0.16 : 1 },
    dataLabels: {
      enabled: !!p.values,
      formatter: (v) => (typeof v === 'number' ? fmt(v) : String(v)),
      style: { fontSize: '12px', fontWeight: 700, fontFamily: t.fontBody, colors: [t.ink] },
      background: { enabled: false },
      dropShadow: { enabled: false },
      /* A value sits over its column and past the end of its row; the grid
         padding below leaves the room a row's value needs. */
      offsetY: isBar && !p.horizontal ? -18 : 0,
      offsetX: isBar && p.horizontal ? 20 : 0,
    },
    grid: {
      /* A radar carries its own rings; the cartesian grid behind it would draw
         lines across the tile. */
      show: !p.sparkline && !isRound && !isRadar,
      borderColor: t.grid,
      strokeDashArray: 0,
      xaxis: { lines: { show: false } },
      yaxis: { lines: { show: !p.horizontal } },
      padding: {
        left: 6,
        right: p.values && p.horizontal ? 38 : 6,
        top: p.values && !p.horizontal ? 12 : 0,
        bottom: 0,
      },
    },
    legend: {
      show: !!p.legend,
      position: 'bottom',
      horizontalAlign: 'left',
      fontSize: '12px',
      fontWeight: 600,
      labels: { colors: t.ink2 },
      markers: { size: 6, shape: 'circle', strokeWidth: 0 },
      itemMargin: { horizontal: 10, vertical: 4 },
    },
    tooltip: {
      /* Axes and data labels are compact; the tooltip prints the figure. */
      ...tip({ t, format: (v) => `${fmtNumber(v, 1)}${unit}`, names: true }),
      enabled: p.tooltip !== false,
    },
    xaxis: {
      /* Only when the page has them: `categories: undefined` overwrites the
         library's own default and makes every round type throw. */
      ...(p.categories ? { categories: p.categories } : {}),
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: { fontSize: '11px', fontWeight: 600, colors: t.axis },
        /* Set only where it is wanted: an undefined formatter replaces the
           library's own and throws when a type calls it (radar does). */
        ...(p.horizontal ? { formatter: (v: string) => fmt(Number(v)) } : {}),
      },
      crosshairs: { show: false },
      tooltip: { enabled: false },
    },
    yaxis: {
      /* The radar prints its scale down the middle of the shape, over the data:
         the rings and the tooltip carry it instead. */
      show: !isRadar,
      labels: {
        style: { fontSize: '11px', fontWeight: 600, colors: [t.axis] },
        /* A categorical axis (a heatmap's rows) hands the formatter a string,
           and a number formatter would print NaN over every row. */
        formatter: (v: number) =>
          typeof v === 'number' && Number.isFinite(v)
            ? p.horizontal
              ? String(v)
              : fmt(v)
            : String(v ?? ''),
      },
      tickAmount: (p.height ?? 260) < 220 ? 3 : 4,
      /* Left to itself a radar scales to twice the data, which draws the shape
         at half size. */
      ...(isRadar && peak > 0 ? { min: 0, max: Math.ceil(peak * 1.05) } : {}),
      /* A row's value prints past the end of its bar, and a bar that nearly
         reaches the scale's end left it no room: the library pulls the value
         back over the bar. The scale reaches a fifth past the longest bar. */
      ...(isBar && p.horizontal && p.values && peak > 0 ? { min: 0, max: peak * 1.2 } : {}),
    },
    plotOptions: {
      bar: {
        horizontal: !!p.horizontal,
        borderRadius: 8,
        borderRadiusApplication: 'end',
        columnWidth: '55%',
        barHeight: '55%',
        dataLabels: { position: 'top' },
        ...(p.track ? { colors: { backgroundBarColors: [t.track], backgroundBarRadius: 8 } } : {}),
      },
      pie: {
        expandOnClick: false,
        donut: {
          size: '72%',
          labels: {
            show: Boolean(p.centerLabel) || Boolean(p.centerValue),
            /* The value sits 16px lower than its offset when a name shows, so
               at 18 and -8 the two lines overlapped by 8px. These part them
               about evenly around the middle of the hole. */
            name: {
              show: !!p.centerLabel,
              fontSize: '12px',
              fontWeight: 600,
              color: t.ink2,
              offsetY: 22,
            },
            value: {
              show: !!p.centerValue,
              fontSize: '26px',
              fontWeight: 800,
              fontFamily: t.fontDisplay,
              color: t.ink,
              offsetY: -14,
              formatter: () => p.centerValue ?? '',
            },
            total: {
              show: !!(p.centerLabel && p.centerValue),
              label: p.centerLabel,
              fontSize: '12px',
              fontWeight: 600,
              color: t.ink2,
              formatter: () => p.centerValue ?? '',
            },
          },
        },
      },
      radialBar: {
        hollow: { size: '58%' },
        track: { background: t.track, strokeWidth: '100%', margin: 4 },
        dataLabels: {
          name: {
            show: !!p.centerLabel,
            fontSize: '12px',
            fontWeight: 600,
            color: t.ink2,
            offsetY: 18,
          },
          value: {
            show: true,
            fontSize: '24px',
            fontWeight: 800,
            fontFamily: t.fontDisplay,
            color: t.ink,
            offsetY: -6,
            formatter: (v: number) => `${Math.round(v)}%`,
          },
        },
      },
      polarArea: {
        rings: { strokeWidth: 1, strokeColor: t.grid },
        spokes: { strokeWidth: 1, connectorColors: t.grid },
      },
      heatmap: {
        radius: 6,
        /* One scale from bone 2 to the lead color, in bands over the data's own
           range: shading each row's own color would give the grid a rainbow. */
        enableShades: false,
        useFillColorAsStroke: false,
        colorScale: {
          ranges: Array.from({ length: HEAT_BANDS }, (_, i) => {
            const step = (peak || HEAT_BANDS) / HEAT_BANDS;
            return {
              from: i * step,
              to: (i + 1) * step,
              color: mix(t.surface2, chartColor(t, 1), (i + 1) / HEAT_BANDS),
            };
          }),
        },
      },
      treemap: { distributed: true, enableShades: false },
      radar: {
        polygons: {
          strokeColors: t.grid,
          connectorColors: t.grid,
          fill: { colors: ['transparent'] },
        },
      },
      candlestick: {
        colors: { upward: t.palette[0] ?? '', downward: t.palette[1] ?? '' },
        wick: { useFillColor: true },
      },
    },
    /* At phone width (the library compares the window, below the breakpoint)
       an hour or a day per label turned the axis into a rotated pile, and
       column values ran into each other. The axis keeps six upright labels and
       the values drop a size; past ten columns there is no size that fits, so
       the values go and the tooltip carries them. */
    responsive: [
      {
        breakpoint: 761,
        options: {
          ...(marks > 8 && !isBar
            ? { xaxis: { tickAmount: 6, labels: { rotate: 0, hideOverlappingLabels: true } } }
            : {}),
          ...(p.values
            ? marks > 10 && !p.horizontal
              ? { dataLabels: { enabled: false }, grid: { padding: { top: 0 } } }
              : { dataLabels: { style: { fontSize: '10px' } } }
            : {}),
        },
      },
    ],
    states: { hover: { filter: { type: 'none' } }, active: { filter: { type: 'none' } } },
    /* Same trap as `categories` above: an explicit undefined here throws on
       every axis type, which is how a bar chart ends up drawing nothing. */
    ...(p.labels ? { labels: p.labels } : {}),
    series: p.series,
    markers: { size: p.type === 'scatter' ? 6 : 0, strokeWidth: 0, hover: { size: 6 } },
  };
  return opts;
}

export function Chart(props: ChartProps): React.JSX.Element {
  const host = useApex(
    (el) => build(props, el),
    JSON.stringify([props.type, props.series, props.labels, props.categories]),
  );

  return (
    <div
      ref={host}
      className={props.className}
      role="img"
      aria-label={props.label}
      style={{ minHeight: props.height ?? 260 }}
    />
  );
}
