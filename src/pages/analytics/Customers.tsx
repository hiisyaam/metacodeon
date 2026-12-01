import { IconCalendar } from '@tabler/icons-react';

import { Chart } from '@/components/charts';
import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { PageHead } from '@/components/shell/PageHead';
import { Avatar, Button, Chip, type Column, Table, Tile } from '@/components/ui';
import { analytics, type Customer, customers, customerSummary } from '@/data/demo';
import { fmtDate, fmtMoney, fmtNumber } from '@/lib/format';

const top = [...customers].sort((a, b) => b.spent - a.spent).slice(0, 6);
const segments = analytics.ltv;

const COLUMNS: Column<Customer>[] = [
  {
    key: 'name',
    header: 'Customer',
    kind: 'strong',
    cell: (c) => (
      <span className="tg-table__who">
        <Avatar name={c.name} tone={c.tone} size="sm" />
        {c.name}
      </span>
    ),
  },
  {
    key: 'segment',
    header: 'Segment',
    cell: (c) => (
      <Chip
        tone={c.segment === 'vip' ? 'info' : c.segment === 'new' ? 'warn' : 'neutral'}
        size="sm"
      >
        {c.segment}
      </Chip>
    ),
  },
  { key: 'orders', header: 'Orders', kind: 'num' },
  { key: 'spent', header: 'Lifetime', kind: 'num', cell: (c) => <b>{fmtMoney(c.spent)}</b> },
  { key: 'lastOrder', header: 'Last order', cell: (c) => fmtDate(c.lastOrder, 'short') },
];

export default function CustomerCohorts(): React.JSX.Element {
  const heat = analytics.cohorts.rows.map((r) => ({
    name: r.cohort,
    data: analytics.cohorts.months.map((m, i) => ({ x: m, y: r.retention[i] ?? 0 })),
  }));
  return (
    <>
      <PageHead
        title="Customer cohorts"
        subtitle="Retention by signup month and lifetime value by segment."
        actions={
          <Button variant="ghost" icon={IconCalendar}>
            Last 6 months
          </Button>
        }
      />
      <Stagger className="tg-bento">
        <Kpi label="Customers" value={customerSummary.total} tone="butter" foot="All time" />
        <Kpi
          label="New this month"
          value={customerSummary.newThisMonth}
          foot="First order in the month"
        />
        <Kpi
          label="Returning"
          value={customerSummary.returningPct}
          suffix="%"
          foot="Share of orders"
        />
        <Kpi
          label="Lifetime value"
          value={customerSummary.avgLifetime}
          format={fmtMoney}
          foot="Average per customer"
        />

        <Tile span={8} title="Retention by cohort">
          <Chart
            type="heatmap"
            series={heat}
            height={300}
            unit="%"
            label="Retention by signup cohort and month"
          />
          <p className="tg-tiny">
            Each row is a signup month; each column is months since signup. Cells hold the share
            still ordering.
          </p>
        </Tile>
        <Tile span={4} title="Lifetime value by segment">
          <Chart
            type="bar"
            horizontal
            values
            series={[{ name: 'Lifetime value', data: segments.map((s) => s.value) }]}
            categories={segments.map((s) => s.label)}
            height={200}
            unit=""
            label="Lifetime value by segment"
          />
          <ul className="tg-list tg-list--lined">
            {segments.map((s) => (
              <li key={s.segment}>
                <span className="tg-list__name">{s.label}</span>
                <span className="tg-tiny">{fmtNumber(s.customers)} customers</span>
              </li>
            ))}
          </ul>
        </Tile>

        <Tile
          span={7}
          title="Top customers"
          more={{ label: 'All customers', to: 'customers/list' }}
        >
          <Table<Customer>
            columns={COLUMNS}
            rows={top}
            rowKey={(c) => c.id}
            caption="Customers by lifetime spend"
          />
        </Tile>
        <Tile span={5} title="Customers by segment">
          <Chart
            type="donut"
            series={segments.map((s) => s.customers)}
            labels={segments.map((s) => s.label)}
            height={260}
            legend
            centerLabel="Customers"
            centerValue={fmtNumber(customerSummary.total)}
            label="Customers by segment"
          />
        </Tile>
      </Stagger>
    </>
  );
}
