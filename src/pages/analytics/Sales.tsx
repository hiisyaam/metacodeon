import { IconCalendar, IconDownload } from '@tabler/icons-react';

import { Chart } from '@/components/charts';
import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { PageHead } from '@/components/shell/PageHead';
import { Button, type Column, Table, Tile } from '@/components/ui';
import { analytics, orderSummary } from '@/data/demo';
import { fmtCompact, fmtMoney, fmtNumber, fmtPercent } from '@/lib/format';
import { toast } from '@/lib/toast';

type Channel = (typeof analytics.channels)[number];

const CHANNEL_COLUMNS: Column<Channel>[] = [
  { key: 'name', header: 'Channel', kind: 'strong' },
  { key: 'sessions', header: 'Sessions', kind: 'num', cell: (c) => fmtNumber(c.sessions) },
  { key: 'orders', header: 'Orders', kind: 'num', cell: (c) => fmtNumber(c.orders) },
  {
    key: 'conversionPct',
    header: 'Conversion',
    kind: 'num',
    cell: (c) => fmtPercent(c.conversionPct),
  },
  { key: 'aov', header: 'Avg order', kind: 'num', cell: (c) => fmtMoney(c.aov) },
  { key: 'revenue', header: 'Revenue', kind: 'num', cell: (c) => <b>{fmtMoney(c.revenue)}</b> },
];

export default function Sales(): React.JSX.Element {
  const rev = analytics.revenue;
  const hours = analytics.hourly.map((_, i) => `${String(i).padStart(2, '0')}:00`);
  return (
    <>
      <PageHead
        title="Sales"
        subtitle="Revenue, average order and conversion by channel for the current month."
        actions={
          <>
            <Button variant="ghost" icon={IconCalendar}>
              This month
            </Button>
            <Button
              icon={IconDownload}
              onClick={() => toast({ text: 'Sales export started.', tone: 'good' })}
            >
              Export
            </Button>
          </>
        }
      />
      <Stagger className="tg-bento">
        <Kpi
          label="Revenue"
          value={rev.month}
          format={fmtMoney}
          delta={rev.deltaPct}
          tone="butter"
          foot={`Goal ${fmtMoney(rev.goal)}`}
        />
        <Kpi
          label="Orders"
          value={orderSummary.month}
          delta={orderSummary.deltaPct}
          foot={`${orderSummary.fulfilledPct}% fulfilled`}
        />
        <Kpi
          label="Average order"
          value={analytics.aov.value}
          format={fmtMoney}
          delta={analytics.aov.deltaPct}
          foot="Across every channel"
        />
        <Kpi
          label="Refunds"
          value={analytics.refunds.value}
          format={fmtMoney}
          delta={analytics.refunds.deltaPts}
          deltaUnit=" pts"
          deltaDecimals={1}
          invert
          foot={`${analytics.refunds.ratePct}% return rate`}
        />

        <Tile span={8} title="Revenue by month">
          <Chart
            type="column"
            series={[{ name: 'Revenue', data: analytics.monthly.map((m) => m.revenue) }]}
            categories={analytics.monthly.map((m) => m.month)}
            height={260}
            values
            unit=""
            label="Revenue by month, this year"
          />
        </Tile>
        <Tile span={4} title="Revenue by channel">
          <Chart
            type="donut"
            series={analytics.channels.map((c) => c.revenue)}
            labels={analytics.channels.map((c) => c.name)}
            height={260}
            legend
            centerLabel="Total"
            centerValue={fmtCompact(analytics.channels.reduce((s, c) => s + c.revenue, 0))}
            label="Revenue share by channel"
          />
        </Tile>

        <Tile span={7} title="Conversion by channel">
          <Table<Channel>
            columns={CHANNEL_COLUMNS}
            rows={analytics.channels}
            rowKey={(c) => c.id}
            caption="Sales channels this month"
          />
        </Tile>
        <Tile span={5} title="Orders by hour">
          <Chart
            type="area"
            series={[{ name: 'Orders', data: analytics.hourly }]}
            categories={hours}
            height={240}
            label="Orders by hour of day"
          />
          <p className="tg-tiny">Peak is late morning. Ship the noon batch at 13:00 to catch it.</p>
        </Tile>
      </Stagger>
    </>
  );
}
