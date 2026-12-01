import { useSyncExternalStore } from 'react';

import { motionReduced } from '@/lib/theme';

/** The one source of truth for "should this animate": the motion axis or the OS. */
export function useReducedMotion(): boolean {
  const subscribe = (cb: () => void): (() => void) => {
    window.addEventListener('tg:change', cb);
    let mq: MediaQueryList | null = null;
    try {
      mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      mq.addEventListener('change', cb);
    } catch {
      mq = null;
    }
    return () => {
      window.removeEventListener('tg:change', cb);
      mq?.removeEventListener('change', cb);
    };
  };
  return useSyncExternalStore(subscribe, motionReduced, () => false);
}
