import { IconAlertTriangle, IconArrowRight, IconDownload } from '@tabler/icons-react';

import { Bars, Chart } from '@/components/charts';
import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { PageHead } from '@/components/shell/PageHead';
import { Avatar, Button, type Column, Dl, Status, Table, Tile, Track } from '@/components/ui';
import {
  balance,
  disputes,
  orderNo,
  paymentDays,
  paymentMethods,
  paymentSummary,
  payouts,
  type Transaction,
  transactions,
} from '@/data/demo';
import { paymentLabel } from '@/data/demo/payment-vocab';
import { useGo } from '@/hooks/useGo';
import { fmtDate, fmtMoney, fmtNumber, fmtPercent, fmtTime } from '@/lib/format';
import { toast } from '@/lib/toast';

const open = disputes.filter((d) => d.status === 'open');
const next = payouts.find((p) => p.status === 'pending') ?? payouts[0];
const recent = transactions.slice(0, 8);
const windowGross = paymentDays.reduce((a, d) => a + d.gross, 0);
const windowFees = paymentDays.reduce((a, d) => a + d.fees, 0);

const COLUMNS: Column<Transaction>[] = [
  {
    key: 'customer',
    header: 'Customer',
    kind: 'strong',
    cell: (t) => (
      <span className="tg-table__who">
        <Avatar name={t.customer} size="sm" />
        {t.customer}
      </span>
    ),
  },
  { key: 'orderId', header: 'Order', kind: 'id', cell: (t) => orderNo(t.orderId) },
  { key: 'method', header: 'Method', cell: (t) => paymentLabel(t.method) },
  { key: 'at', header: 'Time', cell: (t) => fmtTime(t.at) },
  { key: 'fee', header: 'Fee', kind: 'num', cell: (t) => fmtMoney(t.fee) },
  {
    key: 'net',
    header: 'Net',
    kind: 'num',
    cell: (t) => <b>{fmtMoney(t.net)}</b>,
  },
  { key: 'status', header: 'Status', cell: (t) => <Status value={t.status} size="sm" /> },
];

export default function PaymentsOverview(): React.JSX.Element {
  const go = useGo();
  return (
    <>
      <PageHead
        title="Payments"
        subtitle={`${fmtMoney(balance.available)} is available now. The next payout lands ${fmtDate(next?.arrival ?? '', 'short')}.`}
        actions={
          <Button
            icon={IconDownload}
            onClick={() => toast({ text: 'Statement export started.', tone: 'good' })}
          >
            Statement
          </Button>
        }
      />
      <Stagger className="tg-bento">
        <Kpi
          label="Available"
          value={balance.available}
          format={fmtMoney}
          tone="butter"
          foot={`Paid out ${fmtDate(balance.nextPayout, 'short')}`}
        />
        <Kpi
          label="On the way"
          value={balance.pending}
          format={fmtMoney}
          foot="Clears in two working days"
        />
        <Kpi
          label="Gross this month"
          value={paymentSummary.grossMonth}
          format={fmtMoney}
          foot={`${fmtNumber(paymentSummary.chargeCount)} charges`}
        />
        <Kpi
          label="Fees"
          value={paymentSummary.feesMonth}
          format={fmtMoney}
          foot={`${fmtPercent(paymentSummary.feePct)} of gross`}
        />

        <Tile span={8} title="Money in, day by day">
          <Bars
            data={paymentDays.map((d, i) => ({
              label: fmtDate(d.date, 'short'),
              value: d.gross,
              current: i === paymentDays.length - 1,
            }))}
            height={190}
            format={fmtMoney}
            label="Gross payments for each of the last fourteen days"
          />
          <Dl
            items={[
              { term: 'Gross', detail: fmtMoney(windowGross) },
              { term: 'Fees', detail: fmtMoney(windowFees) },
              { term: 'Net', detail: <b>{fmtMoney(windowGross - windowFees)}</b> },
            ]}
          />
        </Tile>
        <Tile span={4} title="How people pay">
          <Chart
            type="donut"
            series={paymentMethods.map((m) => m.share)}
            labels={paymentMethods.map((m) => paymentLabel(m.id))}
            height={220}
            unit="%"
            legend
            centerLabel="Charges"
            centerValue={fmtNumber(paymentSummary.chargeCount)}
            label="Share of payments by method"
          />
          <ul className="tg-list tg-list--lined">
            {paymentMethods.map((m) => (
              <li key={m.id}>
                <span className="tg-list__name">{paymentLabel(m.id)}</span>
                <span className="tg-tiny">
                  {fmtMoney(m.volume)} · {fmtNumber(m.count)}
                </span>
              </li>
            ))}
          </ul>
        </Tile>

        {next && (
          <Tile
            span={4}
            tone="mint"
            title="Next payout"
            more={{ label: 'All payouts', to: 'payments/payouts' }}
          >
            <div className="tg-num tg-num--md">{fmtMoney(next.amount)}</div>
            <div className="tg-tiny tg-tiny--2">
              {fmtNumber(next.count)} transactions, arriving {fmtDate(next.arrival)}
            </div>
            <Track
              value={(next.amount / (next.amount + balance.pending)) * 100}
              tone="ink"
              label="Share of the balance leaving in this payout"
            />
            <div className="tg-tiny tg-tiny--2">
              To the account ending {next.bank} · {fmtMoney(next.fees)} in fees withheld
            </div>
          </Tile>
        )}
        <Tile
          span={4}
          tone={open.length > 0 ? 'coral' : 'bone'}
          title="Disputes"
          more={{ label: 'Open cases', to: 'payments/disputes' }}
        >
          <div className="tg-num tg-num--md">{open.length}</div>
          <div className={open.length > 0 ? 'tg-tiny tg-tiny--2' : 'tg-tiny'}>
            {open.length > 0
              ? `Evidence is due ${fmtDate(open[0]?.respondBy ?? '', 'short')}`
              : 'Nothing to answer'}
          </div>
          <ul className="tg-list tg-list--lined">
            {open.map((d) => (
              <li key={d.id}>
                <span className="tg-list__name">{d.customer}</span>
                <span className="tg-tiny">{fmtMoney(d.amount)}</span>
              </li>
            ))}
          </ul>
          <Button
            size="sm"
            variant="ink"
            icon={IconAlertTriangle}
            onClick={() => go('payments/disputes')}
          >
            Answer a case
          </Button>
        </Tile>
        <Tile span={4} title="Balance">
          <Dl
            items={[
              { term: 'Available', detail: <b>{fmtMoney(balance.available)}</b> },
              { term: 'Pending', detail: fmtMoney(balance.pending) },
              { term: 'Held back', detail: fmtMoney(balance.reserved) },
              { term: 'Currency', detail: balance.currency },
              { term: 'Bank account', detail: <span className="tg-mono">{balance.bank}</span> },
            ]}
          />
          <p className="tg-tiny">
            Money is held for two days after a charge, then joins the next payout.
          </p>
        </Tile>

        <Tile
          span={12}
          title="Latest transactions"
          more={{ label: 'All transactions', to: 'payments/transactions' }}
          actions={
            <Button
              size="sm"
              variant="quiet"
              iconEnd={IconArrowRight}
              onClick={() => go('payments/transactions')}
            >
              Open the ledger
            </Button>
          }
        >
          <Table<Transaction>
            columns={COLUMNS}
            rows={recent}
            rowKey={(t) => t.id}
            onRowClick={() => go('orders/order-detail')}
            caption="The most recent payments"
          />
        </Tile>
      </Stagger>
    </>
  );
}
