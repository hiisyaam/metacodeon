import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';

import { cx } from '@/lib/cx';
import { LOCALE } from '@/lib/format';

import { Icon } from './Icon';

export interface MiniCalendarProps {
  /** "YYYY-MM" */
  month: string;
  /** "YYYY-MM-DD" */
  today?: string;
  /** day of month → tone */
  events?: Record<number, 'bad' | 'warn'>;
  onPrev?: () => void;
  onNext?: () => void;
  onPick?: (iso: string) => void;
  selected?: string;
  title?: React.ReactNode;
  className?: string;
}

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

/** A month grid, Monday first, with today in the primary color and event dots. */
export function MiniCalendar({
  month,
  today,
  events = {},
  onPrev,
  onNext,
  onPick,
  selected,
  title,
  className,
}: MiniCalendarProps): React.JSX.Element {
  const [y, m] = month.split('-').map(Number) as [number, number];
  const first = new Date(y, m - 1, 1);
  const lead = (first.getDay() + 6) % 7;
  const days = new Date(y, m, 0).getDate();
  const prevDays = new Date(y, m - 1, 0).getDate();
  const cells: { n: number; iso?: string; muted: boolean }[] = [];
  for (let i = lead - 1; i >= 0; i--) cells.push({ n: prevDays - i, muted: true });
  for (let d = 1; d <= days; d++)
    cells.push({ n: d, iso: `${month}-${String(d).padStart(2, '0')}`, muted: false });
  const rest = (7 - (cells.length % 7)) % 7;
  for (let i = 1; i <= rest; i++) cells.push({ n: i, muted: true });
  const label = first.toLocaleDateString(LOCALE, {
    month: 'long',
    year: 'numeric',
  });
  return (
    <div className={cx('tg-stack', className)} style={{ gap: 10 }}>
      <div className="tg-th">
        <h2>{title ?? label}</h2>
        <div className="tg-row" style={{ gap: 2 }}>
          <button
            type="button"
            className="tg-btn tg-btn--quiet tg-btn--icon tg-btn--sm"
            onClick={onPrev}
            aria-label="Previous month"
            disabled={!onPrev}
          >
            <Icon icon={IconChevronLeft} size={16} className="tg-flip-rtl" />
          </button>
          <button
            type="button"
            className="tg-btn tg-btn--quiet tg-btn--icon tg-btn--sm"
            onClick={onNext}
            aria-label="Next month"
            disabled={!onNext}
          >
            <Icon icon={IconChevronRight} size={16} className="tg-flip-rtl" />
          </button>
        </div>
      </div>
      {/* Not role="grid": a grid promises a two-dimensional widget its user can
          walk with the arrow keys, and this is a row of buttons. Claiming it put
          buttons straight under a grid with no row or gridcell between them
          (WCAG 1.3.1, and axe's one critical finding). A named group is what it
          is, and every day already names itself. */}
      <div className="tg-cal" role="group" aria-label={label}>
        {DAYS.map((d, i) => (
          <span key={i} className="tg-cal__d" aria-hidden="true">
            {d}
          </span>
        ))}
        {cells.map((c, i) => {
          const ev = c.iso ? events[c.n] : undefined;
          const isToday = !!c.iso && c.iso === today;
          // "Tuesday, 15 September 2026", not "2026-09-15": the label is read
          // aloud, and a reader spells an ISO string out digit by digit.
          const spoken = c.iso
            ? new Date(`${c.iso}T00:00:00`).toLocaleDateString(LOCALE, {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })
            : undefined;
          return (
            <button
              key={i}
              type="button"
              className={cx(
                'tg-cal__day',
                c.muted && 'is-muted',
                isToday && 'is-today',
                ev && 'has-event',
                ev === 'warn' && 'has-event--warn',
                c.iso && c.iso === selected && 'is-selected',
              )}
              onClick={c.iso && onPick ? () => onPick(c.iso ?? '') : undefined}
              aria-label={spoken ? `${spoken}${ev ? ', has events' : ''}` : undefined}
              aria-current={isToday ? 'date' : undefined}
              aria-pressed={c.iso && onPick ? c.iso === selected : undefined}
              disabled={c.muted}
            >
              {c.n}
            </button>
          );
        })}
      </div>
    </div>
  );
}
