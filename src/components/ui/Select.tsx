/*
 * The product's select: a pill button that opens a listbox of its own, not the
 * browser's. A native <select> drops an OS menu on top of the tiles that no
 * token reaches, so every select in Tangram is this one.
 *
 * `Select` is the form field; `FilterSelect` is the same control dressed as a
 * toolbar filter, with the field's name in front of the value and an "all"
 * entry at the top of the list.
 */
import {
  autoUpdate,
  flip,
  FloatingFocusManager,
  FloatingPortal,
  offset,
  shift,
  size as sizeMiddleware,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useListNavigation,
  useRole,
  useTransitionStatus,
  useTypeahead,
  type Placement,
} from '@floating-ui/react';
import { IconCheck, IconChevronDown } from '@tabler/icons-react';
import { useRef, useState } from 'react';

import { cx } from '@/lib/cx';
import { OVERLAY_MS } from '@/lib/motion';

import { Icon, type IconComponent } from './Icon';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  options: SelectOption[];
  /** Controlled value. Leave it out and the control keeps its own. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Shown when nothing is chosen. */
  placeholder?: string;
  /** A muted name in front of the value, for toolbar filters. */
  label?: string;
  icon?: IconComponent;
  id?: string;
  /** Writes the value to a hidden input, so a real form still posts it. */
  name?: string;
  disabled?: boolean;
  invalid?: boolean;
  required?: boolean;
  size?: 'sm' | 'md';
  /** `field` fills its column; `filter` is a toolbar pill that fits its text. */
  variant?: 'field' | 'filter';
  placement?: Placement;
  wrapClassName?: string;
  className?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
}

/** A pill select with a listbox of the product's own: no native menu. */
export function Select({
  options,
  value: controlled,
  defaultValue,
  onChange,
  placeholder = 'Choose',
  label,
  icon,
  id,
  name,
  disabled,
  invalid,
  required,
  size = 'md',
  variant = 'field',
  placement = 'bottom-start',
  wrapClassName,
  className,
  'aria-label': ariaLabel,
  'aria-describedby': describedBy,
}: SelectProps): React.JSX.Element {
  const [own, setOwn] = useState(defaultValue ?? '');
  const value = controlled ?? own;
  const selectedIndex = options.findIndex((o) => o.value === value);
  const selected = selectedIndex >= 0 ? options[selectedIndex] : undefined;

  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const itemsRef = useRef<(HTMLElement | null)[]>([]);
  const labelsRef = useRef<(string | null)[]>(options.map((o) => o.label));
  labelsRef.current = options.map((o) => o.label);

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
    // Positioned with left/top, not a transform: the listbox animates its own
    // transform on the way in, and the two cannot share the property.
    transform: false,
    middleware: [
      offset(6),
      flip({ padding: 8 }),
      shift({ padding: 8 }),
      sizeMiddleware({
        padding: 8,
        apply({ rects, availableHeight, elements }) {
          elements.floating.style.setProperty('--tg-select-w', `${rects.reference.width}px`);
          elements.floating.style.setProperty(
            'max-height',
            `${Math.max(140, Math.min(availableHeight - 8, 320))}px`,
          );
        },
      }),
    ],
  });

  const { isMounted, status } = useTransitionStatus(context, { duration: OVERLAY_MS });

  const choose = (index: number): void => {
    const option = options[index];
    if (!option || option.disabled) return;
    if (controlled === undefined) setOwn(option.value);
    onChange?.(option.value);
    setOpen(false);
  };

  const { getReferenceProps, getFloatingProps, getItemProps } = useInteractions([
    useClick(context, { event: 'mousedown' }),
    useDismiss(context),
    useRole(context, { role: 'select' }),
    useListNavigation(context, {
      listRef: itemsRef,
      activeIndex,
      selectedIndex: selectedIndex >= 0 ? selectedIndex : null,
      onNavigate: setActiveIndex,
      loop: true,
    }),
    useTypeahead(context, {
      listRef: labelsRef,
      activeIndex,
      selectedIndex: selectedIndex >= 0 ? selectedIndex : null,
      onMatch: open ? setActiveIndex : (i) => choose(i),
    }),
  ]);

  return (
    <>
      <button
        type="button"
        ref={refs.setReference}
        id={id}
        role="combobox"
        aria-expanded={open}
        aria-controls={open ? context.floatingId : undefined}
        disabled={disabled}
        className={cx(
          'tg-input tg-select',
          size === 'sm' && 'tg-input--sm',
          variant === 'filter' && 'tg-select--filter',
          invalid && 'is-invalid',
          disabled && 'is-disabled',
          open && 'is-open',
          variant === 'filter' && value !== '' && 'is-on',
          wrapClassName,
        )}
        aria-label={ariaLabel}
        aria-describedby={describedBy}
        aria-required={required ? true : undefined}
        aria-invalid={invalid ? true : undefined}
        {...getReferenceProps()}
      >
        {icon && <Icon icon={icon} size={16} />}
        {label && <span className="tg-select__label">{label}</span>}
        <span className={cx('tg-select__value tg-truncate', !selected && 'is-empty', className)}>
          {selected ? selected.label : placeholder}
        </span>
        <Icon icon={IconChevronDown} size={16} className="tg-input__chev tg-select__chev" />
      </button>
      {name && <input type="hidden" name={name} value={value} />}
      {isMounted && (
        <FloatingPortal id="tg-layer">
          <FloatingFocusManager context={context} modal={false}>
            <div
              ref={refs.setFloating}
              style={floatingStyles}
              className="tg-menu tg-listbox"
              data-status={status}
              data-placement={at}
              {...getFloatingProps()}
            >
              {options.map((option, i) => (
                <div
                  key={option.value}
                  role="option"
                  aria-selected={i === selectedIndex}
                  aria-disabled={option.disabled}
                  tabIndex={i === activeIndex ? 0 : -1}
                  ref={(el) => {
                    itemsRef.current[i] = el;
                  }}
                  className={cx(
                    'tg-menu__item tg-option',
                    i === activeIndex && 'is-active',
                    i === selectedIndex && 'is-selected',
                    option.disabled && 'is-disabled',
                  )}
                  {...getItemProps({
                    active: i === activeIndex,
                    selected: i === selectedIndex,
                    onClick: () => choose(i),
                    onKeyDown: (e: React.KeyboardEvent) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        choose(i);
                      }
                      if (e.key === ' ') e.preventDefault();
                    },
                    onKeyUp: (e: React.KeyboardEvent) => {
                      if (e.key === ' ') {
                        e.preventDefault();
                        choose(i);
                      }
                    },
                  })}
                >
                  <span className="tg-grow tg-truncate">{option.label}</span>
                  {i === selectedIndex && <Icon icon={IconCheck} size={16} />}
                </div>
              ))}
            </div>
          </FloatingFocusManager>
        </FloatingPortal>
      )}
    </>
  );
}

export interface FilterSelectProps extends Omit<
  SelectProps,
  'variant' | 'placeholder' | 'defaultValue'
> {
  label: string;
  /** The entry that clears the filter. */
  allLabel?: string;
}

/**
 * A list toolbar's filter: an icon, the field's name, the chosen value, and an
 * "all" entry that clears it. Fills in when a value is on, so an active filter
 * is visible from across the tile.
 */
export function FilterSelect({
  label,
  allLabel = 'All',
  options,
  value = '',
  ...rest
}: FilterSelectProps): React.JSX.Element {
  return (
    <Select
      {...rest}
      variant="filter"
      label={label}
      value={value}
      options={[{ value: '', label: allLabel }, ...options]}
    />
  );
}
