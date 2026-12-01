import { useEffect, type RefObject } from 'react';

/** Calls `onOutside` on pointerdown outside every ref passed. */
export function useClickOutside(
  refs: RefObject<HTMLElement | null>[],
  onOutside: () => void,
  active = true,
): void {
  useEffect(() => {
    if (!active) return;
    const handler = (e: PointerEvent): void => {
      const t = e.target as Node;
      if (refs.some((r) => r.current?.contains(t))) return;
      onOutside();
    };
    document.addEventListener('pointerdown', handler);
    return () => document.removeEventListener('pointerdown', handler);
  }, [refs, onOutside, active]);
}
