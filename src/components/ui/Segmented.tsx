import { cx } from '@/lib/cx';

import { Icon, type IconComponent } from './Icon';

export interface SegmentedOption<T extends string> {
  value: T;
  label: React.ReactNode;
  icon?: IconComponent;
  disabled?: boolean;
}

export interface SegmentedProps<T extends string> {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (v: T) => void;
  label: string;
  size?: 'sm' | 'md';
  block?: boolean;
  className?: string;
}

/** A pill group with one ink segment. Arrow keys move the selection. */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
  size = 'md',
  block,
  className,
}: SegmentedProps<T>): React.JSX.Element {
  const onKey = (e: React.KeyboardEvent, i: number): void => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' ? 1 : -1;
    let j = i;
    do {
      j = (j + dir + options.length) % options.length;
    } while (options[j]?.disabled && j !== i);
    const next = options[j];
    if (next) onChange(next.value);
  };
  return (
    <div
      className={cx('tg-seg', size === 'sm' && 'tg-seg--sm', block && 'tg-seg--block', className)}
      role="radiogroup"
      aria-label={label}
    >
      {options.map((o, i) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={o.value === value}
          tabIndex={o.value === value ? 0 : -1}
          disabled={o.disabled}
          className={cx('tg-seg__item', o.value === value && 'is-active')}
          onClick={() => onChange(o.value)}
          onKeyDown={(e) => onKey(e, i)}
        >
          {o.icon && <Icon icon={o.icon} size={15} />}
          {o.label}
        </button>
      ))}
    </div>
  );
}
