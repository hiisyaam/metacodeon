import { IconArrowsExchange, IconCategory, IconPackageImport } from '@tabler/icons-react';

import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { ListPage } from '@/components/patterns/ListPage';
import { type Column, Status, Thumb } from '@/components/ui';
import {
  inventory,
  type InventoryItem,
  type Product,
  productById,
  productSummary,
  stockStatus,
} from '@/data/demo';
import { CATEGORIES, categoryIcon, categoryTone } from '@/data/demo/catalog';
import { fmtDate, fmtNumber } from '@/lib/format';
import { toast } from '@/lib/toast';

interface Row extends InventoryItem {
  product: Product;
  total: number;
  name: string;
  category: string;
}

const rows: Row[] = inventory
  .map((i) => {
    const product = productById(i.productId);
    return product
      ? {
          ...i,
          product,
          total: i.studio + i.warehouse,
          name: product.name,
          category: product.category,
        }
      : null;
  })
  .filter((r): r is Row => r !== null);

const onHand = rows.reduce((s, r) => s + r.total, 0);
const incoming = rows.reduce((s, r) => s + r.incoming, 0);

const COLUMNS: Column<Row>[] = [
  {
    key: 'name',
    header: 'Product',
    kind: 'strong',
    sort: 'name',
    cell: (r) => (
      <span className="flex items-center gap-3">
        <Thumb icon={categoryIcon(r.category)} tone={categoryTone(r.category)} />
        <span className="min-w-0">
          <span className="tg-truncate block">{r.name}</span>
          <span className="tg-tiny tg-mono">{r.productId}</span>
        </span>
      </span>
    ),
  },
  {
    key: 'studio',
    header: 'Studio',
    kind: 'num',
    sort: 'studio',
    cell: (r) => fmtNumber(r.studio),
  },
  {
    key: 'warehouse',
    header: 'Warehouse',
    kind: 'num',
    sort: 'warehouse',
    cell: (r) => fmtNumber(r.warehouse),
  },
  {
    key: 'total',
    header: 'On hand',
    kind: 'num',
    sort: 'total',
    cell: (r) => <b>{fmtNumber(r.total)}</b>,
  },
  {
    key: 'incoming',
    header: 'Incoming',
    kind: 'num',
    sort: 'incoming',
    cell: (r) => (r.incoming ? `+${fmtNumber(r.incoming)}` : '—'),
  },
  {
    key: 'restock',
    header: 'Due',
    cell: (r) => (r.product.restock ? fmtDate(r.product.restock, 'short') : '—'),
  },
  { key: 'reorderPoint', header: 'Reorder at', kind: 'num' },
  {
    key: 'status',
    header: 'Status',
    sort: (r) => stockStatus(r.product),
    cell: (r) => <Status value={stockStatus(r.product)} size="sm" />,
  },
];

export default function InventoryPage(): React.JSX.Element {
  return (
    <ListPage<Row>
      title="Inventory"
      subtitle="Stock by location, with what is on the way and when. Transfers move units between the studio and the warehouse."
      lead={
        <Stagger className="tg-bento">
          <Kpi label="Units on hand" value={onHand} tone="butter" foot="Studio and warehouse" />
          <Kpi
            label="Incoming"
            value={incoming}
            foot={`${productSummary.restocksDue} deliveries due`}
          />
          <Kpi
            label="Low stock"
            value={productSummary.lowStock}
            foot={`Under ${productSummary.lowStockThreshold} units`}
          />
          <Kpi
            label="Out of stock"
            value={productSummary.outOfStock}
            tone="coral"
            foot={`${productSummary.backorders} backorders`}
          />
        </Stagger>
      }
      columns={COLUMNS}
      rows={rows}
      rowKey={(r) => r.productId}
      searchKeys={['name', 'productId']}
      searchPlaceholder="Search stock"
      filters={[
        {
          id: 'category',
          label: 'Category',
          icon: IconCategory,
          options: CATEGORIES.map((c) => ({ value: c, label: c })),
          get: (r) => r.category,
        },
      ]}
      tabs={[
        { id: 'all', label: 'All' },
        { id: 'low', label: 'Low', filter: (r) => stockStatus(r.product) === 'low stock' },
        { id: 'out', label: 'Out', filter: (r) => stockStatus(r.product) === 'out of stock' },
        { id: 'incoming', label: 'Incoming', filter: (r) => r.incoming > 0 },
      ]}
      bulkActions={[
        { label: 'Transfer', icon: IconArrowsExchange },
        { label: 'Reorder', icon: IconPackageImport },
      ]}
      onRowClick={(r) => toast(`${r.name}: ${r.total} on hand, ${r.incoming} incoming.`)}
      caption="Inventory by location"
    />
  );
}
