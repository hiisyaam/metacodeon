/*
 * Scaffolding for the Design kit pages: a tile with a description, labeled
 * rows of specimens, a canvas-colored well for on-canvas variants, and a
 * token swatch that reads its resolved value live.
 */
import { type ReactNode, useSyncExternalStore } from 'react';

import { Tile, type TileTone } from '@/components/ui/Tile';
import { cx } from '@/lib/cx';

export interface KitTileProps {
  title: ReactNode;
  description?: ReactNode;
  span?: number;
  tone?: TileTone;
  className?: string;
  id?: string;
  children: ReactNode;
}

export function KitTile({
  title,
  description,
  span = 6,
  tone,
  className,
  id,
  children,
}: KitTileProps): React.JSX.Element {
  return (
    <Tile id={id} title={title} span={span} tone={tone} className={cx('tg-kit', className)}>
      {description && <p className="tg-kit__desc">{description}</p>}
      {children}
    </Tile>
  );
}

export function KitRow({
  label,
  children,
  stack,
  className,
}: {
  label: ReactNode;
  children: ReactNode;
  stack?: boolean;
  className?: string;
}): React.JSX.Element {
  return (
    <div className={cx('tg-kit__row', className)}>
      <span className="tg-kit__label">{label}</span>
      <div className={cx('tg-kit__items', stack && 'tg-kit__items--stack')}>{children}</div>
    </div>
  );
}

export function KitNote({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}): React.JSX.Element {
  return <p className={cx('tg-kit__note', className)}>{children}</p>;
}

/** A canvas-colored well: what a component looks like outside a tile. */
export function OnCanvas({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}): React.JSX.Element {
  return <div className={cx('tg-kit__canvas tg-on-bg', className)}>{children}</div>;
}

function subscribe(cb: () => void): () => void {
  window.addEventListener('tg:change', cb);
  return () => window.removeEventListener('tg:change', cb);
}

/**
 * A color as a hex code. A custom property holding a mix reads back as the
 * mix expression itself, which printed as three lines of source in a swatch,
 * so anything that is not already hex is resolved through a probe element.
 */
function toHex(value: string): string {
  if (!value || /^#[0-9a-f]{3,8}$/i.test(value)) return value;
  const probe = document.createElement('i');
  probe.style.color = value;
  if (!probe.style.color) return value;
  document.body.append(probe);
  const color = getComputedStyle(probe).color;
  probe.remove();
  const [r, g, b, a] = color.match(/[\d.]+/g)?.map(Number) ?? [];
  if (r === undefined || g === undefined || b === undefined) return value;
  /* The rgb form reads 0 to 255, the srgb color form reads 0 to 1. */
  const scale = color.startsWith('color(') ? 255 : 1;
  const hex = (n: number): string => Math.round(n).toString(16).padStart(2, '0');
  const alpha = a !== undefined && a < 1 ? hex(a * 255) : '';
  return `#${hex(r * scale)}${hex(g * scale)}${hex(b * scale)}${alpha}`;
}

function readToken(token: string): string {
  if (typeof document === 'undefined') return '';
  return toHex(getComputedStyle(document.documentElement).getPropertyValue(`--tg-${token}`).trim());
}

/** A role swatch. The value shown is the computed one, so it follows the theme. */
export function Swatch({
  name,
  token,
  className,
}: {
  name: ReactNode;
  token: string;
  className?: string;
}): React.JSX.Element {
  const value = useSyncExternalStore(
    subscribe,
    () => readToken(token),
    () => '',
  );
  return (
    <div className={cx('tg-sw', className)}>
      <i style={{ background: `var(--tg-${token})` }} aria-hidden="true" />
      <span>
        <b>{name}</b>
        {value.toUpperCase()}
      </span>
    </div>
  );
}
