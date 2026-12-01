import { IconCheck, IconDownload, IconPrinter, IconSend } from '@tabler/icons-react';

import { DetailPage } from '@/components/patterns/DetailPage';
import { Button, Chip, type Column, Dl, Status, Table, Tile } from '@/components/ui';
import {
  balance,
  customerById,
  customerExtra,
  invoices,
  type OrderLine,
  productById,
  world,
} from '@/data/demo';
import { fmtDate, fmtMoney, fmtNumber, fmtPercent } from '@/lib/format';
import { toast } from '@/lib/toast';

/* The detail page opens on the newest invoice that has been issued. */
const invoice = invoices.find((i) => i.lines.length > 0 && i.status !== 'draft') ?? invoices[0];
const customer = invoice?.customerId ? customerById(invoice.customerId) : undefined;
const extra = invoice?.customerId ? customerExtra(invoice.customerId) : undefined;

const LINE_COLUMNS: Column<OrderLine>[] = [
  {
    key: 'name',
    header: 'Item',
    kind: 'strong',
    cell: (l) => (
      <span className="min-w-0">
        <span className="tg-truncate block">{l.name}</span>
        <span className="tg-tiny tg-mono">{l.productId}</span>
      </span>
    ),
  },
  {
    key: 'category',
    header: 'Category',
    cell: (l) => productById(l.productId)?.category ?? '',
  },
  { key: 'qty', header: 'Quantity', kind: 'num', cell: (l) => fmtNumber(l.qty) },
  { key: 'price', header: 'Unit price', kind: 'num', cell: (l) => fmtMoney(l.price) },
  {
    key: 'total',
    header: 'Amount',
    kind: 'num',
    cell: (l) => <b>{fmtMoney(l.qty * l.price)}</b>,
  },
];

export default function InvoiceDetail(): React.JSX.Element {
  if (!invoice) return <DetailPage title="Invoice">No invoice.</DetailPage>;
  const paid = invoice.status === 'paid';

  return (
    <DetailPage
      title={invoice.number}
      docTitle={invoice.number}
      subtitle={`${invoice.account} · issued ${fmtDate(invoice.issued)} · due ${fmtDate(invoice.due)}`}
      actions={
        <>
          <Button
            variant="ghost"
            icon={IconPrinter}
            onClick={() => toast('The printable copy opens in a new tab.')}
          >
            Print
          </Button>
          <Button
            icon={IconDownload}
            onClick={() => toast({ text: 'Invoice downloaded.', tone: 'good' })}
          >
            Download
          </Button>
          <Button
            variant="accent"
            icon={paid ? IconSend : IconCheck}
            onClick={() =>
              toast({
                text: paid ? 'A copy is on its way.' : 'Marked as paid.',
                tone: 'good',
              })
            }
          >
            {paid ? 'Send a copy' : 'Mark paid'}
          </Button>
        </>
      }
      meta={
        <>
          <Status value={invoice.status} />
          <Chip tone="neutral">{invoice.po}</Chip>
          <span className="tg-tiny">
            Payment terms {fmtNumber(invoice.terms)} days · tax at {fmtPercent(invoice.taxPct, 0)}
          </span>
        </>
      }
      aside={
        <>
          <Tile tone={paid ? 'mint' : 'butter'} title={paid ? 'Paid in full' : 'Amount due'}>
            <div className="tg-num tg-num--md">{fmtMoney(invoice.total)}</div>
            <div className="tg-tiny tg-tiny--2">
              {paid ? `Settled on ${fmtDate(invoice.due)}` : `Due ${fmtDate(invoice.due)}`}
            </div>
            {!paid && (
              <Button
                variant="ink"
                icon={IconSend}
                block
                onClick={() => toast({ text: 'A reminder is on its way.', tone: 'good' })}
              >
                Send a reminder
              </Button>
            )}
          </Tile>
          <Tile
            title="Account"
            more={customer ? { label: 'Customer', to: 'customers/customer-detail' } : undefined}
          >
            <Dl
              items={[
                { term: 'Trade account', detail: <b>{invoice.account}</b> },
                { term: 'Contact', detail: invoice.contact },
                { term: 'Email', detail: customer?.email ?? world.store.email },
                { term: 'Phone', detail: extra?.phone ?? world.store.phone },
              ]}
            />
          </Tile>
          <Tile title="Details">
            <Dl
              items={[
                { term: 'Reference', detail: <span className="tg-mono">{invoice.id}</span> },
                { term: 'Lines', detail: fmtNumber(invoice.lines.length) },
                { term: 'Terms', detail: `${fmtNumber(invoice.terms)} days` },
                { term: 'Tax rate', detail: fmtPercent(invoice.taxPct, 0) },
                { term: 'Currency', detail: world.store.currency },
              ]}
            />
          </Tile>
        </>
      }
    >
      <Tile title="Invoice">
        <div className="flex flex-wrap justify-between gap-6">
          <div>
            <b className="block">{world.store.name}</b>
            <span className="tg-tiny block">{world.store.address.line1}</span>
            <span className="tg-tiny block">
              {world.store.address.city}, {world.store.address.region} {world.store.address.postal}
            </span>
            <span className="tg-tiny block">{world.store.email}</span>
          </div>
          <div className="text-end">
            <span className="tg-tiny block">Billed to</span>
            <b className="block">{invoice.account}</b>
            <span className="tg-tiny block">{invoice.contact}</span>
            {extra && (
              <>
                <span className="tg-tiny block">{extra.address.line1}</span>
                <span className="tg-tiny block">
                  {extra.address.city}, {extra.address.region} {extra.address.postal}
                </span>
              </>
            )}
            {customer && <span className="tg-tiny block">{customer.email}</span>}
          </div>
        </div>
        <div className="tg-inset p-4">
          <Dl
            items={[
              { term: 'Invoice', detail: <span className="tg-mono">{invoice.number}</span> },
              { term: 'Issued', detail: fmtDate(invoice.issued) },
              { term: 'Due', detail: fmtDate(invoice.due) },
              { term: 'Order number', detail: <span className="tg-mono">{invoice.po}</span> },
            ]}
          />
        </div>
        <Table<OrderLine>
          columns={LINE_COLUMNS}
          rows={invoice.lines}
          rowKey={(l) => l.productId}
          caption="Invoice lines"
        />
        <div className="tg-inset p-4">
          <Dl
            items={[
              { term: 'Net', detail: fmtMoney(invoice.subtotal) },
              {
                term: `Tax at ${fmtPercent(invoice.taxPct, 0)}`,
                detail: fmtMoney(invoice.tax),
              },
              {
                term: 'Total',
                detail: <b className="tg-num tg-num--sm">{fmtMoney(invoice.total)}</b>,
              },
            ]}
          />
        </div>
        <p className="tg-tiny">
          Payment is due within {fmtNumber(invoice.terms)} days of the issue date. Bank details are
          on the last page; quote the invoice number with the transfer.
        </p>
      </Tile>
      <Tile title="How to pay">
        <ul className="tg-list tg-list--lined">
          <li>
            <span className="tg-list__note">
              Bank transfer to the account ending {balance.bank}.
            </span>
          </li>
          <li>
            <span className="tg-list__note">Card, through the link in the emailed copy.</span>
          </li>
          <li>
            <span className="tg-list__note">
              Anything else, reply to {world.store.email} and we will sort it out.
            </span>
          </li>
        </ul>
      </Tile>
    </DetailPage>
  );
}
