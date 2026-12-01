import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { Link } from 'react-router';

import { cx } from '@/lib/cx';
import { hrefForSlug } from '@/lib/manifest';

import { Icon, type IconComponent } from './Icon';

export type ButtonVariant =
  'surface' | 'primary' | 'accent' | 'danger' | 'ink' | 'soft' | 'line' | 'ghost' | 'quiet';

export interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  icon?: IconComponent;
  iconEnd?: IconComponent;
  /** Icon-only: square pill; the children become the accessible label. */
  iconOnly?: boolean;
  round?: boolean;
  block?: boolean;
  loading?: boolean;
  selected?: boolean;
  /** Notification dot in the corner. */
  dot?: boolean;
  /** Manifest slug: renders a router link styled as a pill. */
  to?: string;
  href?: string;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'surface',
    size = 'md',
    icon,
    iconEnd,
    iconOnly = false,
    round = false,
    block = false,
    loading = false,
    selected = false,
    dot = false,
    to,
    href,
    className,
    children,
    type,
    disabled,
    ...rest
  },
  ref,
) {
  const cls = cx(
    'tg-btn',
    `tg-btn--${variant}`,
    size !== 'md' && `tg-btn--${size}`,
    iconOnly && 'tg-btn--icon',
    round && 'tg-btn--round',
    block && 'tg-btn--block',
    loading && 'is-loading',
    selected && 'is-selected',
    className,
  );
  const iconSize = size === 'sm' ? 15 : 16;
  const body = (
    <>
      {icon && <Icon icon={icon} size={iconOnly ? 18 : iconSize} />}
      {iconOnly ? <span className="sr-only">{children}</span> : children}
      {iconEnd && <Icon icon={iconEnd} size={iconSize} />}
      {dot && <span className="tg-btn__dot" aria-hidden="true" />}
    </>
  );
  if (to || href) {
    const linkProps = rest as unknown as ComponentPropsWithoutRef<'a'>;
    if (to)
      return (
        <Link to={hrefForSlug(to)} className={cls} aria-disabled={disabled} {...linkProps}>
          {body}
        </Link>
      );
    return (
      <a href={href} className={cls} aria-disabled={disabled} {...linkProps}>
        {body}
      </a>
    );
  }
  return (
    <button
      ref={ref}
      type={type ?? 'button'}
      className={cls}
      disabled={disabled ?? loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {body}
    </button>
  );
});
