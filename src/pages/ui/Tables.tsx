import { IconArchive, IconDownload, IconPackage, IconTrash } from '@tabler/icons-react';
import { useMemo, useState } from 'react';

import { KitNote, KitRow, KitTile } from '@/components/kit/Kit';
import { Stagger } from '@/components/motion/Stagger';
import { PageHead } from '@/components/shell/PageHead';
import {
  Button,
  type Column,
  EmptyState,
  Pagination,
  Segmented,
  Status,
  Table,
  Thumb,
} from '@/components/ui';
import { type Product, products, stockStatus } from '@/data/demo';
import { categoryIcon, categoryTone } from '@/data/demo/catalog';
import { useAxis } from '@/hooks/useAxis';
import { fmtDate, fmtMoney, fmtNumber } from '@/lib/format';
import { set } from '@/lib/theme';
import { toast } from '@/lib/toast';

const PAGE = 8;

const COLUMNS: Column<Product>[] = [
  { key: 'id', header: 'SKU', kind: 'id', sort: 'id', width: 96 },
  {
    key: 'name',
    header: 'Product',
    kind: 'strong',
    sort: 'name',
    cell: (p) => (
      <span className="flex items-center gap-3">
        <Thumb icon={categoryIcon(p.category)} tone={categoryTone(p.category)} />
        <span className="tg-truncate">{p.name}</span>
      </span>
    ),
  },
  { key: 'category', header: 'Category', sort: 'category' },
  { key: 'price', header: 'Price', kind: 'num', sort: 'price', cell: (p) => fmtMoney(p.price) },
  { key: 'stock', header: 'Stock', kind: 'num', sort: 'stock', cell: (p) => fmtNumber(p.stock) },
  {
    key: 'status',
    header: 'Status',
    sort: (p) => stockStatus(p),
    cell: (p) => <Status value={stockStatus(p)} size="sm" />,
  },
  { key: 'sold', header: 'Sold', kind: 'num', sort: 'sold', cell: (p) => fmtNumber(p.sold) },
  { key: 'updated', header: 'Updated', sort: 'updated', cell: (p) => fmtDate(p.updated, 'short') },
];

export default function Tables(): React.JSX.Element {
  const density = useAxis('density');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [sort, setSort] = useState<{ key: string; dir: 'asc' | 'desc' } | null>({
    key: 'sold',
    dir: 'desc',
  });

  const sorted = useMemo(() => {
    if (!sort) return products;
    const col = COLUMNS.find((c) => c.key === sort.key);
    const get = (p: Product): string | number => {
      const s = col?.sort;
      if (!s) return '';
      return typeof s === 'function' ? s(p) : p[s]!;
    };
    const dir = sort.dir === 'asc' ? 1 : -1;
    return [...products].sort((a, b) => {
      const x = get(a);
      const y = get(b);
      return (
        (typeof x === 'number' && typeof y === 'number'
          ? x - y
          : String(x).localeCompare(String(y))) * dir
      );
    });
  }, [sort]);

  const pageCount = Math.max(1, Math.ceil(sorted.length / PAGE));
  const rows = sorted.slice((page - 1) * PAGE, page * PAGE);

  return (
    <>
      <PageHead
        title="Tables"
        subtitle="One headless table over plain arrays: sortable headers, selection, a sticky header and pagination. Rows are 52px, or 44px in compact."
      />
      <Stagger className="tg-bento">
        <KitTile
          title="Products"
          span={12}
          description="Sort by any header, select rows for a bulk action, click a row to open it. The data is the shared demo catalog, so it matches the products pages."
        >
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <Segmented
              label="Density"
              size="sm"
              value={density}
              onChange={(v) => set('density', v)}
              options={[
                { value: 'comfortable', label: 'Comfortable' },
                { value: 'compact', label: 'Compact' },
              ]}
            />
            <span className="tg-tiny">
              {selected.size ? `${selected.size} selected` : 'Nothing selected'}
            </span>
            {selected.size > 0 && (
              <span className="flex gap-2">
                <Button
                  size="sm"
                  variant="soft"
                  icon={IconDownload}
                  onClick={() => toast(`Exporting ${selected.size} products.`)}
                >
                  Export
                </Button>
                <Button
                  size="sm"
                  variant="soft"
                  icon={IconArchive}
                  onClick={() => toast(`Archived ${selected.size} products.`)}
                >
                  Archive
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  icon={IconTrash}
                  onClick={() => setSelected(new Set())}
                >
                  Delete
                </Button>
              </span>
            )}
          </div>
          <Table<Product>
            columns={COLUMNS}
            rows={rows}
            rowKey={(p) => p.id}
            selectable
            selected={selected}
            onSelect={setSelected}
            sort={sort}
            onSort={(s) => {
              setSort(s);
              setPage(1);
            }}
            onRowClick={(p) => toast({ text: `Opened ${p.name}.` })}
            caption="Products in the demo catalog"
          />
          <div className="mt-3">
            <Pagination
              page={page}
              pageCount={pageCount}
              onChange={setPage}
              total={sorted.length}
              pageSize={PAGE}
            />
          </div>
        </KitTile>

        <KitTile
          title="Sticky header"
          description="Inside a scrolling well the header stays put. The wrapper scrolls horizontally on narrow screens; the page never does."
        >
          <div className="tg-inset max-h-72 overflow-auto">
            <Table<Product>
              columns={COLUMNS.slice(0, 5)}
              rows={products}
              rowKey={(p) => p.id}
              sticky
              caption="All products, sticky header"
            />
          </div>
        </KitTile>

        <KitTile
          title="Empty and compact"
          description="With no rows the table shows an empty state in place of the body. Compact mode is a density switch on the root, never a prop."
        >
          <Table<Product>
            columns={COLUMNS.slice(0, 4)}
            rows={[]}
            rowKey={(p) => p.id}
            caption="No products"
            empty={
              <EmptyState
                icon={IconPackage}
                title="No products match"
                text="Try fewer filters, or add a product."
                action={
                  <Button size="sm" variant="primary">
                    Add product
                  </Button>
                }
              />
            }
          />
          <KitRow label="Cells" className="mt-3">
            <span className="tg-tiny">
              Three cell kinds: id (mono), strong (the row's name) and num (tabular, right-aligned).
              Everything else is plain text.
            </span>
          </KitRow>
          <KitNote>
            The list archetype wraps this table with search, filters, tabs and bulk actions. Every
            list page in the inventory is that archetype.
          </KitNote>
        </KitTile>
      </Stagger>
    </>
  );
}
