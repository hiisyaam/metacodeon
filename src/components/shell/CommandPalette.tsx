/*
 * ⌘K command palette: every manifest slug plus a few shell actions, filtered
 * by title, slug and keywords. Arrow keys move, Enter goes, Escape closes.
 */
import {
  IconAdjustmentsHorizontal,
  IconLayoutSidebar,
  IconMoon,
  IconSearch,
  IconSun,
  IconArrowsDiff,
} from '@tabler/icons-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router';

import { Icon, type IconComponent } from '@/components/ui/Icon';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useHotkey } from '@/hooks/useHotkey';
import { cx } from '@/lib/cx';
import { allEntries, hrefForSlug } from '@/lib/manifest';
import * as theme from '@/lib/theme';

import { navIcon } from './navIcons';

interface Entry {
  id: string;
  title: string;
  group: string;
  icon: IconComponent;
  hay: string;
  run: (nav: (path: string) => void) => void;
}

function build(onCustomize: () => void): Entry[] {
  const pages: Entry[] = allEntries().map(({ item, group }) => ({
    id: item.slug,
    title: item.title,
    group: group.title,
    icon: navIcon(group.icon),
    hay: `${item.title} ${item.slug} ${group.title} ${(item.keywords ?? []).join(' ')}`.toLowerCase(),
    run: (nav) => nav(hrefForSlug(item.slug)),
  }));
  const dark = theme.getAxis('mode') === 'dark';
  const actions: Entry[] = [
    {
      id: 'a:mode',
      title: dark ? 'Switch to light tiles' : 'Switch to dark tiles',
      group: 'Action',
      icon: dark ? IconSun : IconMoon,
      hay: 'dark mode light theme',
      run: () => theme.set('mode', dark ? 'light' : 'dark'),
    },
    {
      id: 'a:density',
      title: theme.getAxis('density') === 'compact' ? 'Comfortable density' : 'Compact density',
      group: 'Action',
      icon: IconArrowsDiff,
      hay: 'density compact comfortable rows',
      run: () =>
        theme.set('density', theme.getAxis('density') === 'compact' ? 'comfortable' : 'compact'),
    },
    {
      id: 'a:island',
      title:
        theme.getAxis('island') === 'rail' ? 'Expand the island' : 'Collapse the island to a rail',
      group: 'Action',
      icon: IconLayoutSidebar,
      hay: 'sidebar island rail collapse',
      run: () => theme.set('island', theme.getAxis('island') === 'rail' ? 'expanded' : 'rail'),
    },
    {
      id: 'a:customize',
      title: 'Open the customizer',
      group: 'Action',
      icon: IconAdjustmentsHorizontal,
      hay: 'customize theme canvas settings appearance',
      run: () => onCustomize(),
    },
  ];
  return [...actions, ...pages];
}

export interface CommandPaletteProps {
  onClose: () => void;
  onCustomize: () => void;
}

/** Mounted only while open, so its query and cursor start fresh every time. */
export function CommandPalette({ onClose, onCustomize }: CommandPaletteProps): React.JSX.Element {
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  useFocusTrap(panelRef, true);
  useHotkey('escape', onClose, true);

  const entries = useMemo(() => build(onCustomize), [onCustomize]);

  const matches = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return entries.slice(0, 12);
    const words = needle.split(/\s+/);
    return entries.filter((e) => words.every((w) => e.hay.includes(w))).slice(0, 14);
  }, [q, entries]);

  useEffect(() => {
    listRef.current?.querySelector('.is-active')?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const go = (e: Entry): void => {
    onClose();
    e.run((p) => {
      void navigate(p);
    });
  };

  const onKey = (e: React.KeyboardEvent): void => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, matches.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const m = matches[active];
      if (m) go(m);
    }
  };

  return (
    <div className="tg-cmd" role="dialog" aria-modal="true" aria-label="Command palette">
      <div className="tg-cmd__scrim" onClick={onClose} aria-hidden="true" />
      <div className="tg-cmd__panel" ref={panelRef}>
        <label className="tg-cmd__input">
          <Icon icon={IconSearch} size={16} />
          <input
            data-autofocus
            onKeyDown={onKey}
            type="search"
            placeholder="Search pages and actions"
            aria-label="Search pages and actions"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
            }}
            autoComplete="off"
          />
          <kbd className="tg-kbd">esc</kbd>
        </label>
        <div className="tg-cmd__list" ref={listRef} role="listbox" aria-label="Results">
          {matches.length === 0 && <div className="tg-cmd__empty">Nothing matches “{q}”.</div>}
          {matches.map((m, i) => (
            <button
              key={m.id}
              type="button"
              role="option"
              aria-selected={i === active}
              className={cx('tg-cmd__item', i === active && 'is-active')}
              onMouseEnter={() => setActive(i)}
              onClick={() => go(m)}
            >
              <Icon icon={m.icon} size={18} />
              <span className="tg-truncate">{m.title}</span>
              <span className="tg-cmd__group">{m.group}</span>
            </button>
          ))}
        </div>
        <div className="tg-cmd__foot">
          <span>↑↓ move</span>
          <span>↵ open</span>
          <span>esc close</span>
        </div>
      </div>
    </div>
  );
}
