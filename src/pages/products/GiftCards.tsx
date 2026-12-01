import { IconGift, IconPlus, IconX } from '@tabler/icons-react';

import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { ListPage } from '@/components/patterns/ListPage';
import { Avatar, Button, type Column, Status, Track } from '@/components/ui';
import { type GiftCard, giftCards, giftCardSummary } from '@/data/demo';
import { fmtDate, fmtMoney } from '@/lib/format';
import { toast } from '@/lib/toast';

function mask(code: string): string {
  return `${code.slice(0, 5)}····${code.slice(-4)}`;
}

const COLUMNS: Column<GiftCard>[] = [
  { key: 'code', header: 'Code', kind: 'id', cell: (g) => mask(g.code) },
  {
    key: 'recipient',
    header: 'Recipient',
    kind: 'strong',
    sort: 'recipient',
    cell: (g) => (
      <span className="tg-table__who">
        <Avatar name={g.recipient} size="sm" />
        <span>
          <span className="block">{g.recipient}</span>
          <span className="tg-tiny">{g.message || g.email}</span>
        </span>
      </span>
    ),
  },
  {
    key: 'initial',
    header: 'Value',
    kind: 'num',
    sort: 'initial',
    cell: (g) => fmtMoney(g.initial),
  },
  {
    key: 'balance',
    header: 'Balance',
    sort: 'balance',
    width: 180,
    cell: (g) => (
      <span className="flex items-center gap-2">
        <span className="w-24">
          <Track
            value={(g.balance / g.initial) * 100}
            size="thin"
            tone={g.balance ? 'good' : 'ink'}
            label={`${fmtMoney(g.balance)} left`}
          />
        </span>
        <b className="tg-tabular">{fmtMoney(g.balance)}</b>
      </span>
    ),
  },
  { key: 'issued', header: 'Issued', sort: 'issued', cell: (g) => fmtDate(g.issued, 'short') },
  { key: 'expires', header: 'Expires', sort: 'expires', cell: (g) => fmtDate(g.expires) },
  {
    key: 'status',
    header: 'Status',
    sort: 'status',
    cell: (g) => (
      <Status
        value={g.status === 'redeemed' ? 'complete' : g.status === 'expired' ? 'ended' : g.status}
        size="sm"
      />
    ),
  },
];

export default function GiftCards(): React.JSX.Element {
  return (
    <ListPage<GiftCard>
      title="Gift cards"
      subtitle="Issued cards and their balances. Codes are masked here and sent in full to the recipient."
      actions={
        <Button
          variant="accent"
          icon={IconPlus}
          onClick={() => toast('The gift card form opens here.')}
        >
          Issue gift card
        </Button>
      }
      lead={
        <Stagger className="tg-bento">
          <Kpi
            label="Outstanding"
            value={giftCardSummary.outstanding}
            format={fmtMoney}
            tone="butter"
            span={4}
            foot="Balance still to be spent"
          />
          <Kpi
            label="Issued this month"
            value={giftCardSummary.issuedMonth}
            span={4}
            foot="Cards sent"
          />
          <Kpi
            label="Redeemed"
            value={giftCardSummary.redeemedPct}
            suffix="%"
            span={4}
            foot="Of value issued this year"
          />
        </Stagger>
      }
      columns={COLUMNS}
      rows={giftCards}
      rowKey={(g) => g.id}
      searchKeys={['recipient', 'email', 'code']}
      searchPlaceholder="Search recipients or codes"
      tabs={[
        { id: 'all', label: 'All' },
        { id: 'active', label: 'Active', filter: (g) => g.status === 'active' },
        { id: 'redeemed', label: 'Redeemed', filter: (g) => g.status === 'redeemed' },
        { id: 'expired', label: 'Expired', filter: (g) => g.status === 'expired' },
      ]}
      bulkActions={[
        { label: 'Resend', icon: IconGift },
        { label: 'Deactivate', icon: IconX, danger: true },
      ]}
      onRowClick={(g) =>
        toast(`${g.recipient}: ${fmtMoney(g.balance)} of ${fmtMoney(g.initial)} left.`)
      }
      caption="Gift cards"
    />
  );
}
