import { forwardRef, useEffect, useRef, type ComponentPropsWithoutRef } from 'react';

import { cx } from '@/lib/cx';

export interface CheckboxProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'size'> {
  label?: React.ReactNode;
  description?: React.ReactNode;
  indeterminate?: boolean;
  size?: 'sm' | 'md';
}

/** A 22px square with a 2px ink line; ink fill and a bone check when on. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, description, indeterminate, size = 'md', className, ...rest },
  ref,
) {
  const inner = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    if (inner.current) inner.current.indeterminate = !!indeterminate;
  }, [indeterminate]);
  return (
    <label className={cx('tg-check', size === 'sm' && 'tg-check--sm', className)}>
      <input
        ref={(el) => {
          inner.current = el;
          if (typeof ref === 'function') ref(el);
          else if (ref) ref.current = el;
        }}
        type="checkbox"
        {...rest}
      />
      <span className="tg-check__box" aria-hidden="true" />
      {(label ?? description) && (
        <span className="tg-check__text">
          {label}
          {description && <small>{description}</small>}
        </span>
      )}
    </label>
  );
});

export interface RadioProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'size'> {
  label?: React.ReactNode;
  description?: React.ReactNode;
  size?: 'sm' | 'md';
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { label, description, size = 'md', className, ...rest },
  ref,
) {
  return (
    <label className={cx('tg-check tg-check--radio', size === 'sm' && 'tg-check--sm', className)}>
      <input ref={ref} type="radio" {...rest} />
      <span className="tg-check__box" aria-hidden="true" />
      {(label ?? description) && (
        <span className="tg-check__text">
          {label}
          {description && <small>{description}</small>}
        </span>
      )}
    </label>
  );
});
