import { IconMail, IconPencil, IconPlus, IconReceipt } from '@tabler/icons-react';
import { useState } from 'react';

import { Ring } from '@/components/charts';
import { DetailPage } from '@/components/patterns/DetailPage';
import {
  Avatar,
  Button,
  Chip,
  type Column,
  Dl,
  Status,
  Switch,
  Table,
  Textarea,
  Thumb,
  Tile,
  Track,
} from '@/components/ui';
import {
  customerById,
  customerExtra,
  customers,
  loyaltyTiers,
  type LoyaltyRedemption,
  type Order,
  orderNo,
  orders,
  productById,
  redemptions,
  teamById,
  world,
} from '@/data/demo';
import { categoryIcon, categoryTone } from '@/data/demo/catalog';
import { useGo } from '@/hooks/useGo';
import { fmtAgo, fmtDate, fmtDateTime, fmtMoney, fmtNumber, fmtPercent } from '@/lib/format';
import { toast } from '@/lib/toast';

/* The detail page opens on the first customer in the demo list. */
const ID = customers[0]?.id ?? '';
const customer = customerById(ID);
const extra = customerExtra(ID);
const history = orders.filter((o) => o.customerId === ID);
const redeemed = redemptions.filter((r) => r.customerId === ID);
const tier = loyaltyTiers.find((t) => t.name === extra?.loyalty.tier);

const ORDER_COLUMNS: Column<Order>[] = [
  { key: 'id', header: 'Order', kind: 'id', cell: (o) => orderNo(o.id) },
  { key: 'placed', header: 'Placed', cell: (o) => fmtDate(o.placed) },
  { key: 'items', header: 'Items', kind: 'num' },
  { key: 'total', header: 'Total', kind: 'num', cell: (o) => <b>{fmtMoney(o.total)}</b> },
  { key: 'status', header: 'Status', cell: (o) => <Status value={o.status} size="sm" /> },
];

const REWARD_COLUMNS: Column<LoyaltyRedemption>[] = [
  { key: 'reward', header: 'Reward', kind: 'strong' },
  { key: 'points', header: 'Points', kind: 'num', cell: (r) => fmtNumber(r.points) },
  { key: 'at', header: 'Redeemed', cell: (r) => fmtDate(r.at) },
  { key: 'status', header: 'Status', cell: (r) => <Status value={r.status} size="sm" /> },
];

export default function CustomerDetail(): React.JSX.Element {
  const go = useGo();
  const [note, setNote] = useState('');
  const [notes, setNotes] = useState(extra?.notes ?? []);
  if (!customer || !extra) return <DetailPage title="Customer">No customer.</DetailPage>;

  const addNote = (): void => {
    if (!note.trim()) return;
    setNotes((n) => [{ userId: world.user.id, at: world.now, text: note.trim() }, ...n]);
    setNote('');
    toast({ text: 'Note added.', tone: 'good' });
  };
  const points = extra.loyalty.points;
  const toNext = extra.loyalty.toNext;

  return (
    <DetailPage
      title={customer.name}
      docTitle={customer.name}
      subtitle={`${customer.email} · ${customer.city}, ${customer.region} · customer since ${fmtDate(customer.joined)}`}
      actions={
        <>
          <Button
            variant="ghost"
            icon={IconMail}
            onClick={() => toast('A message composer opens here.')}
          >
            Email
          </Button>
          <Button icon={IconReceipt} to="orders/drafts">
            New order
          </Button>
          <Button
            variant="accent"
            icon={IconPencil}
            onClick={() => toast({ text: 'Customer saved.', tone: 'good' })}
          >
            Edit
          </Button>
        </>
      }
      meta={
        <>
          <Status value={customer.status} />
          <Chip tone="info">{customer.segment}</Chip>
          {tier && <Chip tone="warn">{tier.name}</Chip>}
          <span className="tg-tiny">
            {fmtNumber(extra.lifetime.sessions)} visits · {fmtPercent(extra.lifetime.openRate, 0)}{' '}
            of emails opened
          </span>
        </>
      }
      tabs={[
        {
          id: 'overview',
          label: 'Overview',
          content: (
            <>
              <Tile title="Activity">
                <ul className="tg-list tg-events">
                  {extra.timeline.map((e) => (
                    <li key={e.at}>
                      <span className="tg-events__t">{fmtDate(e.at, 'short')}</span>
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
              <Tile title="What they buy">
                <ul className="tg-list tg-list--lined">
                  {extra.topProducts.map((id) => {
                    const p = productById(id);
                    if (!p) return null;
                    return (
                      <li key={id}>
                        <Thumb icon={categoryIcon(p.category)} tone={categoryTone(p.category)} />
                        <span className="tg-grow min-w-0">
                          <span className="tg-list__name tg-truncate block">{p.name}</span>
                          <span className="tg-tiny">{p.category}</span>
                        </span>
                        <span className="tg-num tg-num--sm">{fmtMoney(p.price)}</span>
                      </li>
                    );
                  })}
                </ul>
                <p className="tg-tiny">Ordered most often, newest first.</p>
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
            </>
          ),
        },
        {
          id: 'orders',
          label: 'Orders',
          count: customer.orders,
          content: (
            <Tile title="Order history">
              <Table<Order>
                columns={ORDER_COLUMNS}
                rows={history}
                rowKey={(o) => String(o.id)}
                onRowClick={() => go('orders/order-detail')}
                caption="Orders by this customer"
              />
              <div className="tg-inset p-4">
                <Dl
                  items={[
                    { term: 'Orders', detail: fmtNumber(customer.orders) },
                    { term: 'Lifetime spend', detail: <b>{fmtMoney(customer.spent)}</b> },
                    { term: 'Average order', detail: fmtMoney(extra.lifetime.aov) },
                    { term: 'Last order', detail: fmtDate(customer.lastOrder) },
                  ]}
                />
              </div>
              <p className="tg-tiny">
                Showing the {history.length} most recent of {fmtNumber(customer.orders)} orders.
              </p>
            </Tile>
          ),
        },
        {
          id: 'loyalty',
          label: 'Loyalty',
          content: (
            <>
              <Tile tone="butter" title="Standing">
                <div className="tg-num tg-num--md">{fmtNumber(points)}</div>
                <div className="tg-tiny tg-tiny--2">points earned</div>
                <Track
                  value={(points / (points + toNext)) * 100}
                  tone="ink"
                  label={`Progress to ${extra.loyalty.nextTier}`}
                />
                <div className="tg-tiny tg-tiny--2">
                  {fmtNumber(toNext)} points to {extra.loyalty.nextTier}
                </div>
              </Tile>
              {tier && (
                <Tile title={`${tier.name} perks`}>
                  <ul className="tg-list tg-list--lined">
                    {tier.perks.map((p) => (
                      <li key={p}>
                        <span className="tg-list__name">{p}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="tg-tiny">
                    {fmtNumber(tier.members)} members are on this tier, from {fmtNumber(tier.min)}{' '}
                    points.
                  </p>
                </Tile>
              )}
              <Tile title="Rewards taken" more={{ label: 'All rewards', to: 'customers/loyalty' }}>
                <Table<LoyaltyRedemption>
                  columns={REWARD_COLUMNS}
                  rows={redeemed}
                  rowKey={(r) => r.id}
                  caption="Rewards this customer has redeemed"
                />
              </Tile>
            </>
          ),
        },
        {
          id: 'marketing',
          label: 'Marketing',
          content: (
            <>
              <Tile title="Consent">
                <Switch
                  defaultChecked={extra.channels.email}
                  label="Marketing email"
                  description="Campaigns, restock alerts and the newsletter."
                />
                <Switch defaultChecked={extra.channels.sms} label="Text messages" />
                <Switch defaultChecked={extra.channels.post} label="Printed catalog" />
                <p className="tg-tiny">
                  Consent was given on {fmtDate(customer.joined)} and can be withdrawn here.
                </p>
              </Tile>
              <Tile title="Engagement">
                <div className="flex items-center gap-6">
                  <Ring
                    value={extra.lifetime.openRate}
                    center={fmtPercent(extra.lifetime.openRate, 0)}
                    tone="primary"
                    label="Share of emails opened"
                  />
                  <Dl
                    items={[
                      { term: 'Visits', detail: fmtNumber(extra.lifetime.sessions) },
                      { term: 'Returns', detail: fmtNumber(extra.lifetime.returns) },
                      { term: 'Refunded', detail: fmtMoney(extra.lifetime.refunded) },
                    ]}
                  />
                </div>
              </Tile>
            </>
          ),
        },
      ]}
      aside={
        <>
          <Tile title="Contact">
            <div className="flex items-center gap-3">
              <Avatar name={customer.name} tone={customer.tone} size="lg" />
              <div className="min-w-0">
                <b className="tg-truncate block">{customer.name}</b>
                <span className="tg-tiny tg-truncate block">{customer.email}</span>
              </div>
            </div>
            <Dl
              items={[
                { term: 'Phone', detail: extra.phone },
                {
                  term: 'Address',
                  detail: (
                    <span>
                      {extra.address.line1}
                      <br />
                      {extra.address.city}, {extra.address.region} {extra.address.postal}
                      <br />
                      {extra.address.country}
                    </span>
                  ),
                },
              ]}
            />
          </Tile>
          <Tile tone="mint" title="Lifetime">
            <div className="tg-num tg-num--md">{fmtMoney(customer.spent)}</div>
            <div className="tg-tiny tg-tiny--2">spent over {fmtNumber(customer.orders)} orders</div>
            <Dl
              items={[
                { term: 'Average order', detail: fmtMoney(extra.lifetime.aov) },
                { term: 'Returns', detail: fmtNumber(extra.lifetime.returns) },
                { term: 'Last seen', detail: fmtDateTime(world.now) },
              ]}
            />
          </Tile>
          <Tile
            title="Tags"
            actions={
              <Button
                size="sm"
                variant="quiet"
                icon={IconPlus}
                onClick={() => toast('A tag picker opens here.')}
              >
                Add
              </Button>
            }
          >
            <div className="flex flex-wrap gap-2">
              {extra.tags.map((t) => (
                <Chip key={t} tone="neutral" size="sm" onRemove={() => toast(`Removed ${t}.`)}>
                  {t}
                </Chip>
              ))}
            </div>
          </Tile>
        </>
      }
    />
  );
}
