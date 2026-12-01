import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';

import { cx } from '@/lib/cx';
import { fmtNumber } from '@/lib/format';

import { Icon } from './Icon';

export interface PaginationProps {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
  total?: number;
  pageSize?: number;
  label?: string;
  className?: string;
}

function range(page: number, count: number): (number | '…')[] {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1);
  const set = new Set<number>([1, count, page, page - 1, page + 1]);
  if (page <= 3) [2, 3, 4].forEach((n) => set.add(n));
  if (page >= count - 2) [count - 1, count - 2, count - 3].forEach((n) => set.add(n));
  const list = [...set].filter((n) => n >= 1 && n <= count).sort((a, b) => a - b);
  const out: (number | '…')[] = [];
  list.forEach((n, i) => {
    if (i > 0 && n - (list[i - 1] ?? 0) > 1) out.push('…');
    out.push(n);
  });
  return out;
}

export function Pagination({
  page,
  pageCount,
  onChange,
  total,
  pageSize,
  label = 'Pagination',
  className,
}: PaginationProps): React.JSX.Element {
  const from = total && pageSize ? (page - 1) * pageSize + 1 : undefined;
  const to = total && pageSize ? Math.min(total, page * pageSize) : undefined;
  return (
    <nav className={cx('tg-pager', className)} aria-label={label}>
      {total !== undefined && from !== undefined && to !== undefined && (
        <span className="tg-pager__info">
          {fmtNumber(from)}–{fmtNumber(to)} of {fmtNumber(total)}
        </span>
      )}
      <button
        type="button"
        className="tg-pager__page"
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        aria-label="Previous page"
      >
        <Icon icon={IconChevronLeft} size={16} className="tg-flip-rtl" />
      </button>
      {range(page, pageCount).map((n, i) =>
        n === '…' ? (
          <span key={`e${i}`} className="tg-pager__page" aria-hidden="true">
            …
          </span>
        ) : (
          <button
            key={n}
            type="button"
            className={cx('tg-pager__page', n === page && 'is-active')}
            onClick={() => onChange(n)}
            aria-current={n === page ? 'page' : undefined}
          >
            {n}
          </button>
        ),
      )}
      <button
        type="button"
        className="tg-pager__page"
        onClick={() => onChange(page + 1)}
        disabled={page >= pageCount}
        aria-label="Next page"
      >
        <Icon icon={IconChevronRight} size={16} className="tg-flip-rtl" />
      </button>
    </nav>
  );
}
