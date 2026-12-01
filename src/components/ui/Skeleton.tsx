import { cx } from '@/lib/cx';

export interface SkeletonProps {
  width?: number | string;
  height?: number | string;
  circle?: boolean;
  block?: boolean;
  className?: string;
}

/** A still bone-200 shape. Nothing shimmers: loading states are quiet blocks. */
export function Skeleton({
  width = '100%',
  height = 14,
  circle,
  block,
  className,
}: SkeletonProps): React.JSX.Element {
  return (
    <span
      className={cx('tg-skel', circle && 'tg-skel--circle', block && 'tg-skel--block', className)}
      style={{ width, height }}
      aria-hidden="true"
    />
  );
}

export function SkeletonRows({ rows = 4 }: { rows?: number }): React.JSX.Element {
  return (
    // role="status" and not a bare div: aria-label needs a role to land on, and
    // a placeholder block is exactly the live region that says "still loading".
    // The shapes inside are already aria-hidden, so the label is all it says.
    <div className="tg-stack" role="status" aria-busy="true" aria-label="Loading">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="tg-row" style={{ gap: 12 }}>
          <Skeleton width={30} height={30} circle />
          <Skeleton width={`${55 - (i % 3) * 10}%`} />
          <Skeleton width={60} height={24} />
        </div>
      ))}
    </div>
  );
}
