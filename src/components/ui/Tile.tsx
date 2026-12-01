import { IconChevronRight } from '@tabler/icons-react';
import { type ComponentPropsWithoutRef } from 'react';

import { cx } from '@/lib/cx';

import { Icon } from './Icon';
import { Link } from './Link';

export type TileTone = 'bone' | 'butter' | 'mint' | 'coral' | 'green' | 'inset';

export interface TileProps extends Omit<ComponentPropsWithoutRef<'section'>, 'title'> {
  tone?: TileTone;
  /** Bento column span, 1 to 12. */
  span?: number;
  /** Span two bento rows. */
  tall?: boolean;
  title?: React.ReactNode;
  more?: { label: React.ReactNode; to?: string; onClick?: () => void };
  actions?: React.ReactNode;
  /** Render as another element (article, div). */
  as?: 'section' | 'article' | 'div' | 'li';
}

/** The tile: a bone (or colored) block with a 28px radius on the canvas. */
export function Tile({
  tone = 'bone',
  span,
  tall,
  title,
  more,
  actions,
  as: Tag = 'section',
  className,
  children,
  ...rest
}: TileProps): React.JSX.Element {
  return (
    <Tag
      className={cx(
        'tg-tile',
        tone !== 'bone' && `tg-tile--${tone}`,
        span && `tg-s${span}`,
        tall && 'tg-r2',
        className,
      )}
      {...rest}
    >
      {(title ?? more ?? actions) && <TileHead title={title} more={more} actions={actions} />}
      {children}
    </Tag>
  );
}

/*
 * A tile is a top-level section of the page, and the page's only h1 is the
 * PageHead title, so a tile heading is an h2. It used to be an h3, which skipped
 * a level on every page that has tiles (WCAG 1.3.1). Pass `as` for a tile nested
 * inside another tile's content.
 */
export function TileHead({
  title,
  more,
  actions,
  as: Tag = 'h2',
}: Pick<TileProps, 'title' | 'more' | 'actions'> & { as?: 'h2' | 'h3' | 'h4' }): React.JSX.Element {
  return (
    <div className="tg-th">
      {title && <Tag>{title}</Tag>}
      {actions}
      {more &&
        (more.to ? (
          <Link to={more.to} className="tg-th__more">
            {more.label}
            <Icon icon={IconChevronRight} size={15} />
          </Link>
        ) : (
          <button type="button" className="tg-th__more" onClick={more.onClick}>
            {more.label}
            <Icon icon={IconChevronRight} size={15} />
          </button>
        ))}
    </div>
  );
}
