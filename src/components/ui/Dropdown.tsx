import {
  autoUpdate,
  flip,
  FloatingFocusManager,
  FloatingPortal,
  offset,
  shift,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useListNavigation,
  useRole,
  useTransitionStatus,
  type Placement,
} from '@floating-ui/react';
import {
  Children,
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactElement,
  type ReactNode,
} from 'react';

import { cx } from '@/lib/cx';
import { OVERLAY_MS } from '@/lib/motion';

import { Icon, type IconComponent } from './Icon';

interface MenuCtx {
  activeIndex: number | null;
  getItemProps: (props?: Record<string, unknown>) => Record<string, unknown>;
  register: (index: number, el: HTMLElement | null) => void;
  close: () => void;
}
const Ctx = createContext<MenuCtx | null>(null);

export interface DropdownProps {
  trigger: ReactElement<Record<string, unknown>>;
  placement?: Placement;
  children: ReactNode;
  label?: string;
  className?: string;
}

function indexItems(children: ReactNode, counter: { n: number }): ReactNode {
  return Children.map(children, (child) => {
    if (!isValidElement(child)) return child;
    if (child.type === MenuItem) {
      const el = child as ReactElement<MenuItemProps>;
      return cloneElement(el, { index: counter.n++ });
    }
    const props = child.props as { children?: ReactNode };
    if (props.children && child.type !== MenuSeparator)
      return cloneElement(child as ReactElement<{ children?: ReactNode }>, {
        children: indexItems(props.children, counter),
      });
    return child;
  });
}

/**
 * A dropdown menu on floating-ui: click to open, arrow keys to move, Escape or
 * an outside click to close, focus returns to the trigger.
 */
export function Dropdown({
  trigger,
  placement = 'bottom-end',
  children,
  label = 'Menu',
  className,
}: DropdownProps): React.JSX.Element {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const listRef = useRef<(HTMLElement | null)[]>([]);
  const {
    refs,
    floatingStyles,
    context,
    placement: at,
  } = useFloating({
    open,
    onOpenChange: setOpen,
    placement,
    whileElementsMounted: autoUpdate,
    // Positioned with left/top, not a transform: the menu animates its own
    // transform on the way in, and the two cannot share the property.
    transform: false,
    middleware: [offset(8), flip(), shift({ padding: 8 })],
  });
  const { isMounted, status } = useTransitionStatus(context, { duration: OVERLAY_MS });
  const listNav = useListNavigation(context, {
    listRef,
    activeIndex,
    onNavigate: setActiveIndex,
    loop: true,
  });
  const { getReferenceProps, getFloatingProps, getItemProps } = useInteractions([
    useClick(context),
    useDismiss(context),
    useRole(context, { role: 'menu' }),
    listNav,
  ]);
  const items = indexItems(children, { n: 0 });
  return (
    <>
      {cloneElement(
        trigger,
        getReferenceProps({
          ref: refs.setReference,
          'aria-expanded': open,
          'aria-haspopup': 'menu',
          ...trigger.props,
        }),
      )}
      {isMounted && (
        <FloatingPortal id="tg-layer">
          <FloatingFocusManager context={context} modal={false} initialFocus={-1}>
            <div
              ref={refs.setFloating}
              style={floatingStyles}
              className={cx('tg-menu', className)}
              data-status={status}
              data-placement={at}
              aria-label={label}
              {...getFloatingProps()}
            >
              <Ctx.Provider
                value={{
                  activeIndex,
                  getItemProps,
                  register: (i, el) => {
                    listRef.current[i] = el;
                  },
                  close: () => setOpen(false),
                }}
              >
                {items}
              </Ctx.Provider>
            </div>
          </FloatingFocusManager>
        </FloatingPortal>
      )}
    </>
  );
}

export interface MenuItemProps extends Omit<ComponentPropsWithoutRef<'button'>, 'onClick'> {
  icon?: IconComponent;
  danger?: boolean;
  shortcut?: string;
  checked?: boolean;
  onSelect?: () => void;
  /** Keep the menu open after selecting. */
  keepOpen?: boolean;
  /** Set by <Dropdown>. */
  index?: number;
}

export function MenuItem({
  icon,
  danger,
  shortcut,
  checked,
  onSelect,
  keepOpen,
  index = 0,
  className,
  children,
  ...rest
}: MenuItemProps): React.JSX.Element {
  const ctx = useContext(Ctx);
  const active = ctx?.activeIndex === index;
  const itemProps = ctx
    ? ctx.getItemProps({
        ref: (el: HTMLElement | null) => ctx.register(index, el),
        onClick: () => {
          onSelect?.();
          if (!keepOpen) ctx.close();
        },
      })
    : { onClick: onSelect };
  return (
    <button
      type="button"
      role={checked === undefined ? 'menuitem' : 'menuitemcheckbox'}
      aria-checked={checked}
      tabIndex={active ? 0 : -1}
      className={cx('tg-menu__item', danger && 'is-danger', active && 'is-active', className)}
      {...itemProps}
      {...rest}
    >
      {icon && <Icon icon={icon} size={16} />}
      <span className="tg-grow tg-truncate">{children}</span>
      {checked && <span aria-hidden="true">✓</span>}
      {shortcut && <kbd className="tg-kbd">{shortcut}</kbd>}
    </button>
  );
}

export function MenuSeparator(): React.JSX.Element {
  return <div className="tg-menu__sep" role="separator" />;
}

export function MenuLabel({ children }: { children: ReactNode }): React.JSX.Element {
  return <div className="tg-menu__label tg-caps">{children}</div>;
}
