import { IconArrowDownRight, IconArrowUpRight, IconX } from '@tabler/icons-react';
import { type ComponentPropsWithoutRef } from 'react';

import { cx } from '@/lib/cx';
import { toneFor, type Tone } from '@/lib/status';

import { Icon, type IconComponent } from './Icon';

export interface ChipProps extends ComponentPropsWithoutRef<'span'> {
  tone?: Tone;
  size?: 'sm' | 'md' | 'lg';
  icon?: IconComponent;
  dot?: boolean;
  onRemove?: () => void;
}

/** A pill of color with a word in it. */
export function Chip({
  tone = 'default',
  size = 'md',
  icon,
  dot,
  onRemove,
  className,
  children,
  ...rest
}: ChipProps): React.JSX.Element {
  return (
    <span
      className={cx(
        'tg-chip',
        tone !== 'default' && `tg-chip--${tone}`,
        size !== 'md' && `tg-chip--${size}`,
        className,
      )}
      {...rest}
    >
      {dot && <span className="tg-chip__dot" aria-hidden="true" />}
      {icon && <Icon icon={icon} size={13} />}
      {children}
      {onRemove && (
        <button type="button" onClick={onRemove} aria-label="Remove">
          <Icon icon={IconX} size={12} />
        </button>
      )}
    </span>
  );
}

/** A status word colored by lib/status. */
export function Status({
  value,
  size,
  className,
}: {
  value: string;
  size?: ChipProps['size'];
  className?: string;
}): React.JSX.Element {
  return (
    <Chip tone={toneFor(value)} size={size} className={className}>
      {value}
    </Chip>
  );
}

export function Count({
  value,
  tone = 'bad',
  className,
}: {
  value: number | string;
  tone?: 'bad' | 'accent' | 'neutral' | 'ink';
  className?: string;
}): React.JSX.Element {
  return (
    <span className={cx('tg-count', tone !== 'bad' && `tg-count--${tone}`, className)}>
      {value}
    </span>
  );
}

export interface DeltaProps {
  /** Signed change; the arrow follows the sign. */
  value: number;
  unit?: string;
  /** Text after the number, for example "vs August". */
  label?: string;
  light?: boolean;
  /** When a fall is good news (return rate), flip the tone. */
  invert?: boolean;
  tone?: 'ink' | 'good' | 'bad' | 'light';
  className?: string;
  decimals?: number;
}

export function Delta({
  value,
  unit = '%',
  label,
  light,
  invert,
  tone,
  className,
  decimals = 0,
}: DeltaProps): React.JSX.Element {
  const up = value >= 0;
  const good = invert ? !up : up;
  const t = tone ?? (light ? 'light' : 'ink');
  return (
    <span
      className={cx('tg-delta', t !== 'ink' && `tg-delta--${t}`, className)}
      aria-label={`${up ? 'up' : 'down'} ${Math.abs(value)}${unit}${label ? ' ' + label : ''}`}
    >
      <Icon icon={good ? IconArrowUpRight : IconArrowDownRight} size={14} />
      {Math.abs(value).toFixed(decimals)}
      {unit}
      {label && ` ${label}`}
    </span>
  );
}
