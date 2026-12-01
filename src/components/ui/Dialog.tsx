import { IconX } from '@tabler/icons-react';
import { useRef } from 'react';
import { createPortal } from 'react-dom';

import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useHotkey } from '@/hooks/useHotkey';
import { cx } from '@/lib/cx';

import { Button } from './Button';

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: React.ReactNode;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  wide?: boolean;
  /** Description for assistive technology when the body is not text. */
  describedBy?: string;
}

function Panel({
  onClose,
  title,
  children,
  footer,
  wide,
}: Omit<DialogProps, 'open'>): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, true);
  useHotkey('escape', onClose, true);
  return (
    <div className="tg-dialog">
      <div className="tg-scrim" onClick={onClose} aria-hidden="true" />
      <div
        ref={ref}
        className={cx('tg-dialog__panel', wide && 'tg-dialog__panel--wide')}
        role="dialog"
        aria-modal="true"
        aria-labelledby="tg-dialog-title"
      >
        <div className="tg-dialog__head">
          <h2 id="tg-dialog-title">{title}</h2>
          <Button variant="soft" size="sm" iconOnly icon={IconX} onClick={onClose}>
            Close
          </Button>
        </div>
        {children && <div className="tg-dialog__body">{children}</div>}
        {footer && <div className="tg-dialog__foot">{footer}</div>}
      </div>
    </div>
  );
}

/** A bone tile over an ink scrim, portaled into #tg-layer. Focus is trapped and returned. */
export function Dialog(props: DialogProps): React.JSX.Element | null {
  if (!props.open) return null;
  const layer = document.getElementById('tg-layer') ?? document.body;
  return createPortal(<Panel {...props} />, layer);
}

export interface DrawerProps extends Omit<DialogProps, 'wide' | 'describedBy'> {
  side?: 'end' | 'start';
  wide?: boolean;
}

function DrawerPanel({
  onClose,
  title,
  children,
  footer,
  side = 'end',
  wide,
}: Omit<DrawerProps, 'open'>): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, true);
  useHotkey('escape', onClose, true);
  return (
    <>
      <div className="tg-scrim" onClick={onClose} aria-hidden="true" />
      <div
        ref={ref}
        className={cx(
          'tg-drawer',
          side === 'start' && 'tg-drawer--start',
          wide && 'tg-drawer--wide',
        )}
        role="dialog"
        aria-modal="true"
        aria-labelledby="tg-drawer-title"
      >
        <div className="tg-drawer__head">
          <h2 id="tg-drawer-title">{title}</h2>
          <Button variant="soft" size="sm" iconOnly icon={IconX} onClick={onClose}>
            Close
          </Button>
        </div>
        <div className="tg-drawer__body">{children}</div>
        {footer && <div className="tg-drawer__foot">{footer}</div>}
      </div>
    </>
  );
}

/** A tile that slides in from the inline end (or start). */
export function Drawer(props: DrawerProps): React.JSX.Element | null {
  if (!props.open) return null;
  const layer = document.getElementById('tg-layer') ?? document.body;
  return createPortal(<DrawerPanel {...props} />, layer);
}
