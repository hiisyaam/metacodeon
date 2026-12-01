import { type ComponentPropsWithoutRef } from 'react';
import { Link as RouterLink, NavLink as RouterNavLink } from 'react-router';

import { hrefForSlug } from '@/lib/manifest';

export interface LinkProps extends Omit<ComponentPropsWithoutRef<'a'>, 'href'> {
  /** Manifest slug, e.g. "orders/list". */
  to: string;
}

/** A router link addressed by manifest slug, so pages never import the router. */
export function Link({ to, children, ...rest }: LinkProps): React.JSX.Element {
  return (
    <RouterLink to={hrefForSlug(to)} {...rest}>
      {children}
    </RouterLink>
  );
}

export interface NavLinkProps extends Omit<ComponentPropsWithoutRef<'a'>, 'href' | 'className'> {
  to: string;
  className?: string;
  activeClassName?: string;
  end?: boolean;
}

export function NavLink({
  to,
  className,
  activeClassName = 'is-active',
  end,
  children,
  ...rest
}: NavLinkProps): React.JSX.Element {
  return (
    <RouterNavLink
      to={hrefForSlug(to)}
      end={end}
      className={({ isActive }) =>
        [className, isActive && activeClassName].filter(Boolean).join(' ')
      }
      {...rest}
    >
      {children}
    </RouterNavLink>
  );
}
