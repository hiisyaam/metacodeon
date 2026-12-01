import { IconCheck, IconHelpCircle, IconReceiptRefund, IconX } from '@tabler/icons-react';

import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { ListPage } from '@/components/patterns/ListPage';
import { Avatar, type Column, Status } from '@/components/ui';
import { orderNo, type Return, returns, returnSummary } from '@/data/demo';
import { fmtDateTime, fmtMoney } from '@/lib/format';
import { toast } from '@/lib/toast';

const COLUMNS: Column<Return>[] = [
  { key: 'id', header: 'Return', kind: 'id', sort: 'id' },
  {
    key: 'orderId',
    header: 'Order',
    cell: (r) => <span className="tg-mono">{orderNo(r.orderId)}</span>,
  },
  {
    key: 'customer',
    header: 'Customer',
    kind: 'strong',
    sort: 'customer',
    cell: (r) => (
      <span className="tg-table__who">
        <Avatar name={r.customer} size="sm" />
        {r.customer}
      </span>
    ),
  },
  { key: 'product', header: 'Item', sort: 'product' },
  { key: 'reason', header: 'Reason', sort: 'reason' },
  { key: 'amount', header: 'Amount', kind: 'num', sort: 'amount', cell: (r) => fmtMoney(r.amount) },
  {
    key: 'requested',
    header: 'Requested',
    sort: 'requested',
    cell: (r) => fmtDateTime(r.requested),
  },
  {
    key: 'status',
    header: 'Status',
    sort: 'status',
    cell: (r) => (
      <Status
        value={
          r.status === 'requested'
            ? 'pending'
            : r.status === 'received'
              ? 'in review'
              : r.status === 'approved'
                ? 'approved'
                : r.status
        }
        size="sm"
      />
    ),
  },
];

export default function Returns(): React.JSX.Element {
  return (
    <ListPage<Return>
      title="Returns"
      subtitle="Requests, labels and refunds in one queue. Approve to send a label; refund once the item is back."
      lead={
        <Stagger className="tg-bento">
          <Kpi
            label="Open returns"
            value={returnSummary.open}
            tone="butter"
            span={4}
            foot="Requested, approved or in transit"
          />
          <Kpi
            label="Refunded this month"
            value={returnSummary.refundedMonth}
            format={fmtMoney}
            span={4}
            foot="Back to the original payment method"
          />
          <Kpi
            label="Return rate"
            value={returnSummary.ratePct}
            suffix="%"
            span={4}
            foot="Of delivered orders"
          />
        </Stagger>
      }
      columns={COLUMNS}
      rows={returns}
      rowKey={(r) => r.id}
      searchKeys={['customer', 'product', 'id']}
      searchPlaceholder="Search returns"
      filters={[
        {
          id: 'reason',
          label: 'Reason',
          icon: IconHelpCircle,
          options: [...new Set(returns.map((r) => r.reason))].map((r) => ({ value: r, label: r })),
          get: (r) => r.reason,
        },
      ]}
      tabs={[
        { id: 'all', label: 'All' },
        { id: 'requested', label: 'Requested', filter: (r) => r.status === 'requested' },
        { id: 'approved', label: 'Approved', filter: (r) => r.status === 'approved' },
        { id: 'received', label: 'Received', filter: (r) => r.status === 'received' },
        { id: 'refunded', label: 'Refunded', filter: (r) => r.status === 'refunded' },
      ]}
      bulkActions={[
        { label: 'Approve', icon: IconCheck },
        { label: 'Refund', icon: IconReceiptRefund },
        { label: 'Reject', icon: IconX, danger: true },
      ]}
      onRowClick={(r) => toast(r.resolution || `${r.id} is waiting for a decision.`)}
      caption="Returns"
    />
  );
}
