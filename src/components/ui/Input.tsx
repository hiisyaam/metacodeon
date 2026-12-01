import { IconSearch } from '@tabler/icons-react';
import { forwardRef, type ComponentPropsWithoutRef } from 'react';

import { cx } from '@/lib/cx';

import { Icon, type IconComponent } from './Icon';

interface WrapProps {
  icon?: IconComponent;
  iconEnd?: IconComponent;
  prefix?: string;
  suffix?: string;
  invalid?: boolean;
  size?: 'sm' | 'md';
  wrapClassName?: string;
}

export interface InputProps
  extends Omit<ComponentPropsWithoutRef<'input'>, 'size' | 'prefix'>, WrapProps {}

/** A pill input on the inset surface; ink border on focus, coral when invalid. */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    icon,
    iconEnd,
    prefix,
    suffix,
    invalid,
    size = 'md',
    wrapClassName,
    className,
    disabled,
    ...rest
  },
  ref,
) {
  return (
    <span
      className={cx(
        'tg-input',
        size === 'sm' && 'tg-input--sm',
        invalid && 'is-invalid',
        disabled && 'is-disabled',
        wrapClassName,
      )}
    >
      {icon && <Icon icon={icon} size={16} />}
      {prefix && <span className="tg-input__affix">{prefix}</span>}
      <input
        ref={ref}
        className={className}
        disabled={disabled}
        aria-invalid={invalid ? true : undefined}
        {...rest}
      />
      {suffix && <span className="tg-input__affix">{suffix}</span>}
      {iconEnd && <Icon icon={iconEnd} size={16} />}
    </span>
  );
});

export interface TextareaProps extends ComponentPropsWithoutRef<'textarea'> {
  invalid?: boolean;
  wrapClassName?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { invalid, wrapClassName, className, disabled, rows = 4, ...rest },
  ref,
) {
  return (
    <span
      className={cx(
        'tg-input tg-input--area',
        invalid && 'is-invalid',
        disabled && 'is-disabled',
        wrapClassName,
      )}
    >
      <textarea
        ref={ref}
        rows={rows}
        className={className}
        disabled={disabled}
        aria-invalid={invalid ? true : undefined}
        {...rest}
      />
    </span>
  );
});

export const SearchInput = forwardRef<HTMLInputElement, InputProps>(
  function SearchInput(props, ref) {
    return <Input ref={ref} type="search" icon={IconSearch} autoComplete="off" {...props} />;
  },
);
