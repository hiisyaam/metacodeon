/*
 * Sets pathLength and animates stroke-dashoffset on mount for SVG paths. The
 * path is complete on the first frame under reduced motion.
 */
import { type ComponentPropsWithoutRef } from 'react';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cx } from '@/lib/cx';

export interface DrawProps extends ComponentPropsWithoutRef<'path'> {
  d: string;
}

export function Draw({ d, className, ...rest }: DrawProps): React.JSX.Element {
  const still = useReducedMotion();
  return (
    <path
      d={d}
      pathLength={1}
      className={cx('tg-draw', still && 'is-still', className)}
      {...rest}
    />
  );
}
