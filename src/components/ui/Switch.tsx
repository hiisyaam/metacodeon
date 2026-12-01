import { forwardRef, type ComponentPropsWithoutRef } from 'react';

import { cx } from '@/lib/cx';

export interface SwitchProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'size'> {
  label?: React.ReactNode;
  description?: React.ReactNode;
  size?: 'sm' | 'md';
  muted?: boolean;
}

/** A pill toggle: inset track, bone knob, primary track and mint knob when on. */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { label, description, size = 'md', muted, className, ...rest },
  ref,
) {
  return (
    <label className={cx('tg-switch', size === 'sm' && 'tg-switch--sm', className)}>
      <input ref={ref} type="checkbox" role="switch" {...rest} />
      <span className="tg-switch__track" aria-hidden="true" />
      {(label ?? description) && (
        <span className={cx('tg-check__text', muted && 'tg-muted')}>
          {label}
          {description && <small>{description}</small>}
        </span>
      )}
    </label>
  );
});
