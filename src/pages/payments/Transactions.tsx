import { IconCreditCard, IconDownload, IconReceiptRefund } from '@tabler/icons-react';

import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { ListPage } from '@/components/patterns/ListPage';
import { Avatar, Button, Chip, type Column, Status } from '@/components/ui';
import { orderNo, paymentSummary, type Transaction, transactions } from '@/data/demo';
import { PAYMENT_LABEL, PAYMENT_METHODS } from '@/data/demo/payment-vocab';
import { useGo } from '@/hooks/useGo';
import { fmtDateTime, fmtMoney, fmtNumber, fmtPercent } from '@/lib/format';
import { toast } from '@/lib/toast';

const KINDS: Record<Transaction['kind'], string> = {
  charge: 'Charge',
  refund: 'Refund',
  chargeback: 'Chargeback',
};
const KIND_TONE: Record<Transaction['kind'], 'neutral' | 'warn' | 'bad'> = {
  charge: 'neutral',
  refund: 'warn',
  chargeback: 'bad',
};

const COLUMNS: Column<Transaction>[] = [
  {
    key: 'id',
    header: 'Reference',
    kind: 'id',
    sort: 'id',
    cell: (t) => <span className="tg-mono">{t.id}</span>,
  },
  {
    key: 'customer',
    header: 'Customer',
    kind: 'strong',
    sort: 'customer',
    cell: (t) => (
      <span className="tg-table__who">
        <Avatar name={t.customer} size="sm" />
        {t.customer}
      </span>
    ),
  },
  { key: 'orderId', header: 'Order', kind: 'id', sort: 'orderId', cell: (t) => orderNo(t.orderId) },
  {
    key: 'kind',
    header: 'Kind',
    sort: 'kind',
    cell: (t) => (
      <Chip tone={KIND_TONE[t.kind]} size="sm">
        {KINDS[t.kind]}
      </Chip>
    ),
  },
  {
    key: 'method',
    header: 'Method',
    sort: 'method',
    cell: (t) => (
      <span className="min-w-0">
        <span className="block">{PAYMENT_LABEL[t.method]}</span>
        {t.last4 && <span className="tg-tiny tg-mono">{t.last4}</span>}
      </span>
    ),
  },
  {
    key: 'gross',
    header: 'Gross',
    kind: 'num',
    sort: 'gross',
    cell: (t) => fmtMoney(t.gross),
  },
  { key: 'fee', header: 'Fee', kind: 'num', sort: 'fee', cell: (t) => fmtMoney(t.fee) },
  {
    key: 'net',
    header: 'Net',
    kind: 'num',
    sort: 'net',
    cell: (t) => <b>{fmtMoney(t.net)}</b>,
  },
  { key: 'at', header: 'When', sort: 'at', cell: (t) => fmtDateTime(t.at) },
  {
    key: 'status',
    header: 'Status',
    sort: 'status',
    cell: (t) => <Status value={t.status} size="sm" />,
  },
];

export default function Transactions(): React.JSX.Element {
  const go = useGo();
  return (
    <ListPage<Transaction>
      title="Transactions"
      subtitle="Every charge, refund and chargeback, with the fee taken on each one."
      actions={
        <Button
          icon={IconDownload}
          onClick={() => toast({ text: 'Transaction export started.', tone: 'good' })}
        >
          Export
        </Button>
      }
      lead={
        <Stagger className="tg-bento">
          <Kpi
            label="Gross this month"
            value={paymentSummary.grossMonth}
            format={fmtMoney}
            tone="butter"
            foot={`${fmtNumber(paymentSummary.chargeCount)} charges`}
          />
          <Kpi
            label="Fees"
            value={paymentSummary.feesMonth}
            format={fmtMoney}
            foot={`${fmtPercent(paymentSummary.feePct)} of gross`}
          />
          <Kpi
            label="Refunded"
            value={paymentSummary.refundsMonth}
            format={fmtMoney}
            tone="coral"
            foot="Returns and goodwill"
          />
          <Kpi
            label="Net"
            value={paymentSummary.netMonth}
            format={fmtMoney}
            foot="What reaches the bank"
          />
        </Stagger>
      }
      columns={COLUMNS}
      rows={transactions}
      rowKey={(t) => t.id}
      searchKeys={['customer', 'id']}
      searchPlaceholder="Search customers or references"
      filters={[
        {
          id: 'method',
          label: 'Method',
          icon: IconCreditCard,
          options: PAYMENT_METHODS.map((m) => ({ value: m, label: PAYMENT_LABEL[m] })),
          get: (t) => t.method,
        },
      ]}
      tabs={[
        { id: 'all', label: 'All' },
        { id: 'charge', label: 'Charges', filter: (t) => t.kind === 'charge' },
        { id: 'refund', label: 'Refunds', filter: (t) => t.kind === 'refund' },
        { id: 'chargeback', label: 'Disputed', filter: (t) => t.kind === 'chargeback' },
      ]}
      bulkActions={[
        { label: 'Export', icon: IconDownload },
        { label: 'Refund', icon: IconReceiptRefund, danger: true },
      ]}
      onRowClick={() => go('orders/order-detail')}
      caption="Transactions"
    />
  );
}
