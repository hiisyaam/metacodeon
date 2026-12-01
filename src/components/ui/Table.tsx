import { IconArrowsSort, IconSortAscending, IconSortDescending } from '@tabler/icons-react';
import { useMemo, useState } from 'react';

import { cx } from '@/lib/cx';

import { Checkbox } from './Checkbox';
import { Icon } from './Icon';

export interface Column<T> {
  key: string;
  header: React.ReactNode;
  /** What a column with no visible header is called, for a reader. An action
   *  column still owes its cells a name (WCAG 1.3.1): pass it here. */
  srHeader?: string;
  cell?: (row: T, index: number) => React.ReactNode;
  /** Sort by this accessor; a string is a property name, a function a comparator key. */
  sort?: keyof T | ((row: T) => string | number);
  align?: 'start' | 'end';
  width?: number | string;
  className?: string;
  /** Column semantics: "id" muted, "num" tabular right-aligned, "strong" bold. */
  kind?: 'id' | 'num' | 'strong';
}

export interface TableProps<T> {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  selectable?: boolean;
  selected?: Set<string>;
  onSelect?: (next: Set<string>) => void;
  onRowClick?: (row: T) => void;
  sticky?: boolean;
  caption?: string;
  className?: string;
  sort?: { key: string; dir: 'asc' | 'desc' } | null;
  onSort?: (s: { key: string; dir: 'asc' | 'desc' } | null) => void;
  empty?: React.ReactNode;
  rowClassName?: (row: T) => string | undefined;
}

function accessor<T>(col: Column<T>): ((row: T) => string | number) | null {
  if (!col.sort) return null;
  if (typeof col.sort === 'function') return col.sort;
  const k = col.sort;
  return (row: T) => {
    const v = row[k];
    return typeof v === 'number' ? v : String(v ?? '');
  };
}

/** Sortable headers, selection, an optional sticky header; rows are plain arrays. */
function cellText(v: unknown): string {
  return typeof v === 'string'
    ? v
    : typeof v === 'number' || typeof v === 'boolean'
      ? String(v)
      : '';
}

export function Table<T>({
  columns,
  rows,
  rowKey,
  selectable,
  selected,
  onSelect,
  onRowClick,
  sticky,
  caption,
  className,
  sort: sortProp,
  onSort,
  empty,
  rowClassName,
}: TableProps<T>): React.JSX.Element {
  const [sortState, setSortState] = useState<{ key: string; dir: 'asc' | 'desc' } | null>(null);
  const sort = sortProp === undefined ? sortState : sortProp;
  const setSort = onSort ?? setSortState;

  const sorted = useMemo(() => {
    if (!sort) return rows;
    const col = columns.find((c) => c.key === sort.key);
    const get = col ? accessor(col) : null;
    if (!get) return rows;
    const dir = sort.dir === 'asc' ? 1 : -1;
    return [...rows].sort((a, b) => {
      const x = get(a);
      const y = get(b);
      if (typeof x === 'number' && typeof y === 'number') return (x - y) * dir;
      return String(x).localeCompare(String(y)) * dir;
    });
  }, [rows, sort, columns]);

  const keys = sorted.map(rowKey);
  const allSelected = selectable && keys.length > 0 && keys.every((k) => selected?.has(k));
  const someSelected = selectable && !allSelected && keys.some((k) => selected?.has(k));

  const toggleAll = (): void => {
    if (!onSelect) return;
    onSelect(allSelected ? new Set() : new Set(keys));
  };
  const toggle = (k: string): void => {
    if (!onSelect) return;
    const next = new Set(selected);
    if (next.has(k)) next.delete(k);
    else next.add(k);
    onSelect(next);
  };
  const cycle = (key: string): void => {
    if (sort?.key !== key) setSort({ key, dir: 'asc' });
    else if (sort.dir === 'asc') setSort({ key, dir: 'desc' });
    else setSort(null);
  };

  return (
    <div className="tg-tablewrap">
      <table className={cx('tg-table', sticky && 'tg-table--sticky', className)}>
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr>
            {selectable && (
              <th className="tg-table__check">
                <Checkbox
                  size="sm"
                  checked={!!allSelected}
                  indeterminate={!!someSelected}
                  onChange={toggleAll}
                  aria-label="Select all rows"
                />
              </th>
            )}
            {columns.map((c) => {
              const sortable = !!c.sort;
              const active = sort?.key === c.key;
              return (
                <th
                  key={c.key}
                  scope="col"
                  style={{
                    width: c.width,
                    textAlign: c.align === 'end' || c.kind === 'num' ? 'end' : undefined,
                  }}
                  className={cx(active && 'is-sorted', c.className)}
                  aria-sort={
                    active ? (sort?.dir === 'asc' ? 'ascending' : 'descending') : undefined
                  }
                >
                  {c.header === '' || c.header == null ? (
                    <span className="sr-only">{c.srHeader ?? 'Actions'}</span>
                  ) : sortable ? (
                    <button type="button" onClick={() => cycle(c.key)}>
                      {c.header}
                      <Icon
                        icon={
                          active
                            ? sort?.dir === 'asc'
                              ? IconSortAscending
                              : IconSortDescending
                            : IconArrowsSort
                        }
                        size={13}
                      />
                    </button>
                  ) : (
                    c.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sorted.length === 0 && (
            <tr>
              <td
                colSpan={columns.length + (selectable ? 1 : 0)}
                style={{ whiteSpace: 'normal', height: 'auto', padding: 0 }}
              >
                {empty}
              </td>
            </tr>
          )}
          {sorted.map((row, i) => {
            const k = rowKey(row);
            const isSel = !!selected?.has(k);
            return (
              <tr
                key={k}
                className={cx(
                  isSel && 'is-selected',
                  onRowClick && 'is-clickable',
                  rowClassName?.(row),
                )}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
              >
                {selectable && (
                  <td className="tg-table__check" onClick={(e) => e.stopPropagation()}>
                    <Checkbox
                      size="sm"
                      checked={isSel}
                      onChange={() => toggle(k)}
                      aria-label={`Select row ${k}`}
                    />
                  </td>
                )}
                {columns.map((c) => (
                  <td
                    key={c.key}
                    className={cx(
                      c.kind && `tg-table__${c.kind}`,
                      c.align === 'end' && 'tg-table__num',
                      c.className,
                    )}
                  >
                    {c.cell ? c.cell(row, i) : cellText((row as Record<string, unknown>)[c.key])}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
