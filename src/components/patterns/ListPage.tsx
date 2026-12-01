/*
 * The list archetype: search, filters, tabs, a sortable table with selection
 * and bulk actions, and pagination. A page hands it columns, rows and copy and
 * is otherwise thin. State (query, filters, sort, selection, page) is local.
 */
import { IconInbox } from '@tabler/icons-react';
import { useMemo, useState } from 'react';

import { PageHead } from '@/components/shell/PageHead';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { type IconComponent } from '@/components/ui/Icon';
import { SearchInput } from '@/components/ui/Input';
import { Pagination } from '@/components/ui/Pagination';
import { FilterSelect } from '@/components/ui/Select';
import { Table, type Column } from '@/components/ui/Table';
import { Tabs, type TabItem } from '@/components/ui/Tabs';
import { toast } from '@/lib/toast';

export interface ListFilter<T> {
  id: string;
  label: string;
  /** Sits in front of the filter's name on its pill. */
  icon?: IconComponent;
  options: { value: string; label: string }[];
  get: (row: T) => string;
}

export interface ListTab<T> {
  id: string;
  label: string;
  filter?: (row: T) => boolean;
}

export interface BulkAction {
  label: string;
  icon?: IconComponent;
  danger?: boolean;
  onClick?: (keys: string[]) => void;
}

export interface ListPageProps<T> {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  /** Tiles rendered above the table (KPIs, alerts). */
  lead?: React.ReactNode;
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  searchKeys?: (keyof T)[];
  searchPlaceholder?: string;
  filters?: ListFilter<T>[];
  tabs?: ListTab<T>[];
  pageSize?: number;
  selectable?: boolean;
  bulkActions?: BulkAction[];
  onRowClick?: (row: T) => void;
  emptyTitle?: string;
  emptyText?: string;
  emptyIcon?: IconComponent;
  toolbar?: React.ReactNode;
  caption?: string;
  /** Extra content after the table, inside the tile. */
  foot?: React.ReactNode;
}

export function ListPage<T>({
  title,
  subtitle,
  actions,
  lead,
  columns,
  rows,
  rowKey,
  searchKeys = [],
  searchPlaceholder = 'Search',
  filters = [],
  tabs,
  pageSize = 10,
  selectable = true,
  bulkActions = [],
  onRowClick,
  emptyTitle = 'Nothing here yet',
  emptyText = 'Try another search or clear the filters.',
  emptyIcon = IconInbox,
  toolbar,
  caption,
  foot,
}: ListPageProps<T>): React.JSX.Element {
  const [q, setQ] = useState('');
  const [tab, setTab] = useState(tabs?.[0]?.id ?? 'all');
  const [filterValues, setFilterValues] = useState<Record<string, string>>({});
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const t = tabs?.find((x) => x.id === tab);
    return rows.filter((row) => {
      if (t?.filter && !t.filter(row)) return false;
      for (const f of filters) {
        const v = filterValues[f.id];
        if (v && f.get(row) !== v) return false;
      }
      if (!needle) return true;
      return searchKeys.some((k) =>
        String(row[k] ?? '')
          .toLowerCase()
          .includes(needle),
      );
    });
  }, [rows, q, tab, tabs, filters, filterValues, searchKeys]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, pageCount);
  const visible = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const tabItems: TabItem<string>[] | undefined = tabs?.map((t) => ({
    id: t.id,
    label: t.label,
    count: t.filter ? rows.filter(t.filter).length : rows.length,
  }));

  const runBulk = (a: BulkAction): void => {
    const keys = [...selected];
    if (a.onClick) a.onClick(keys);
    else toast({ text: `${a.label}: ${keys.length} selected`, tone: a.danger ? 'bad' : 'good' });
    setSelected(new Set());
  };

  return (
    <>
      <PageHead title={title} subtitle={subtitle} actions={actions} />
      {lead}
      <section className="tg-tile">
        <div className="tg-toolbar">
          <div className="tg-toolbar__controls">
            {searchKeys.length > 0 && (
              <SearchInput
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setPage(1);
                }}
                wrapClassName="tg-toolbar__search"
              />
            )}
            {filters.map((f) => (
              <FilterSelect
                key={f.id}
                label={f.label}
                icon={f.icon}
                aria-label={f.label}
                options={f.options}
                value={filterValues[f.id] ?? ''}
                onChange={(v) => {
                  setFilterValues((prev) => ({ ...prev, [f.id]: v }));
                  setPage(1);
                }}
              />
            ))}
            {toolbar}
          </div>
          {tabItems && (
            <Tabs
              tabs={tabItems}
              value={tab}
              onChange={(id) => {
                setTab(id);
                setPage(1);
              }}
              label="Filter"
              className="tg-toolbar__tabs"
            />
          )}
        </div>
        {selected.size > 0 && bulkActions.length > 0 && (
          <div
            className="tg-row tg-inset"
            style={{ padding: '8px 8px 8px 16px' }}
            role="toolbar"
            aria-label="Bulk actions"
          >
            <span className="font-semibold">{selected.size} selected</span>
            <span className="tg-grow" />
            {bulkActions.map((a) => (
              <Button
                key={a.label}
                size="sm"
                variant={a.danger ? 'danger' : 'ink'}
                icon={a.icon}
                onClick={() => runBulk(a)}
              >
                {a.label}
              </Button>
            ))}
            <Button size="sm" variant="quiet" onClick={() => setSelected(new Set())}>
              Clear
            </Button>
          </div>
        )}
        <Table
          columns={columns}
          rows={visible}
          rowKey={rowKey}
          selectable={selectable}
          selected={selected}
          onSelect={setSelected}
          onRowClick={onRowClick}
          caption={caption}
          empty={<EmptyState icon={emptyIcon} title={emptyTitle} text={emptyText} />}
        />
        {filtered.length > pageSize && (
          <Pagination
            page={safePage}
            pageCount={pageCount}
            onChange={setPage}
            total={filtered.length}
            pageSize={pageSize}
          />
        )}
        {filtered.length > 0 && filtered.length <= pageSize && (
          <span className="tg-tiny">
            {filtered.length} of {rows.length}
          </span>
        )}
        {foot}
      </section>
    </>
  );
}
