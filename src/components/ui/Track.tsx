import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cx } from '@/lib/cx';

export interface TrackProps {
  value: number;
  max?: number;
  tone?: 'primary' | 'bad' | 'ink' | 'accent' | 'good';
  size?: 'thin' | 'md' | 'fat';
  label: string;
  /** Grow from zero on mount. */
  animate?: boolean;
  className?: string;
}

/** A pill track with a filled bar; the fill grows from the start edge on mount. */
export function Track({
  value,
  max = 100,
  tone = 'primary',
  size = 'md',
  label,
  animate = true,
  className,
}: TrackProps): React.JSX.Element {
  const still = useReducedMotion();
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div
      className={cx('tg-track', size !== 'md' && `tg-track--${size}`, className)}
      role="progressbar"
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <i
        className={cx(
          'tg-track__fill',
          tone !== 'primary' && `tg-track__fill--${tone}`,
          animate && 'tg-fill',
          still && 'is-still',
        )}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
