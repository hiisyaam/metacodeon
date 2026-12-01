/*
 * The page header sits on the canvas in bone text: breadcrumb (derived from the
 * manifest), title, subtitle and actions. Pages render it first and never
 * render any other chrome.
 */
import { IconChevronRight, IconMenu2 } from '@tabler/icons-react';
import { useEffect } from 'react';
import { Link } from 'react-router';

import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { cx } from '@/lib/cx';
import { breadcrumbs, hrefForSlug } from '@/lib/manifest';

import { useShell } from './useShell';
import { useSlug } from './useSlug';

export interface PageHeadProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  /** Plain-text title for the document title when `title` is a node. */
  docTitle?: string;
  compact?: boolean;
  crumbs?: boolean;
}

export function PageHead({
  title,
  subtitle,
  actions,
  docTitle,
  compact,
  crumbs = true,
}: PageHeadProps): React.JSX.Element {
  const slug = useSlug();
  const { toggleIsland } = useShell();
  const trail = breadcrumbs(slug);
  const text =
    docTitle ?? (typeof title === 'string' ? title : (trail[trail.length - 1]?.title ?? 'Metacodeon'));

  useEffect(() => {
    document.title = `${text} · Metacodeon`;
  }, [text]);

  return (
    <header className={cx('tg-head', compact && 'tg-head--compact')}>
      <Button
        className="tg-island__toggle"
        variant="surface"
        iconOnly
        icon={IconMenu2}
        onClick={() => toggleIsland(true)}
      >
        Buka navigasi
      </Button>
      <div className="tg-head__lead">
        {crumbs && trail.length > 1 && (
          <nav className="tg-head__crumbs" aria-label="Breadcrumb">
            {trail.map((c, i) => (
              <span key={c.title} className="tg-row" style={{ gap: 6 }}>
                {i > 0 && <Icon icon={IconChevronRight} size={12} />}
                {c.slug && i < trail.length - 1 ? (
                  <Link to={hrefForSlug(c.slug)}>{c.title}</Link>
                ) : (
                  <span aria-current="page">{c.title}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <h1 className="tg-head__title">{title}</h1>
        {subtitle && <p className="tg-head__sub">{subtitle}</p>}
      </div>
      <div className="tg-head__grow" />
      {actions && <div className="tg-head__actions">{actions}</div>}
    </header>
  );
}
