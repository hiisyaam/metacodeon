import { useCallback, useEffect, useRef, useState } from 'react';

/** Backstop in case the exit animation never fires (a hidden tab, say). */
const EXIT_FALLBACK = 600;

export type PresenceStatus = 'open' | 'close';

export interface Presence {
  /** Open in the sense the rest of the app means: false the moment a close begins. */
  open: boolean;
  /** True while the overlay belongs in the tree, its exit included. */
  mounted: boolean;
  /** Goes on the element as `data-status`; the stylesheet plays the exit. */
  status: PresenceStatus;
  show: () => void;
  hide: () => void;
  /** The exit has ended, so the element can go. Wire it to `onAnimationEnd`. */
  exited: () => void;
}

/**
 * Presence for an overlay that animates both ways.
 *
 * React drops an element the frame its flag flips, which is why a panel with a
 * keyframed entrance leaves by disappearing: by the time the closing keyframes
 * could run there is nothing left to run them on. `hide()` only starts the exit
 * — `mounted` stays true and `status` turns to `close` for the stylesheet — and
 * the element goes when it reports the end of its own animation through
 * `exited()`. No duration is written here: the exit is as long as the stylesheet
 * says it is, reduced motion included, and the timer is only a backstop for the
 * animation that never runs because the tab was hidden. It is the contract the
 * toast region already uses, for a panel that is mounted rather than listed.
 */
export function usePresence(): Presence {
  const [open, setOpen] = useState(false);
  const [held, setHeld] = useState(false);
  const timer = useRef(0);

  const exited = useCallback(() => {
    window.clearTimeout(timer.current);
    setHeld(false);
  }, []);

  const show = useCallback(() => {
    window.clearTimeout(timer.current);
    setOpen(true);
    setHeld(true);
  }, []);

  const hide = useCallback(() => {
    window.clearTimeout(timer.current);
    setOpen(false);
    timer.current = window.setTimeout(() => setHeld(false), EXIT_FALLBACK);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return {
    open,
    mounted: open || held,
    status: open ? 'open' : 'close',
    show,
    hide,
    exited,
  };
}
