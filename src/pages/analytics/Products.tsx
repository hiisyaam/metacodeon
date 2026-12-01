import { IconCalendar, IconStar } from '@tabler/icons-react';

import { Chart } from '@/components/charts';
import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { PageHead } from '@/components/shell/PageHead';
import { Button, type Column, Icon, Status, Table, Thumb, Tile } from '@/components/ui';
import { type Product, products, productSummary, stockStatus } from '@/data/demo';
import { categoryIcon, categoryTone } from '@/data/demo/catalog';
import { fmtCompact, fmtMoney, fmtNumber } from '@/lib/format';

const active = products.filter((p) => p.status === 'active');
const bySold = [...active].sort((a, b) => b.sold - a.sold);
const units = active.reduce((s, p) => s + p.sold, 0);
const revenue = active.reduce((s, p) => s + p.sold * p.price, 0);
const rated = active.filter((p) => p.reviews > 0);
const avgRating = rated.reduce((s, p) => s + p.rating, 0) / Math.max(1, rated.length);
const categories = [...new Set(active.map((p) => p.category))].map((c) => ({
  name: c,
  units: active.filter((p) => p.category === c).reduce((s, p) => s + p.sold, 0),
}));

const COLUMNS: Column<Product>[] = [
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
  { key: 'sold', header: 'Units', kind: 'num', sort: 'sold', cell: (p) => fmtNumber(p.sold) },
  {
    key: 'revenue',
    header: 'Revenue',
    kind: 'num',
    sort: (p) => p.sold * p.price,
    cell: (p) => <b>{fmtMoney(p.sold * p.price)}</b>,
  },
  {
    key: 'rating',
    header: 'Rating',
    kind: 'num',
    sort: 'rating',
    cell: (p) => (
      <span className="inline-flex items-center gap-1">
        <Icon icon={IconStar} size={14} />
        {p.rating.toFixed(1)}
      </span>
    ),
  },
  {
    key: 'stock',
    header: 'Stock',
    sort: 'stock',
    cell: (p) => <Status value={stockStatus(p)} size="sm" />,
  },
];

export default function ProductPerformance(): React.JSX.Element {
  return (
    <>
      <PageHead
        title="Product performance"
        subtitle="Units, revenue and ratings by product and category for the month."
        actions={
          <Button variant="ghost" icon={IconCalendar}>
            This month
          </Button>
        }
      />
      <Stagger className="tg-bento">
        <Kpi
          label="Units sold"
          value={units}
          tone="butter"
          foot={`Across ${fmtNumber(productSummary.active)} active products`}
        />
        <Kpi label="Product revenue" value={revenue} format={fmtMoney} foot="Before discounts" />
        <Kpi
          label="Average rating"
          value={avgRating}
          format={(v) => v.toFixed(2)}
          foot={`${fmtNumber(rated.reduce((s, p) => s + p.reviews, 0))} reviews`}
        />
        <Kpi
          label="Low stock"
          value={productSummary.lowStock}
          tone="coral"
          foot={`${productSummary.outOfStock} out of stock`}
        />

        <Tile span={7} title="Top sellers">
          <Chart
            type="bar"
            horizontal
            values
            series={[{ name: 'Units', data: bySold.slice(0, 8).map((p) => p.sold) }]}
            categories={bySold.slice(0, 8).map((p) => p.name)}
            height={300}
            label="Top eight products by units"
          />
        </Tile>
        <Tile span={5} title="Units by category">
          <Chart
            type="donut"
            series={categories.map((c) => c.units)}
            labels={categories.map((c) => c.name)}
            height={300}
            legend
            centerLabel="Units"
            centerValue={fmtCompact(units)}
            label="Units by category"
          />
        </Tile>

        <Tile span={12} title="All products">
          <Table<Product>
            columns={COLUMNS}
            rows={bySold}
            rowKey={(p) => p.id}
            caption="Product performance this month"
          />
        </Tile>
      </Stagger>
    </>
  );
}
