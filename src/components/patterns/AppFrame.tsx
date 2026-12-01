/*
 * The app archetype: fills the shell, owns its toolbar, and lays its panes out
 * as bone tiles in a two- or three-column grid. Apps render in FocusShell.
 */
import { IconMenu2 } from '@tabler/icons-react';
import { useEffect } from 'react';

import { useShell } from '@/components/shell/useShell';
import { Button } from '@/components/ui/Button';
import { cx } from '@/lib/cx';

export interface AppFrameProps {
  title: string;
  /** Right-hand toolbar content. */
  toolbar?: React.ReactNode;
  /** Content between the title and the toolbar (tabs, segmented controls). */
  center?: React.ReactNode;
  layout?: '1' | '2' | '3' | '3b';
  children: React.ReactNode;
  className?: string;
}

export function AppFrame({
  title,
  toolbar,
  center,
  layout = '2',
  children,
  className,
}: AppFrameProps): React.JSX.Element {
  const { toggleIsland } = useShell();
  useEffect(() => {
    document.title = `${title} · Metacodeon`;
  }, [title]);
  return (
    <div className={cx('tg-frame', className)}>
      <div className="tg-frame__bar">
        <Button
          className="tg-island__toggle"
          variant="surface"
          size="sm"
          iconOnly
          icon={IconMenu2}
          onClick={() => toggleIsland(true)}
        >
          Buka navigasi
        </Button>
        <h1 className="tg-frame__title">{title}</h1>
        {center}
        <span className="tg-frame__grow" />
        {toolbar}
      </div>
      <div className={cx('tg-frame__body', layout !== '1' && `tg-frame__body--${layout}`)}>
        {children}
      </div>
    </div>
  );
}

export interface PaneProps {
  children: React.ReactNode;
  inset?: boolean;
  className?: string;
  /** Scrollable body inside the pane. */
  scroll?: boolean;
  head?: React.ReactNode;
  foot?: React.ReactNode;
  as?: 'section' | 'aside' | 'div' | 'nav';
  label?: string;
}

export function Pane({
  children,
  inset,
  className,
  scroll = true,
  head,
  foot,
  as: Tag = 'section',
  label,
}: PaneProps): React.JSX.Element {
  return (
    <Tag className={cx('tg-pane', inset && 'tg-pane--inset', className)} aria-label={label}>
      {head}
      {scroll ? <div className="tg-pane__scroll tg-stack">{children}</div> : children}
      {foot}
    </Tag>
  );
}
