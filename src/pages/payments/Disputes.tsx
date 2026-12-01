import { IconGavel, IconUpload } from '@tabler/icons-react';

import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { ListPage } from '@/components/patterns/ListPage';
import { Alert, Avatar, Button, Chip, type Column, Status } from '@/components/ui';
import { type Dispute, disputes, orderNo, paymentSummary, world } from '@/data/demo';
import { useGo } from '@/hooks/useGo';
import { fmtDate, fmtMoney } from '@/lib/format';
import { toast } from '@/lib/toast';

const REASONS: Record<Dispute['reason'], string> = {
  undelivered: 'Never arrived',
  unauthorized: 'Not recognized',
  duplicate: 'Charged twice',
  quality: 'Not as described',
};
const EVIDENCE: Record<Dispute['evidence'], string> = {
  none: 'Nothing sent',
  partial: 'Half ready',
  sent: 'Submitted',
};
const EVIDENCE_TONE: Record<Dispute['evidence'], 'bad' | 'warn' | 'good'> = {
  none: 'bad',
  partial: 'warn',
  sent: 'good',
};
const openCases = disputes.filter((d) => d.status === 'open');
const atRisk = openCases.reduce((a, d) => a + d.amount, 0);

/** Whole days between the demo's today and a due date. */
function daysLeft(date: string): number {
  const due = new Date(`${date}T12:00:00`).getTime();
  const now = new Date(`${world.today}T12:00:00`).getTime();
  return Math.round((due - now) / 86400000);
}

const COLUMNS: Column<Dispute>[] = [
  {
    key: 'id',
    header: 'Case',
    kind: 'id',
    sort: 'id',
    cell: (d) => <span className="tg-mono">{d.id}</span>,
  },
  {
    key: 'customer',
    header: 'Customer',
    kind: 'strong',
    sort: 'customer',
    cell: (d) => (
      <span className="tg-table__who">
        <Avatar name={d.customer} size="sm" />
        {d.customer}
      </span>
    ),
  },
  { key: 'orderId', header: 'Order', kind: 'id', sort: 'orderId', cell: (d) => orderNo(d.orderId) },
  {
    key: 'amount',
    header: 'Amount',
    kind: 'num',
    sort: 'amount',
    cell: (d) => <b>{fmtMoney(d.amount)}</b>,
  },
  {
    key: 'reason',
    header: 'Claim',
    sort: 'reason',
    cell: (d) => (
      <Chip tone="neutral" size="sm">
        {REASONS[d.reason]}
      </Chip>
    ),
  },
  { key: 'opened', header: 'Opened', sort: 'opened', cell: (d) => fmtDate(d.opened, 'short') },
  {
    key: 'respondBy',
    header: 'Answer by',
    sort: 'respondBy',
    cell: (d) => {
      const left = daysLeft(d.respondBy);
      return (
        <span className="min-w-0">
          <span className="block">{fmtDate(d.respondBy, 'short')}</span>
          {d.status === 'open' && (
            <span className="tg-tiny">{left > 0 ? `${left} days left` : 'Due now'}</span>
          )}
        </span>
      );
    },
  },
  {
    key: 'evidence',
    header: 'Evidence',
    sort: 'evidence',
    cell: (d) => (
      <Chip tone={EVIDENCE_TONE[d.evidence]} size="sm">
        {EVIDENCE[d.evidence]}
      </Chip>
    ),
  },
  {
    key: 'status',
    header: 'Status',
    sort: 'status',
    cell: (d) => <Status value={d.status} size="sm" />,
  },
];

export default function Disputes(): React.JSX.Element {
  const go = useGo();
  return (
    <ListPage<Dispute>
      title="Disputes"
      subtitle="A customer's bank asks for the money back. Answer with evidence before the date passes."
      actions={
        <Button
          variant="accent"
          icon={IconUpload}
          onClick={() => toast('The evidence form opens here.')}
        >
          Submit evidence
        </Button>
      }
      lead={
        <Stagger className="tg-bento">
          {openCases.length > 0 && (
            <Alert
              tone="warn"
              title={`${openCases.length} cases are waiting on you`}
              className="tg-s12"
              actions={
                <Button size="sm" variant="ink" onClick={() => go('orders/order-detail')}>
                  Open the orders
                </Button>
              }
            >
              {fmtMoney(atRisk)} is held back until these are settled. The first answer is due{' '}
              {fmtDate(openCases[0]?.respondBy ?? '')}.
            </Alert>
          )}
          <Kpi
            label="Open cases"
            value={openCases.length}
            tone={openCases.length > 0 ? 'coral' : 'bone'}
            foot={`${fmtMoney(atRisk)} held back`}
          />
          <Kpi
            label="Won"
            value={disputes.filter((d) => d.status === 'won').length}
            tone="mint"
            foot="Money kept"
          />
          <Kpi
            label="Lost"
            value={disputes.filter((d) => d.status === 'lost').length}
            foot="Refunded with a fee"
          />
          <Kpi
            label="Dispute rate"
            value={paymentSummary.disputeRatePct}
            suffix="%"
            foot="Of all charges this month"
          />
        </Stagger>
      }
      columns={COLUMNS}
      rows={disputes}
      rowKey={(d) => d.id}
      searchKeys={['customer', 'id']}
      searchPlaceholder="Search cases or customers"
      filters={[
        {
          id: 'reason',
          label: 'Claim',
          icon: IconGavel,
          options: (Object.keys(REASONS) as Dispute['reason'][]).map((r) => ({
            value: r,
            label: REASONS[r],
          })),
          get: (d) => d.reason,
        },
      ]}
      tabs={[
        { id: 'all', label: 'All' },
        { id: 'open', label: 'Open', filter: (d) => d.status === 'open' },
        { id: 'won', label: 'Won', filter: (d) => d.status === 'won' },
        { id: 'lost', label: 'Lost', filter: (d) => d.status === 'lost' },
      ]}
      bulkActions={[{ label: 'Accept the claim', icon: IconGavel, danger: true }]}
      onRowClick={(d) =>
        toast(`${d.id}: ${REASONS[d.reason].toLowerCase()}, ${fmtMoney(d.amount)}.`)
      }
      caption="Payment disputes"
      pageSize={8}
    />
  );
}
