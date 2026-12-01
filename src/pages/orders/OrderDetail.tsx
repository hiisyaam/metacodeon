import { IconCreditCard, IconPrinter, IconReceiptRefund, IconTruck } from '@tabler/icons-react';
import { useState } from 'react';

import { DetailPage } from '@/components/patterns/DetailPage';
import {
  Avatar,
  Button,
  Chip,
  type Column,
  Dl,
  Status,
  Table,
  Textarea,
  Thumb,
  Tile,
} from '@/components/ui';
import {
  customerById,
  type OrderLine,
  orderExtra,
  orderNo,
  ordersToday,
  productById,
  teamById,
  world,
} from '@/data/demo';
import { categoryIcon, categoryTone } from '@/data/demo/catalog';
import { fmtAgo, fmtDate, fmtMoney, fmtTime } from '@/lib/format';
import { toast } from '@/lib/toast';

const order = ordersToday[0];
const extra = order ? orderExtra(order.id) : undefined;
const customer = order ? customerById(order.customerId) : undefined;

const LINE_COLUMNS: Column<OrderLine>[] = [
  {
    key: 'name',
    header: 'Item',
    kind: 'strong',
    cell: (l) => {
      const p = productById(l.productId);
      return (
        <span className="flex items-center gap-3">
          <Thumb icon={categoryIcon(p?.category ?? '')} tone={categoryTone(p?.category ?? '')} />
          <span>
            <span className="block">{l.name}</span>
            <span className="tg-tiny tg-mono">{l.productId}</span>
          </span>
        </span>
      );
    },
  },
  { key: 'price', header: 'Price', kind: 'num', cell: (l) => fmtMoney(l.price) },
  { key: 'qty', header: 'Qty', kind: 'num' },
  { key: 'total', header: 'Total', kind: 'num', cell: (l) => <b>{fmtMoney(l.qty * l.price)}</b> },
];

export default function OrderDetail(): React.JSX.Element {
  const [note, setNote] = useState('');
  const [notes, setNotes] = useState(extra?.notes ?? []);
  if (!order || !extra) return <DetailPage title="Order">No order.</DetailPage>;
  const fee = extra.payment.fee;

  const addNote = (): void => {
    if (!note.trim()) return;
    setNotes((n) => [{ userId: world.user.id, at: world.now, text: note.trim() }, ...n]);
    setNote('');
    toast({ text: 'Note added.', tone: 'good' });
  };

  return (
    <DetailPage
      title={`Order ${orderNo(order.id)}`}
      docTitle={`Order ${orderNo(order.id)}`}
      subtitle={`Placed ${fmtDate(order.placed, 'weekday')} at ${fmtTime(order.placed)} by ${order.customer}.`}
      actions={
        <>
          <Button icon={IconPrinter} onClick={() => toast('Packing slip sent to the printer.')}>
            Print
          </Button>
          <Button
            variant="ghost"
            icon={IconReceiptRefund}
            onClick={() => toast('The refund form opens here.')}
          >
            Refund
          </Button>
          <Button variant="accent" icon={IconTruck} to="orders/shipping">
            Fulfill
          </Button>
        </>
      }
      meta={
        <>
          <Status value={order.status} />
          <Status value="unfulfilled" />
          <Chip tone="line">{extra.shippingMethod}</Chip>
          {extra.tags.map((t) => (
            <Chip key={t} tone="neutral">
              {t}
            </Chip>
          ))}
        </>
      }
      aside={
        <>
          <Tile title="Customer" more={{ label: 'Profile', to: 'customers/customer-detail' }}>
            <div className="flex items-center gap-3">
              <Avatar name={order.customer} tone={customer?.tone} size="lg" />
              <div>
                <b>{order.customer}</b>
                <div className="tg-tiny">{customer?.email}</div>
              </div>
            </div>
            <Dl
              items={[
                { term: 'Orders', detail: customer?.orders ?? 1 },
                { term: 'Lifetime', detail: fmtMoney(customer?.spent ?? order.total) },
                {
                  term: 'Segment',
                  detail: <Status value={customer?.segment ?? 'new'} size="sm" />,
                },
              ]}
            />
          </Tile>
          <Tile title="Shipping address">
            <address className="not-italic">
              {order.customer}
              <br />
              {extra.address.line1}
              <br />
              {extra.address.city}, {extra.address.region} {extra.address.postal}
              <br />
              {extra.address.country}
            </address>
            <Dl
              items={[
                { term: 'Carrier', detail: order.carrier },
                { term: 'Method', detail: extra.shippingMethod },
              ]}
            />
          </Tile>
          <Tile title="Payment">
            <div className="flex items-center gap-3">
              <Thumb icon={IconCreditCard} tone="neutral" />
              <div>
                <b>
                  {extra.payment.method} ending {extra.payment.last4}
                </b>
                <div className="tg-tiny">via {extra.payment.gateway}</div>
              </div>
            </div>
            <Dl
              items={[
                { term: 'Authorized', detail: fmtTime(extra.payment.authorized) },
                {
                  term: 'Captured',
                  detail: extra.payment.captured ? (
                    fmtTime(extra.payment.captured)
                  ) : (
                    <Status value="pending" size="sm" />
                  ),
                },
                { term: 'Fee', detail: fmtMoney(fee) },
              ]}
            />
          </Tile>
        </>
      }
    >
      <Tile title="Items" actions={<Chip tone="neutral">{order.items} items</Chip>}>
        <Table<OrderLine>
          columns={LINE_COLUMNS}
          rows={order.lines}
          rowKey={(l) => l.productId}
          caption="Order lines"
        />
        <div className="tg-inset p-4">
          <Dl
            items={[
              { term: 'Subtotal', detail: fmtMoney(order.subtotal) },
              { term: 'Shipping', detail: order.shipping ? fmtMoney(order.shipping) : 'Free' },
              {
                term: 'Total',
                detail: <b className="tg-num tg-num--sm">{fmtMoney(order.total)}</b>,
              },
            ]}
          />
        </div>
      </Tile>
      <Tile title="Fulfillment">
        <ul className="tg-list tg-events">
          {extra.timeline.map((e) => (
            <li key={e.title}>
              <span className="tg-events__t">{e.at ? fmtTime(e.at) : 'Next'}</span>
              <span
                className={`tg-events__k ${e.tone === 'warn' ? 'tg-events__k--warn' : e.tone === 'primary' ? 'tg-events__k--primary' : e.tone === 'good' ? 'tg-events__k--good' : ''}`}
                aria-hidden="true"
              />
              <span>
                <b>{e.title}</b>
                <span className="tg-tiny block">{e.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </Tile>
      <Tile title="Notes">
        <ul className="tg-list tg-feed">
          {notes.map((n) => {
            const who = teamById(n.userId);
            return (
              <li key={n.at + n.text}>
                <Avatar name={who?.name ?? ''} tone={who?.tone} size="sm" />
                <p>
                  <b>{who?.name.split(' ')[0]}</b> {n.text}
                </p>
                <span className="tg-feed__t">{fmtAgo(n.at, world.now)}</span>
              </li>
            );
          })}
          {notes.length === 0 && <li className="tg-tiny">No notes yet.</li>}
        </ul>
        <Textarea
          rows={2}
          placeholder="Add a note for the team"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          aria-label="New note"
        />
        <div>
          <Button size="sm" variant="ink" onClick={addNote} disabled={!note.trim()}>
            Add note
          </Button>
        </div>
      </Tile>
    </DetailPage>
  );
}
