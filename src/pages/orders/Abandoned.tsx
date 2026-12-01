import { IconSend } from '@tabler/icons-react';

import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { ListPage } from '@/components/patterns/ListPage';
import { Avatar, Chip, type Column, Status } from '@/components/ui';
import { type AbandonedCheckout, abandoned, abandonedSummary, world } from '@/data/demo';
import { fmtAgo, fmtMoney } from '@/lib/format';
import { toast } from '@/lib/toast';

const STEP: Record<AbandonedCheckout['step'], string> = {
  shipping: 'Shipping',
  payment: 'Payment',
  review: 'Review',
};

const COLUMNS: Column<AbandonedCheckout>[] = [
  { key: 'id', header: 'Checkout', kind: 'id', sort: 'id' },
  {
    key: 'name',
    header: 'Customer',
    kind: 'strong',
    sort: 'name',
    cell: (c) => (
      <span className="tg-table__who">
        <Avatar name={c.name} size="sm" />
        <span>
          <span className="block">{c.name}</span>
          <span className="tg-tiny">{c.email}</span>
        </span>
      </span>
    ),
  },
  { key: 'items', header: 'Items', kind: 'num' },
  {
    key: 'total',
    header: 'Value',
    kind: 'num',
    sort: 'total',
    cell: (c) => <b>{fmtMoney(c.total)}</b>,
  },
  {
    key: 'step',
    header: 'Left at',
    cell: (c) => (
      <Chip tone={c.step === 'payment' ? 'warn' : 'neutral'} size="sm">
        {STEP[c.step]}
      </Chip>
    ),
  },
  {
    key: 'abandonedAt',
    header: 'Abandoned',
    sort: 'abandonedAt',
    cell: (c) => `${fmtAgo(c.abandonedAt, world.now)} ago`,
  },
  {
    key: 'recovery',
    header: 'Recovery',
    sort: 'recovery',
    cell: (c) => (
      <Status
        value={
          c.recovery === 'recovered'
            ? 'won'
            : c.recovery === 'unsent'
              ? 'pending'
              : c.recovery === 'sent'
                ? 'scheduled'
                : 'open'
        }
        size="sm"
      />
    ),
  },
];

export default function Abandoned(): React.JSX.Element {
  return (
    <ListPage<AbandonedCheckout>
      title="Abandoned checkouts"
      subtitle="Carts that reached checkout and stopped. A recovery email goes out an hour later unless you send it now."
      lead={
        <Stagger className="tg-bento">
          <Kpi
            label="This week"
            value={abandonedSummary.week}
            tone="butter"
            span={4}
            foot="Checkouts abandoned"
          />
          <Kpi
            label="Value"
            value={abandonedSummary.value}
            format={fmtMoney}
            span={4}
            foot="Left in carts"
          />
          <Kpi
            label="Recovered"
            value={abandonedSummary.recoveredPct}
            suffix="%"
            span={4}
            foot={`${fmtMoney(abandonedSummary.recoveredValue)} won back`}
          />
        </Stagger>
      }
      columns={COLUMNS}
      rows={abandoned}
      rowKey={(c) => c.id}
      searchKeys={['name', 'email']}
      searchPlaceholder="Search by name or email"
      tabs={[
        { id: 'all', label: 'All' },
        { id: 'notsent', label: 'Not sent', filter: (c) => c.recovery === 'unsent' },
        {
          id: 'sent',
          label: 'Sent',
          filter: (c) => c.recovery === 'sent' || c.recovery === 'opened',
        },
        { id: 'recovered', label: 'Recovered', filter: (c) => c.recovery === 'recovered' },
      ]}
      bulkActions={[{ label: 'Send recovery email', icon: IconSend }]}
      onRowClick={(c) =>
        toast(`${c.name} left ${c.items} items at the ${STEP[c.step].toLowerCase()} step.`)
      }
      caption="Abandoned checkouts"
    />
  );
}
