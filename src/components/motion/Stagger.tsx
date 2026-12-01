/*
 * Wraps a list of children and sets --i on each so CSS computes the entrance
 * delay: animation-delay: calc(var(--i) * var(--tg-stagger)). Entrance is CSS,
 * never JS timers. Under reduced motion the children carry `is-still`.
 */
import {
  Children,
  cloneElement,
  isValidElement,
  type CSSProperties,
  type ReactElement,
} from 'react';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cx } from '@/lib/cx';

export interface StaggerProps {
  children: React.ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'ul' | 'ol';
  /** Delay steps are capped so a long list does not wait seconds for its tail. */
  cap?: number;
  /** Index offset, for a second group that follows a first on the same page. */
  offset?: number;
  style?: CSSProperties;
  id?: string;
  role?: string;
  'aria-label'?: string;
}

export function Stagger({
  children,
  className,
  as: Tag = 'div',
  cap = 14,
  offset = 0,
  ...rest
}: StaggerProps): React.JSX.Element {
  const still = useReducedMotion();
  let i = 0;
  const items = Children.map(children, (child) => {
    if (!isValidElement(child)) return child;
    const el = child as ReactElement<{ className?: string; style?: CSSProperties }>;
    const index = Math.min(i++, cap) + offset;
    return cloneElement(el, {
      className: cx(el.props.className, 'tg-rise', still && 'is-still'),
      style: { ...el.props.style, ['--i' as string]: index },
    });
  });
  return (
    <Tag className={className} {...rest}>
      {items}
    </Tag>
  );
}
