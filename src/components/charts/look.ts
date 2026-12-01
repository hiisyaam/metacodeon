/*
 * The Tangram chart look as ApexCharts option fragments. The signature set and
 * the catalog wrapper both build from these, so the entrance animation and the
 * floating tooltip are described once. Colors arrive as read tokens, never as
 * literals; styles/charts.css skins the library's own tooltip chrome.
 */
import { fmtNumber } from '@/lib/format';
import { motionReduced } from '@/lib/theme';

import { type ChartTheme } from './tokens';

import type { ApexOptions } from 'apexcharts';

type ApexChart = NonNullable<ApexOptions['chart']>;

export interface FrameArgs {
  t: ChartTheme;
  type: ApexChart['type'];
  height?: number;
  width?: number | string;
  /** No axes, no grid, no padding: the shapes that are all data. */
  bare?: boolean;
  stacked?: boolean;
}

/** The `chart` block: the body face, no library chrome, the product's motion. */
export function frame({ t, type, height, width = '100%', bare, stacked }: FrameArgs): ApexChart {
  const reduced = motionReduced();
  return {
    type,
    height: height ?? 260,
    width,
    fontFamily: t.fontBody,
    foreColor: t.axis,
    background: 'transparent',
    toolbar: { show: false },
    zoom: { enabled: false },
    ...(stacked ? { stacked } : {}),
    sparkline: { enabled: !!bare },
    parentHeightOffset: 0,
    /* Bars grow, lines draw, rings sweep, and `animateGradually` is what gives
       the bars their stagger. The motion axis and the OS setting both stop it. */
    animations: reduced
      ? { enabled: false }
      : {
          enabled: true,
          speed: 900,
          animateGradually: { enabled: true, delay: 60 },
          dynamicAnimation: { enabled: true, speed: 400 },
        },
  };
}

/** Tooltips print the figure in full: compact numbers are for axes. */
function exact(v: number): string {
  return fmtNumber(v, 1);
}

export interface TipArgs {
  t: ChartTheme;
  format?: (v: number) => string;
  /** Show the category over the value. */
  title?: boolean;
  /** Name each series beside its value. */
  names?: boolean;
  marker?: boolean;
}

/**
 * The hover chip. `theme: 'light'` is deliberate: it leaves Apex's dark rule
 * out of the cascade so the tooltip tokens in styles/charts.css win.
 */
export function tip({
  t,
  format = exact,
  title = true,
  names = false,
  marker = true,
}: TipArgs): ApexOptions['tooltip'] {
  return {
    enabled: true,
    theme: 'light',
    style: { fontSize: '12px', fontFamily: t.fontBody },
    x: { show: title },
    y: {
      formatter: (v) => (typeof v === 'number' ? format(v) : String(v)),
      ...(names ? {} : { title: { formatter: () => '' } }),
    },
    marker: { show: marker },
  };
}
