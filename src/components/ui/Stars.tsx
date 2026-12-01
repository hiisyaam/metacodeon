import { IconStar, IconStarFilled } from '@tabler/icons-react';

import { cx } from '@/lib/cx';

import { Icon } from './Icon';

/** Five stars, the filled ones in the accent. Always paired with the number for screen readers. */
export function Stars({
  value,
  size = 14,
  className,
}: {
  value: number;
  size?: number;
  className?: string;
}): React.JSX.Element {
  return (
    <span
      className={cx('inline-flex items-center gap-0.5', className)}
      role="img"
      aria-label={`${value} out of 5`}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <Icon
          key={n}
          icon={n <= Math.round(value) ? IconStarFilled : IconStar}
          size={size}
          className={n <= Math.round(value) ? 'text-accent' : 'text-ink-3'}
        />
      ))}
    </span>
  );
}
