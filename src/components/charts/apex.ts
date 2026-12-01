/*
 * One ApexCharts host for every chart in the product. The library is imported
 * dynamically, so it never reaches the initial bundle; a chart mounts once per
 * element, rebuilds its options on `tg:change` (theme, scheme, density, motion)
 * and starts over when its data signature changes.
 */
import { useEffect, useRef } from 'react';

import type { ApexOptions } from 'apexcharts';

export interface ApexInstance {
  render: () => Promise<void>;
  updateOptions: (o: ApexOptions, redraw?: boolean, animate?: boolean) => Promise<void>;
  destroy: () => void;
}
type ApexCtor = new (el: HTMLElement, opts: ApexOptions) => ApexInstance;

let apexP: Promise<ApexCtor> | null = null;

/** The only place apexcharts is imported. Resolves to the constructor. */
export function loadApex(): Promise<ApexCtor> {
  apexP ??= import('apexcharts').then((m) => (m.default ?? m) as unknown as ApexCtor);
  return apexP;
}

/*
 * A chart that will not draw is a mistake in its options, not a runtime
 * condition to swallow: say so, and let the route smoke pass fail on it.
 */
function report(el: HTMLElement | null, err: unknown): void {
  const what = el?.getAttribute('aria-label') ?? el?.parentElement?.getAttribute('aria-label');
  console.error(`[tangram] the chart "${what ?? 'unlabelled'}" failed to render`, err);
}

/*
 * ApexCharts puts tabindex="0" on its own <svg> and on every legend entry, and
 * neither answers a key: they are tab stops that do nothing, inside a host that
 * is announced as one image (role="img"). An image's content is presentational,
 * so a focusable descendant contradicts the role (WCAG 4.1.2), and for a
 * keyboard the chart pages were a run of dead stops.
 *
 * The attribute is removed rather than set to -1. A negative tabindex still
 * leaves the node programmatically focusable, which is the same contradiction
 * one step quieter; with no attribute at all neither an <svg> nor a <div> is
 * focusable by any route. The observer re-seals what the library rebuilds on a
 * re-theme or a data change, and settles at once because after the first pass
 * there is nothing left to match.
 */
function seal(el: HTMLElement): void {
  for (const node of el.querySelectorAll('[tabindex]')) node.removeAttribute('tabindex');
}

function watch(el: HTMLElement): MutationObserver {
  const mo = new MutationObserver(() => seal(el));
  mo.observe(el, { childList: true, subtree: true });
  return mo;
}

/**
 * Mounts a chart into the element this returns. `build` runs for the first
 * render and again on every axis change; a new `signature` throws the chart
 * away and draws the new data from scratch, which also replays the entrance.
 */
export function useApex(
  build: (el: HTMLElement) => ApexOptions,
  signature = '',
): React.RefObject<HTMLDivElement | null> {
  const host = useRef<HTMLDivElement>(null);
  const inst = useRef<ApexInstance | null>(null);
  const buildRef = useRef(build);
  buildRef.current = build;
  const sig = useRef(signature);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let alive = true;
    const mount = (): void => {
      void loadApex()
        .then((Apex) => {
          if (!alive || !host.current || inst.current) return;
          const chart = new Apex(host.current, buildRef.current(host.current));
          inst.current = chart;
          return chart.render().then(() => {
            if (host.current) seal(host.current);
          });
        })
        .catch((err: unknown) => report(host.current, err));
    };
    mount();
    const mo = watch(el);
    /* Re-theme with style options only. Sending `series` or `labels` again makes
       Apex re-parse the data, which throws for the non-axis types. If an update
       still fails, rebuild the chart from scratch rather than leave it stale. */
    const retheme = (): void => {
      const node = host.current;
      const chart = inst.current;
      if (!chart || !node) return;
      const next = buildRef.current(node);
      delete next.series;
      delete next.labels;
      chart.updateOptions(next, false, true).catch(() => {
        chart.destroy();
        inst.current = null;
        mount();
      });
    };
    window.addEventListener('tg:change', retheme);
    return () => {
      alive = false;
      mo.disconnect();
      window.removeEventListener('tg:change', retheme);
      inst.current?.destroy();
      inst.current = null;
    };
    // Mounted once per element by design; data changes come through `signature`.
  }, []);

  useEffect(() => {
    if (sig.current === signature) return;
    sig.current = signature;
    if (!inst.current) return;
    inst.current.destroy();
    inst.current = null;
    let alive = true;
    void loadApex()
      .then((Apex) => {
        if (!alive || !host.current || inst.current) return;
        const chart = new Apex(host.current, buildRef.current(host.current));
        inst.current = chart;
        return chart.render().then(() => {
          if (host.current) seal(host.current);
        });
      })
      .catch((err: unknown) => report(host.current, err));
    return () => {
      alive = false;
    };
  }, [signature]);

  return host;
}
