/*
 * Read one product axis (mode, scheme, density, island, dir, motion)
 * from the theme runtime and re-render on tg:change. Pages use this instead
 * of the customizer context, which stays a shell concern.
 */
import { useSyncExternalStore } from 'react';

import { type Axis, getAxis } from '@/lib/theme';

function subscribe(cb: () => void): () => void {
  window.addEventListener('tg:change', cb);
  return () => window.removeEventListener('tg:change', cb);
}

export function useAxis(axis: Axis): string {
  return useSyncExternalStore(
    subscribe,
    () => getAxis(axis),
    () => getAxis(axis),
  );
}
