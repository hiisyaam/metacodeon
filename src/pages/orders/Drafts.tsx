import { IconPlus, IconSend, IconTrash } from '@tabler/icons-react';

import { ListPage } from '@/components/patterns/ListPage';
import { Avatar, Button, type Column, Status } from '@/components/ui';
import { type Draft, drafts, draftSummary, teamById } from '@/data/demo';
import { fmtDateTime, fmtMoney } from '@/lib/format';
import { toast } from '@/lib/toast';

const COLUMNS: Column<Draft>[] = [
  { key: 'id', header: 'Draft', kind: 'id', sort: 'id' },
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
  {
    key: 'note',
    header: 'Note',
    cell: (d) => <span className="tg-truncate tg-muted">{d.note || '—'}</span>,
  },
  { key: 'items', header: 'Items', kind: 'num' },
  {
    key: 'total',
    header: 'Total',
    kind: 'num',
    sort: 'total',
    cell: (d) => <b>{fmtMoney(d.total)}</b>,
  },
  { key: 'created', header: 'Created', sort: 'created', cell: (d) => fmtDateTime(d.created) },
  {
    key: 'createdBy',
    header: 'By',
    cell: (d) => {
      const m = teamById(d.createdBy);
      return m ? <Avatar name={m.name} tone={m.tone} size="xs" /> : null;
    },
  },
  {
    key: 'status',
    header: 'Status',
    sort: 'status',
    cell: (d) => <Status value={d.status === 'invoiced' ? 'scheduled' : d.status} size="sm" />,
  },
];

export default function Drafts(): React.JSX.Element {
  return (
    <ListPage<Draft>
      title="Draft orders"
      subtitle={`${draftSummary.open} open drafts worth ${fmtMoney(draftSummary.value)}. Send an invoice to turn one into an order.`}
      actions={
        <Button
          variant="accent"
          icon={IconPlus}
          onClick={() => toast('The draft order form opens here.')}
        >
          New draft
        </Button>
      }
      columns={COLUMNS}
      rows={drafts}
      rowKey={(d) => d.id}
      searchKeys={['customer', 'id', 'note']}
      searchPlaceholder="Search drafts"
      tabs={[
        { id: 'all', label: 'All' },
        { id: 'open', label: 'Open', filter: (d) => d.status === 'open' },
        { id: 'sent', label: 'Invoice sent', filter: (d) => d.status === 'invoiced' },
        { id: 'expired', label: 'Expired', filter: (d) => d.status === 'expired' },
      ]}
      bulkActions={[
        { label: 'Send invoice', icon: IconSend },
        { label: 'Delete', icon: IconTrash, danger: true },
      ]}
      onRowClick={(d) => toast(`Opening draft ${d.id}.`)}
      caption="Draft orders"
    />
  );
}
