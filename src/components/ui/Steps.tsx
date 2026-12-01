import { cx } from '@/lib/cx';

export interface StepsProps {
  steps: string[];
  current: number;
  onSelect?: (index: number) => void;
  className?: string;
}

/** Wizard steps as numbered pills: done in mint, active in ink with a butter number. */
export function Steps({ steps, current, onSelect, className }: StepsProps): React.JSX.Element {
  return (
    <ol className={cx('tg-steps', className)} aria-label="Steps">
      {steps.map((s, i) => (
        <li key={s} className="tg-steps__li">
          {i > 0 && <span className="tg-steps__sep" aria-hidden="true" />}
          <button
            type="button"
            className={cx('tg-steps__item', i < current && 'is-done', i === current && 'is-active')}
            aria-current={i === current ? 'step' : undefined}
            onClick={onSelect ? () => onSelect(i) : undefined}
            disabled={!onSelect || i > current}
          >
            <span className="tg-steps__num">{i + 1}</span>
            {s}
          </button>
        </li>
      ))}
    </ol>
  );
}
