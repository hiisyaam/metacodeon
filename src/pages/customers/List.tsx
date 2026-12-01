import {
  IconDownload,
  IconMail,
  IconTag,
  IconUserPlus,
  IconUsersGroup,
  IconWorld,
} from '@tabler/icons-react';

import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { ListPage } from '@/components/patterns/ListPage';
import { Avatar, Button, Chip, type Column, Status } from '@/components/ui';
import { type Customer, customers, customerSummary, type Segment } from '@/data/demo';
import { useGo } from '@/hooks/useGo';
import { fmtDate, fmtMoney, fmtNumber } from '@/lib/format';
import { toast } from '@/lib/toast';

const SEGMENTS: Record<Segment, string> = {
  vip: 'VIP',
  returning: 'Returning',
  new: 'New',
};
const SEGMENT_TONE: Record<Segment, 'info' | 'neutral' | 'warn'> = {
  vip: 'info',
  returning: 'neutral',
  new: 'warn',
};
const COUNTRIES = [...new Set(customers.map((c) => c.country))];
const subscribedPct = Math.round(
  (customers.filter((c) => c.marketing).length / customers.length) * 100,
);

const COLUMNS: Column<Customer>[] = [
  {
    key: 'name',
    header: 'Customer',
    kind: 'strong',
    sort: 'name',
    cell: (c) => (
      <span className="flex items-center gap-3">
        <Avatar name={c.name} tone={c.tone} size="sm" />
        <span className="min-w-0">
          <span className="tg-truncate block">{c.name}</span>
          <span className="tg-tiny tg-truncate block">{c.email}</span>
        </span>
      </span>
    ),
  },
  {
    key: 'city',
    header: 'Location',
    sort: 'city',
    cell: (c) => `${c.city}, ${c.region || c.country}`,
  },
  {
    key: 'segment',
    header: 'Segment',
    sort: 'segment',
    cell: (c) => (
      <Chip tone={SEGMENT_TONE[c.segment]} size="sm">
        {SEGMENTS[c.segment]}
      </Chip>
    ),
  },
  {
    key: 'orders',
    header: 'Orders',
    kind: 'num',
    sort: 'orders',
    cell: (c) => fmtNumber(c.orders),
  },
  {
    key: 'spent',
    header: 'Lifetime',
    kind: 'num',
    sort: 'spent',
    cell: (c) => <b>{fmtMoney(c.spent)}</b>,
  },
  {
    key: 'lastOrder',
    header: 'Last order',
    sort: 'lastOrder',
    cell: (c) => fmtDate(c.lastOrder, 'short'),
  },
  {
    key: 'joined',
    header: 'Since',
    sort: 'joined',
    cell: (c) => fmtDate(c.joined, 'short'),
  },
  {
    key: 'marketing',
    header: 'Email',
    sort: (c) => String(c.marketing),
    cell: (c) =>
      c.marketing ? (
        <Chip tone="good" size="sm">
          Subscribed
        </Chip>
      ) : (
        <span className="tg-tiny">Opted out</span>
      ),
  },
  {
    key: 'status',
    header: 'Status',
    sort: 'status',
    cell: (c) => <Status value={c.status} size="sm" />,
  },
];

export default function CustomersList(): React.JSX.Element {
  const go = useGo();
  return (
    <ListPage<Customer>
      title="Customers"
      subtitle={`${fmtNumber(customerSummary.total)} people have bought from the shop since it opened.`}
      actions={
        <>
          <Button
            icon={IconDownload}
            onClick={() => toast({ text: 'Customer export started.', tone: 'good' })}
          >
            Export
          </Button>
          <Button
            variant="accent"
            icon={IconUserPlus}
            onClick={() => toast('The new customer form opens here.')}
          >
            Add customer
          </Button>
        </>
      }
      lead={
        <Stagger className="tg-bento">
          <Kpi
            label="Customers"
            value={customerSummary.total}
            tone="butter"
            foot={`${fmtNumber(customerSummary.newThisMonth)} joined this month`}
          />
          <Kpi
            label="Repeat buyers"
            value={customerSummary.returningPct}
            suffix="%"
            foot="Ordered more than once"
          />
          <Kpi
            label="Average lifetime"
            value={customerSummary.avgLifetime}
            format={fmtMoney}
            foot="Spend per customer"
          />
          <Kpi label="Subscribed" value={subscribedPct} suffix="%" foot="Opted into email" />
        </Stagger>
      }
      columns={COLUMNS}
      rows={customers}
      rowKey={(c) => c.id}
      searchKeys={['name', 'email', 'city']}
      searchPlaceholder="Search customers or emails"
      filters={[
        {
          id: 'segment',
          label: 'Segment',
          icon: IconUsersGroup,
          options: (Object.keys(SEGMENTS) as Segment[]).map((s) => ({
            value: s,
            label: SEGMENTS[s],
          })),
          get: (c) => c.segment,
        },
        {
          id: 'country',
          label: 'Country',
          icon: IconWorld,
          options: COUNTRIES.map((c) => ({ value: c, label: c })),
          get: (c) => c.country,
        },
      ]}
      tabs={[
        { id: 'all', label: 'All' },
        { id: 'vip', label: SEGMENTS.vip, filter: (c) => c.segment === 'vip' },
        { id: 'returning', label: SEGMENTS.returning, filter: (c) => c.segment === 'returning' },
        { id: 'new', label: SEGMENTS.new, filter: (c) => c.segment === 'new' },
        { id: 'email', label: 'Subscribed', filter: (c) => c.marketing },
      ]}
      bulkActions={[
        { label: 'Add to segment', icon: IconTag },
        { label: 'Send email', icon: IconMail },
        { label: 'Export', icon: IconDownload },
      ]}
      onRowClick={() => go('customers/customer-detail')}
      caption="Customers"
    />
  );
}
