/*
 * The floating island sidebar: a sticky bone tile on the canvas. Brand, search
 * pill, the primary nav (groups open inline; in the rail they open a flyout),
 * the plan card and the user row. Sticky chrome: no entrance animation.
 */
import {
  autoUpdate,
  FloatingPortal,
  offset,
  shift,
  useDismiss,
  useFloating,
  useHover,
  useInteractions,
  useTransitionStatus,
  safePolygon,
} from '@floating-ui/react';
import {
  IconAdjustmentsHorizontal,
  IconChevronDown,
  IconLogout,
  IconPalette,
  IconSearch,
  IconSettings,
  IconUser,
} from '@tabler/icons-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';

import { Avatar } from '@/components/ui/Avatar';
import { Dropdown, MenuItem, MenuSeparator } from '@/components/ui/Dropdown';
import { Icon } from '@/components/ui/Icon';
import { Tooltip } from '@/components/ui/Tooltip';
import { hitungRingkasanKeseluruhan, PROFIL_MAHASISWA } from '@/data/dataMateri';
import { badgeFor } from '@/data/demo/badges';
import { useAxis } from '@/hooks/useAxis';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { cx } from '@/lib/cx';
import { hrefForSlug, type ManifestGroup } from '@/lib/manifest';
import { OVERLAY_MS } from '@/lib/motion';
import { activeTrail, isGroupActive, navSections } from '@/lib/nav';
import { MOD_KEY } from '@/lib/platform';

import { Brand } from './Brand';
import { navIcon } from './navIcons';
import { useShell } from './useShell';
import { useSlug } from './useSlug';

function Count({
  value,
  className,
}: {
  value?: number;
  className?: string;
}): React.JSX.Element | null {
  if (!value) return null;
  return <span className={cx('tg-nav__count', className)}>{value}</span>;
}

function GroupLink({ group, slug }: { group: ManifestGroup; slug: string }): React.JSX.Element {
  const active = isGroupActive(group, slug);
  const Glyph = navIcon(group.icon);
  // The rail hides .tg-nav__label with display:none, which takes it out of the
  // accessibility tree too, and left this link with an icon and nothing else to
  // announce. The flyout button beside it already carried a label; this one now
  // does as well, and it matches the visible text exactly (WCAG 2.5.3).
  return (
    <NavLink
      to={hrefForSlug(group.slug ?? '')}
      className={cx('tg-nav__item', active && 'is-active')}
      aria-current={active ? 'page' : undefined}
      aria-label={group.title}
    >
      <Icon icon={Glyph} />
      <span className="tg-nav__label">{group.title}</span>
      <Count value={badgeFor(group.badge)} />
    </NavLink>
  );
}

function GroupAccordion({
  group,
  slug,
  open,
  onToggle,
}: {
  group: ManifestGroup;
  slug: string;
  open: boolean;
  onToggle: () => void;
}): React.JSX.Element {
  const active = isGroupActive(group, slug);
  const Glyph = navIcon(group.icon);
  const id = `nav-${group.id}`;
  return (
    <div>
      <button
        type="button"
        className={cx('tg-nav__item', active && 'is-active', open && 'is-open')}
        aria-expanded={open}
        aria-controls={id}
        aria-label={group.title}
        onClick={onToggle}
      >
        <Icon icon={Glyph} />
        <span className="tg-nav__label">{group.title}</span>
        <Count value={badgeFor(group.badge)} />
        <Icon icon={IconChevronDown} size={14} className="tg-nav__chev" />
      </button>
      {/* The list stays mounted so the open and close can be animated; the CSS
          collapses it to a zero-height grid row and `inert` keeps the links out
          of the tab order and the accessibility tree while it is closed. */}
      <div className={cx('tg-nav__sub', open && 'is-open')} id={id}>
        <div className="tg-nav__sub-list" inert={!open}>
          {group.items.map((it, i) => (
            <NavLink
              key={it.slug}
              to={hrefForSlug(it.slug)}
              className={({ isActive }) => cx(isActive && 'is-active')}
              style={{ ['--i' as string]: i }}
            >
              <span className="tg-grow tg-truncate">{it.title}</span>
              <Count value={badgeFor(it.badge)} />
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
}

function GroupFlyout({ group, slug }: { group: ManifestGroup; slug: string }): React.JSX.Element {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const rtl = typeof document !== 'undefined' && document.documentElement.dir === 'rtl';
  const {
    refs,
    floatingStyles,
    context,
    placement: at,
  } = useFloating({
    open,
    onOpenChange: setOpen,
    placement: rtl ? 'left-start' : 'right-start',
    whileElementsMounted: autoUpdate,
    // Positioned with left/top, not a transform: the flyout animates its own
    // transform on the way in, and the two cannot share the property.
    transform: false,
    middleware: [offset(12), shift({ padding: 12 })],
  });
  const { isMounted, status } = useTransitionStatus(context, { duration: OVERLAY_MS });
  const { getReferenceProps, getFloatingProps } = useInteractions([
    useHover(context, { handleClose: safePolygon(), delay: { open: 80, close: 120 } }),
    useDismiss(context),
  ]);
  const active = isGroupActive(group, slug);
  const Glyph = navIcon(group.icon);
  const first = group.items[0]?.slug ?? '';
  return (
    <>
      <button
        type="button"
        ref={refs.setReference}
        className={cx('tg-nav__item', active && 'is-active')}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={group.title}
        {...getReferenceProps({
          onClick: () => {
            setOpen(false);
            void navigate(hrefForSlug(first));
          },
          onFocus: () => setOpen(true),
        })}
      >
        <Icon icon={Glyph} />
        <span className="tg-nav__label">{group.title}</span>
        <Count value={badgeFor(group.badge)} />
      </button>
      {isMounted && (
        <FloatingPortal id="tg-layer">
          <div
            ref={refs.setFloating}
            style={floatingStyles}
            className="tg-flyout"
            data-status={status}
            data-placement={at}
            {...getFloatingProps()}
          >
            <div className="tg-flyout__title tg-caps">{group.title}</div>
            {group.items.map((it) => (
              <NavLink
                key={it.slug}
                to={hrefForSlug(it.slug)}
                className={({ isActive }) => cx(isActive && 'is-active')}
                onClick={() => setOpen(false)}
              >
                <span className="tg-grow tg-truncate">{it.title}</span>
                <Count value={badgeFor(it.badge)} />
              </NavLink>
            ))}
          </div>
        </FloatingPortal>
      )}
    </>
  );
}

function PlanMini(): React.JSX.Element {
  const ringkasan = hitungRingkasanKeseluruhan();
  const pct = ringkasan.persentaseKeseluruhan;
  const r = 14;
  const c = 2 * Math.PI * r;
  return (
    <Tooltip
      label={`Progres CPMK-051 · ${ringkasan.totalOperasiTuntas} dari ${ringkasan.totalOperasiWajib} operasi wajib tuntas`}
    >
      <Link
        to={hrefForSlug('materi/daftar-materi')}
        className="tg-plan__mini"
        aria-label="Progres belajar CPMK-051"
      >
        <svg viewBox="0 0 36 36" width="36" height="36" aria-hidden="true">
          <circle cx="18" cy="18" r={r} fill="none" strokeWidth="6" className="stroke-line-2" />
          <circle
            cx="18"
            cy="18"
            r={r}
            fill="none"
            strokeWidth="6"
            strokeLinecap="round"
            className="stroke-primary"
            strokeDasharray={`${(c * pct) / 100} ${c}`}
            transform="rotate(-90 18 18)"
          />
        </svg>
      </Link>
    </Tooltip>
  );
}

export function Island({ rail = false }: { rail?: boolean }): React.JSX.Element {
  const slug = useSlug();
  const navigate = useNavigate();
  const { openPalette, openCustomizer, islandOpen, toggleIsland } = useShell();
  // The focus shell forces the rail with a prop; everywhere else it is the
  // island axis the customizer writes. Below 760px the island is a drawer
  // again, labels and all, so the rail markup steps aside with the styles.
  const islandAxis = useAxis('island');
  const drawer = useMediaQuery('(max-width: 760px)');
  const isRail = (rail || islandAxis === 'rail') && !drawer;
  const trail = activeTrail(slug);
  const groupId = trail?.groupId ?? null;
  const [openId, setOpenId] = useState<string | null>(groupId);
  // Adjust the open group when the route's group changes (state derived from a prop).
  const [prevGroup, setPrevGroup] = useState(groupId);
  if (groupId !== prevGroup) {
    setPrevGroup(groupId);
    if (groupId) setOpenId(groupId);
  }
  useEffect(() => {
    toggleIsland(false);
  }, [slug, toggleIsland]);

  const ringkasan = hitungRingkasanKeseluruhan();
  const pct = ringkasan.persentaseKeseluruhan;
  const mahasiswa = PROFIL_MAHASISWA;

  return (
    <>
      {/* Only the drawer takes a scrim: above 760px the island is sticky chrome
          that is already on screen, and a scrim there would dim the page over
          nothing. */}
      {drawer && islandOpen && (
        <div className="tg-scrim" onClick={() => toggleIsland(false)} aria-hidden="true" />
      )}
      <aside className={cx('tg-island', drawer && islandOpen && 'is-open')} aria-label="Navigasi utama">
        {/* The brand sits beside the customizer trigger; in the rail there is
            only one column, so the pair stacks and both center on the pills. */}
        <div className={cx('tg-row', 'tg-island__top', isRail && 'is-rail')}>
          <Brand />
          <Tooltip label="Pengaturan tampilan" placement={isRail ? 'right' : 'bottom'}>
            <button
              type="button"
              className="tg-btn tg-btn--quiet tg-btn--icon tg-btn--sm"
              onClick={openCustomizer}
              aria-label="Pengaturan tampilan"
            >
              <Icon icon={IconAdjustmentsHorizontal} size={16} />
            </button>
          </Tooltip>
        </div>
        <button
          type="button"
          className="tg-search"
          onClick={openPalette}
          aria-label="Cari materi dan operasi"
        >
          <Icon icon={IconSearch} size={16} />
          <span>Cari materi</span>
          <kbd className="tg-kbd">{MOD_KEY}K</kbd>
        </button>
        <nav className="tg-nav" aria-label="Menu pembelajaran">
          {navSections().map((section) => (
            <div key={section.id} className="contents">
              {section.title && <div className="tg-nav__sec">{section.title}</div>}
              {section.groups.map((group) =>
                group.slug ? (
                  <GroupLink key={group.id} group={group} slug={slug} />
                ) : isRail ? (
                  <GroupFlyout key={group.id} group={group} slug={slug} />
                ) : (
                  <GroupAccordion
                    key={group.id}
                    group={group}
                    slug={slug}
                    open={openId === group.id}
                    onToggle={() => setOpenId((v) => (v === group.id ? null : group.id))}
                  />
                ),
              )}
            </div>
          ))}
        </nav>
        <div className="tg-plan tg-on-color">
          <b>Progres CPMK-051</b>
          <span className="tg-tiny">
            {ringkasan.totalOperasiTuntas} dari {ringkasan.totalOperasiWajib} operasi wajib tuntas
          </span>
          <div
            className="tg-track"
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Persentase ketuntasan operasi wajib"
          >
            <i className="tg-track__fill" style={{ width: `${pct}%` }} />
          </div>
          <Link to={hrefForSlug('materi/daftar-materi')}>Lihat semua materi →</Link>
          <PlanMini />
        </div>
        <Dropdown
          placement="top-start"
          label="Akun mahasiswa"
          trigger={
            <button
              type="button"
              className="tg-user"
              aria-label={`${mahasiswa.nama}, ${mahasiswa.nim}`}
            >
              <Avatar name={mahasiswa.nama} tone="primary" />
              <span className="tg-user__text">
                <b>{mahasiswa.nama}</b>
                <small>
                  {mahasiswa.nim} · {mahasiswa.kelas}
                </small>
              </span>
              <Icon icon={IconChevronDown} size={16} />
            </button>
          }
        >
          <MenuItem icon={IconUser} onSelect={() => void navigate(hrefForSlug('account/profile'))}>
            Profil
          </MenuItem>
          <MenuItem
            icon={IconSettings}
            onSelect={() => void navigate(hrefForSlug('settings/general'))}
          >
            Pengaturan
          </MenuItem>
          <MenuItem icon={IconPalette} onSelect={() => void navigate(hrefForSlug('ui/buttons'))}>
            Kit desain
          </MenuItem>
          <MenuItem icon={IconAdjustmentsHorizontal} onSelect={openCustomizer}>
            Sesuaikan tampilan
          </MenuItem>
          <MenuSeparator />
          <MenuItem icon={IconLogout} onSelect={() => void navigate(hrefForSlug('auth/sign-in'))}>
            Keluar
          </MenuItem>
        </Dropdown>
      </aside>
    </>
  );
}
