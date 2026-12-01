import { IconBuildingBank, IconDownload } from '@tabler/icons-react';

import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { ListPage } from '@/components/patterns/ListPage';
import { Button, type Column, Status } from '@/components/ui';
import { balance, paymentSummary, type Payout, payouts } from '@/data/demo';
import { fmtDate, fmtMoney, fmtNumber } from '@/lib/format';
import { toast } from '@/lib/toast';

const feesHeld = payouts.reduce((a, p) => a + p.fees, 0);
const average = payouts.reduce((a, p) => a + p.amount, 0) / payouts.length;

const COLUMNS: Column<Payout>[] = [
  {
    key: 'id',
    header: 'Payout',
    kind: 'id',
    sort: 'id',
    cell: (p) => <span className="tg-mono">{p.id}</span>,
  },
  {
    key: 'initiated',
    header: 'Started',
    sort: 'initiated',
    cell: (p) => fmtDate(p.initiated),
  },
  {
    key: 'arrival',
    header: 'Arrives',
    sort: 'arrival',
    cell: (p) => fmtDate(p.arrival),
  },
  {
    key: 'count',
    header: 'Transactions',
    kind: 'num',
    sort: 'count',
    cell: (p) => fmtNumber(p.count),
  },
  { key: 'fees', header: 'Fees held', kind: 'num', sort: 'fees', cell: (p) => fmtMoney(p.fees) },
  {
    key: 'amount',
    header: 'Amount',
    kind: 'num',
    sort: 'amount',
    cell: (p) => <b>{fmtMoney(p.amount)}</b>,
  },
  {
    key: 'bank',
    header: 'Account',
    cell: (p) => <span className="tg-mono">{p.bank}</span>,
  },
  {
    key: 'status',
    header: 'Status',
    sort: 'status',
    cell: (p) => <Status value={p.status} size="sm" />,
  },
];

export default function Payouts(): React.JSX.Element {
  return (
    <ListPage<Payout>
      title="Payouts"
      subtitle={`Money moves to the account ending ${balance.bank} every few days.`}
      actions={
        <>
          <Button
            icon={IconBuildingBank}
            onClick={() => toast('Bank details open in the payment settings.')}
          >
            Bank account
          </Button>
          <Button
            variant="accent"
            icon={IconDownload}
            onClick={() => toast({ text: 'Payout report downloaded.', tone: 'good' })}
          >
            Report
          </Button>
        </>
      }
      lead={
        <Stagger className="tg-bento">
          <Kpi
            label="Paid out this month"
            value={paymentSummary.payoutsMonth}
            format={fmtMoney}
            tone="butter"
            foot={`Across ${payouts.filter((p) => p.status === 'paid').length} payouts`}
          />
          <Kpi
            label="Next payout"
            value={balance.nextAmount}
            format={fmtMoney}
            foot={`Arrives ${fmtDate(balance.nextPayout)}`}
          />
          <Kpi
            label="Average payout"
            value={Math.round(average)}
            format={fmtMoney}
            foot="Last eight payouts"
          />
          <Kpi
            label="Fees withheld"
            value={feesHeld}
            format={fmtMoney}
            foot="Taken before the transfer"
          />
        </Stagger>
      }
      columns={COLUMNS}
      rows={payouts}
      rowKey={(p) => p.id}
      searchKeys={['id']}
      searchPlaceholder="Search payouts"
      tabs={[
        { id: 'all', label: 'All' },
        { id: 'paid', label: 'Paid', filter: (p) => p.status === 'paid' },
        { id: 'pending', label: 'Scheduled', filter: (p) => p.status !== 'paid' },
      ]}
      selectable={false}
      onRowClick={(p) =>
        toast(`${p.id} covers ${fmtNumber(p.count)} transactions worth ${fmtMoney(p.amount)}.`)
      }
      caption="Payouts"
    />
  );
}
