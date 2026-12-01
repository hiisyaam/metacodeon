import {
  IconArchive,
  IconCategory,
  IconEye,
  IconPlus,
  IconTrash,
  IconUpload,
} from '@tabler/icons-react';

import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { ListPage } from '@/components/patterns/ListPage';
import { Button, type Column, Stars, Status, Thumb } from '@/components/ui';
import { type Product, products, productSummary, stockStatus } from '@/data/demo';
import { CATEGORIES, categoryIcon, categoryTone } from '@/data/demo/catalog';
import { useGo } from '@/hooks/useGo';
import { fmtDate, fmtMoney, fmtNumber } from '@/lib/format';
import { toast } from '@/lib/toast';

const COLUMNS: Column<Product>[] = [
  {
    key: 'name',
    header: 'Product',
    kind: 'strong',
    sort: 'name',
    cell: (p) => (
      <span className="flex items-center gap-3">
        <Thumb icon={categoryIcon(p.category)} tone={categoryTone(p.category)} />
        <span className="min-w-0">
          <span className="tg-truncate block">{p.name}</span>
          <span className="tg-tiny tg-mono">{p.id}</span>
        </span>
      </span>
    ),
  },
  { key: 'category', header: 'Category', sort: 'category' },
  { key: 'price', header: 'Price', kind: 'num', sort: 'price', cell: (p) => fmtMoney(p.price) },
  { key: 'stock', header: 'Stock', kind: 'num', sort: 'stock', cell: (p) => fmtNumber(p.stock) },
  {
    key: 'stockStatus',
    header: 'Availability',
    sort: (p) => stockStatus(p),
    cell: (p) => <Status value={stockStatus(p)} size="sm" />,
  },
  { key: 'sold', header: 'Sold', kind: 'num', sort: 'sold', cell: (p) => fmtNumber(p.sold) },
  {
    key: 'rating',
    header: 'Rating',
    sort: 'rating',
    cell: (p) =>
      p.reviews ? <Stars value={p.rating} /> : <span className="tg-tiny">No reviews</span>,
  },
  { key: 'updated', header: 'Updated', sort: 'updated', cell: (p) => fmtDate(p.updated, 'short') },
  {
    key: 'status',
    header: 'Status',
    sort: 'status',
    cell: (p) => <Status value={p.status} size="sm" />,
  },
];

export default function ProductsList(): React.JSX.Element {
  const go = useGo();
  return (
    <ListPage<Product>
      title="Products"
      subtitle={`${fmtNumber(productSummary.total)} products across ${CATEGORIES.length} categories.`}
      actions={
        <>
          <Button icon={IconUpload} onClick={() => toast('The CSV importer opens here.')}>
            Import
          </Button>
          <Button variant="accent" icon={IconPlus} to="products/add-product">
            Add product
          </Button>
        </>
      }
      lead={
        <Stagger className="tg-bento">
          <Kpi
            label="Products"
            value={productSummary.total}
            tone="butter"
            foot={`${productSummary.active} active, ${productSummary.draft} drafts`}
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
            foot={`${productSummary.backorders} backorders waiting`}
          />
          <Kpi label="Restocks due" value={productSummary.restocksDue} foot="In the next 14 days" />
        </Stagger>
      }
      columns={COLUMNS}
      rows={products}
      rowKey={(p) => p.id}
      searchKeys={['name', 'id', 'category']}
      searchPlaceholder="Search products or SKUs"
      filters={[
        {
          id: 'category',
          label: 'Category',
          icon: IconCategory,
          options: CATEGORIES.map((c) => ({ value: c, label: c })),
          get: (p) => p.category,
        },
      ]}
      tabs={[
        { id: 'all', label: 'All' },
        { id: 'active', label: 'Active', filter: (p) => p.status === 'active' },
        { id: 'draft', label: 'Draft', filter: (p) => p.status === 'draft' },
        { id: 'low', label: 'Low stock', filter: (p) => stockStatus(p) === 'low stock' },
        { id: 'out', label: 'Out of stock', filter: (p) => stockStatus(p) === 'out of stock' },
      ]}
      bulkActions={[
        { label: 'Publish', icon: IconEye },
        { label: 'Archive', icon: IconArchive },
        { label: 'Delete', icon: IconTrash, danger: true },
      ]}
      onRowClick={() => go('products/product-detail')}
      caption="Products"
    />
  );
}
