import { useId } from 'react';

import { cx } from '@/lib/cx';

export interface FieldProps {
  label: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  htmlFor?: string;
  fixed?: boolean;
  className?: string;
  children: React.ReactNode;
  /** Render the label as plain text (for groups) instead of a <label>. */
  asGroup?: boolean;
}

/** Label above, control, then a hint or an error below. */
export function Field({
  label,
  hint,
  error,
  required,
  htmlFor,
  fixed,
  className,
  children,
  asGroup,
}: FieldProps): React.JSX.Element {
  const id = useId();
  const labelEl = (
    <>
      {label}
      {required && (
        <span className="tg-field__req" aria-hidden="true">
          *
        </span>
      )}
    </>
  );
  return (
    <div
      className={cx('tg-field', fixed && 'tg-field--fixed', className)}
      role={asGroup ? 'group' : undefined}
      aria-labelledby={asGroup ? id : undefined}
    >
      {asGroup ? (
        <span className="tg-field__label" id={id}>
          {labelEl}
        </span>
      ) : (
        <label className="tg-field__label" htmlFor={htmlFor}>
          {labelEl}
        </label>
      )}
      {children}
      {error ? (
        <span className="tg-field__error" role="alert">
          {error}
        </span>
      ) : hint ? (
        <span className="tg-field__hint">{hint}</span>
      ) : null}
    </div>
  );
}

export function Fields({
  cols = 2,
  children,
  className,
}: {
  cols?: 1 | 2 | 3;
  children: React.ReactNode;
  className?: string;
}): React.JSX.Element {
  return (
    <div className={cx('tg-fields', cols > 1 && `tg-fields--${cols}`, className)}>{children}</div>
  );
}
