import { useRef } from 'react';

import { cx } from '@/lib/cx';

import { Icon, type IconComponent } from './Icon';

export interface TabItem<T extends string> {
  id: T;
  label: React.ReactNode;
  icon?: IconComponent;
  count?: number;
  disabled?: boolean;
}

export interface TabsProps<T extends string> {
  tabs: TabItem<T>[];
  value: T;
  onChange: (id: T) => void;
  label: string;
  variant?: 'inset' | 'bare' | 'canvas';
  className?: string;
  /** id prefix for aria-controls, when panels are rendered with <TabPanel>. */
  panelId?: string;
}

/** Pill tabs with a roving tabindex; arrow keys move, Home and End jump. */
export function Tabs<T extends string>({
  tabs,
  value,
  onChange,
  label,
  variant = 'inset',
  className,
  panelId,
}: TabsProps<T>): React.JSX.Element {
  const listRef = useRef<HTMLDivElement>(null);
  const onKey = (e: React.KeyboardEvent, i: number): void => {
    const enabled = tabs.filter((t) => !t.disabled);
    const idx = enabled.findIndex((t) => t.id === tabs[i]?.id);
    let next = idx;
    if (e.key === 'ArrowRight') next = (idx + 1) % enabled.length;
    else if (e.key === 'ArrowLeft') next = (idx - 1 + enabled.length) % enabled.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = enabled.length - 1;
    else return;
    e.preventDefault();
    const t = enabled[next];
    if (!t) return;
    onChange(t.id);
    listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[tabs.indexOf(t)]?.focus();
  };
  return (
    <div
      ref={listRef}
      className={cx('tg-tabs', variant !== 'inset' && `tg-tabs--${variant}`, className)}
      role="tablist"
      aria-label={label}
    >
      {tabs.map((t, i) => (
        <button
          key={t.id}
          type="button"
          role="tab"
          id={panelId ? `${panelId}-tab-${t.id}` : undefined}
          aria-selected={t.id === value}
          aria-controls={panelId ? `${panelId}-panel-${t.id}` : undefined}
          tabIndex={t.id === value ? 0 : -1}
          disabled={t.disabled}
          className="tg-tab"
          onClick={() => onChange(t.id)}
          onKeyDown={(e) => onKey(e, i)}
        >
          {t.icon && <Icon icon={t.icon} size={15} />}
          {t.label}
          {t.count !== undefined && (
            <span
              className={cx('tg-count', t.id === value ? 'tg-count--accent' : 'tg-count--neutral')}
            >
              {t.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

export function TabPanel({
  id,
  tab,
  active,
  children,
  className,
}: {
  id: string;
  tab: string;
  active: boolean;
  children: React.ReactNode;
  className?: string;
}): React.JSX.Element | null {
  if (!active) return null;
  return (
    <div
      role="tabpanel"
      id={`${id}-panel-${tab}`}
      aria-labelledby={`${id}-tab-${tab}`}
      className={className}
    >
      {children}
    </div>
  );
}
