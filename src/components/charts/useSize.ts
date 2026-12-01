import { useEffect, useState, type RefObject } from 'react';

/** The element's content width, live through ResizeObserver. */
export function useWidth(ref: RefObject<HTMLElement | SVGElement | null>, fallback = 320): number {
  const [w, setW] = useState(fallback);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = (): void => {
      const width = el.getBoundingClientRect().width;
      if (width > 0) setW(Math.round(width));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return w;
}
