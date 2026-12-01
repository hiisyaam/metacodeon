import { IconDownload, IconPlus, IconSend } from '@tabler/icons-react';

import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { ListPage } from '@/components/patterns/ListPage';
import { Button, type Column, Status } from '@/components/ui';
import { type Invoice, invoices, world } from '@/data/demo';
import { useGo } from '@/hooks/useGo';
import { fmtDate, fmtMoney, fmtPercent } from '@/lib/format';
import { toast } from '@/lib/toast';

const outstanding = invoices
  .filter((i) => i.status === 'pending' || i.status === 'overdue')
  .reduce((a, i) => a + i.total, 0);
const overdue = invoices.filter((i) => i.status === 'overdue');
const paid = invoices.filter((i) => i.status === 'paid');

function daysLate(date: string): number {
  const due = new Date(`${date}T12:00:00`).getTime();
  const now = new Date(`${world.today}T12:00:00`).getTime();
  return Math.round((now - due) / 86400000);
}

const COLUMNS: Column<Invoice>[] = [
  {
    key: 'number',
    header: 'Invoice',
    kind: 'strong',
    sort: 'number',
    cell: (i) => <span className="tg-mono">{i.number}</span>,
  },
  {
    key: 'account',
    header: 'Account',
    sort: 'account',
    cell: (i) => (
      <span className="min-w-0">
        <span className="tg-truncate block">{i.account}</span>
        <span className="tg-tiny tg-truncate block">{i.contact}</span>
      </span>
    ),
  },
  { key: 'issued', header: 'Issued', sort: 'issued', cell: (i) => fmtDate(i.issued, 'short') },
  {
    key: 'due',
    header: 'Due',
    sort: 'due',
    cell: (i) => (
      <span className="min-w-0">
        <span className="block">{fmtDate(i.due, 'short')}</span>
        {i.status === 'overdue' && <span className="tg-tiny">{daysLate(i.due)} days late</span>}
      </span>
    ),
  },
  {
    key: 'subtotal',
    header: 'Net',
    kind: 'num',
    sort: 'subtotal',
    cell: (i) => fmtMoney(i.subtotal),
  },
  {
    key: 'tax',
    header: 'Tax',
    kind: 'num',
    sort: 'tax',
    cell: (i) => (
      <span className="inline-flex flex-col items-end">
        <span>{fmtMoney(i.tax)}</span>
        <span className="tg-tiny">{fmtPercent(i.taxPct, 0)}</span>
      </span>
    ),
  },
  {
    key: 'total',
    header: 'Total',
    kind: 'num',
    sort: 'total',
    cell: (i) => <b>{fmtMoney(i.total)}</b>,
  },
  { key: 'po', header: 'Order number', cell: (i) => <span className="tg-mono">{i.po}</span> },
  {
    key: 'status',
    header: 'Status',
    sort: 'status',
    cell: (i) => <Status value={i.status} size="sm" />,
  },
];

export default function Invoices(): React.JSX.Element {
  const go = useGo();
  return (
    <ListPage<Invoice>
      title="Invoices"
      subtitle="Trade accounts buy on invoice. Everything else is paid at the checkout."
      actions={
        <>
          <Button
            icon={IconSend}
            onClick={() => toast({ text: 'Reminders sent to overdue accounts.', tone: 'good' })}
          >
            Chase overdue
          </Button>
          <Button
            variant="accent"
            icon={IconPlus}
            onClick={() => toast('A blank invoice opens here.')}
          >
            New invoice
          </Button>
        </>
      }
      lead={
        <Stagger className="tg-bento">
          <Kpi
            label="Outstanding"
            value={outstanding}
            format={fmtMoney}
            tone="butter"
            foot={`${invoices.filter((i) => i.status === 'pending').length} not yet due`}
          />
          <Kpi
            label="Overdue"
            value={overdue.reduce((a, i) => a + i.total, 0)}
            format={fmtMoney}
            tone={overdue.length > 0 ? 'coral' : 'bone'}
            foot={`${overdue.length} past the due date`}
          />
          <Kpi
            label="Paid"
            value={paid.reduce((a, i) => a + i.total, 0)}
            format={fmtMoney}
            foot={`${paid.length} settled invoices`}
          />
          <Kpi
            label="Drafts"
            value={invoices.filter((i) => i.status === 'draft').length}
            foot="Not sent yet"
          />
        </Stagger>
      }
      columns={COLUMNS}
      rows={invoices}
      rowKey={(i) => i.id}
      searchKeys={['number', 'account', 'contact', 'po']}
      searchPlaceholder="Search invoices or accounts"
      tabs={[
        { id: 'all', label: 'All' },
        { id: 'pending', label: 'Awaiting payment', filter: (i) => i.status === 'pending' },
        { id: 'overdue', label: 'Overdue', filter: (i) => i.status === 'overdue' },
        { id: 'paid', label: 'Paid', filter: (i) => i.status === 'paid' },
        { id: 'draft', label: 'Drafts', filter: (i) => i.status === 'draft' },
      ]}
      bulkActions={[
        { label: 'Send', icon: IconSend },
        { label: 'Download', icon: IconDownload },
      ]}
      onRowClick={() => go('payments/invoice-detail')}
      caption="Invoices"
    />
  );
}
