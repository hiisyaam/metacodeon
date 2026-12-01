/*
 * The one timing JavaScript needs from the motion scale.
 *
 * A CSS transition cannot tell React when to unmount, so an overlay that fades
 * out has to hold its element for exactly as long as the stylesheet takes. This
 * mirrors `--tg-dur-1` in `tokens/_primitives.css`; scripts/check-motion.mjs
 * diffs the two so they never drift.
 */
export const OVERLAY_MS = 120;
