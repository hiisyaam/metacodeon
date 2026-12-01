/*
 * Mirrors the <html> attribute contract into React through useSyncExternalStore,
 * re-syncing on `tg:change`. The customizer drawer and the shell are the only
 * consumers of the setters; pages never import this.
 */
import { useCallback, useMemo, useSyncExternalStore } from 'react';

import * as theme from '@/lib/theme';
import { type Axis, type Snapshot } from '@/lib/theme';

import { CustomizerCtx, type CustomizerValue } from './customizerStore';

let cached: Snapshot = theme.snapshot();

function subscribe(cb: () => void): () => void {
  const handler = (): void => {
    cached = theme.snapshot();
    cb();
  };
  window.addEventListener('tg:change', handler);
  return () => window.removeEventListener('tg:change', handler);
}

const getSnapshot = (): Snapshot => cached;

export function CustomizerProvider({ children }: { children: React.ReactNode }): React.JSX.Element {
  const state = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  const set = useCallback((axis: Axis, value: string) => theme.set(axis, value), []);
  const reset = useCallback(() => theme.reset(), []);
  const value = useMemo<CustomizerValue>(() => ({ state, set, reset }), [state, set, reset]);
  return <CustomizerCtx.Provider value={value}>{children}</CustomizerCtx.Provider>;
}
