import {
  autoUpdate,
  flip,
  FloatingPortal,
  offset,
  shift,
  useDismiss,
  useFloating,
  useFocus,
  useHover,
  useInteractions,
  useRole,
  type Placement,
} from '@floating-ui/react';
import { cloneElement, isValidElement, useState, type ReactElement } from 'react';

import { cx } from '@/lib/cx';

export interface TooltipProps {
  label: React.ReactNode;
  placement?: Placement;
  children: ReactElement<Record<string, unknown>>;
  multiline?: boolean;
}

/** An ink pill that follows hover and focus. Portals into #tg-layer. */
export function Tooltip({
  label,
  placement = 'top',
  children,
  multiline,
}: TooltipProps): React.JSX.Element {
  const [open, setOpen] = useState(false);
  const { refs, floatingStyles, context } = useFloating({
    open,
    onOpenChange: setOpen,
    placement,
    whileElementsMounted: autoUpdate,
    middleware: [offset(8), flip(), shift({ padding: 8 })],
  });
  const { getReferenceProps, getFloatingProps } = useInteractions([
    useHover(context, { move: false, delay: { open: 250, close: 0 } }),
    useFocus(context),
    useDismiss(context),
    useRole(context, { role: 'tooltip' }),
  ]);
  if (!isValidElement(children)) return children;
  return (
    <>
      {cloneElement(children, getReferenceProps({ ref: refs.setReference, ...children.props }))}
      {open && (
        <FloatingPortal id="tg-layer">
          <div
            ref={refs.setFloating}
            style={floatingStyles}
            className={cx('tg-tip', multiline && 'tg-tip--multi')}
            {...getFloatingProps()}
          >
            {label}
          </div>
        </FloatingPortal>
      )}
    </>
  );
}
