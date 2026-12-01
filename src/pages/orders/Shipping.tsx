import { IconPrinter, IconTruck } from '@tabler/icons-react';
import { useState } from 'react';

import { AppFrame, Pane } from '@/components/patterns/AppFrame';
import {
  Avatar,
  Button,
  Checkbox,
  Chip,
  Dl,
  Field,
  Icon,
  Select,
  Status,
  Thumb,
  Track,
} from '@/components/ui';
import { orderNo, ordersToday, productById, shipping } from '@/data/demo';
import { categoryIcon, categoryTone } from '@/data/demo/catalog';
import { cx } from '@/lib/cx';
import { fmtMoney, fmtNumber, fmtTime } from '@/lib/format';
import { toast } from '@/lib/toast';

const queue = ordersToday.filter((o) => o.status === 'paid' || o.status === 'pending');

export default function ShippingToday(): React.JSX.Element {
  const [stage, setStage] = useState(shipping.stages[0]?.id ?? 'pick');
  const [current, setCurrent] = useState(queue[0]?.id ?? 0);
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const order = queue.find((o) => o.id === current) ?? queue[0];
  const pickedCount = order
    ? order.lines.filter((l) => picked.has(`${order.id}:${l.productId}`)).length
    : 0;

  const togglePick = (key: string): void =>
    setPicked((s) => {
      const n = new Set(s);
      if (n.has(key)) n.delete(key);
      else n.add(key);
      return n;
    });

  return (
    <AppFrame
      title="Shipping today"
      layout="3"
      center={
        <Chip tone="good" icon={IconTruck}>
          {fmtNumber(shipping.today.parcels)} parcels
        </Chip>
      }
      toolbar={
        <>
          <Button
            size="sm"
            variant="soft"
            disabled={checked.size === 0}
            onClick={() => toast({ text: `${checked.size} orders marked packed.`, tone: 'good' })}
          >
            Mark packed
          </Button>
          <Button
            size="sm"
            variant="accent"
            icon={IconPrinter}
            onClick={() =>
              toast({ text: `Printing ${checked.size || queue.length} labels.`, tone: 'good' })
            }
          >
            Print labels
          </Button>
        </>
      }
    >
      <Pane label="Stages and batches" inset>
        <nav className="tg-nav" aria-label="Stages">
          {shipping.stages.map((s) => (
            <button
              key={s.id}
              type="button"
              className={cx('tg-nav__item', stage === s.id && 'is-active')}
              onClick={() => setStage(s.id)}
              aria-current={stage === s.id ? 'true' : undefined}
            >
              <span className="tg-nav__label">{s.label}</span>
              <span className="tg-nav__count">{s.count}</span>
            </button>
          ))}
        </nav>
        <div className="tg-th mt-2">
          <h2>Pickups</h2>
        </div>
        <ul className="tg-list tg-rows">
          {shipping.batches.map((b) => (
            <li key={b.id}>
              <div className="tg-rows__row">
                <span>{b.name}</span>
                <span className="tg-tiny">{b.pickup}</span>
              </div>
              <Track
                value={(b.parcels / shipping.today.parcels) * 100}
                size="thin"
                tone={b.tone as 'primary' | 'bad' | 'ink'}
                label={`${b.name}, ${b.parcels} parcels`}
              />
            </li>
          ))}
        </ul>
      </Pane>

      <Pane label="Orders in this stage">
        <div className="tg-th">
          <h2>{shipping.stages.find((s) => s.id === stage)?.label}</h2>
          <span className="tg-tiny">{queue.length} orders</span>
        </div>
        <ul className="tg-list tg-list--lined tg-list--pickable tg-queue">
          {queue.map((o) => (
            <li key={o.id} className={cx(o.id === order?.id && 'tg-list__pick')}>
              <Checkbox
                size="sm"
                aria-label={`Select ${orderNo(o.id)}`}
                checked={checked.has(String(o.id))}
                onChange={(e) =>
                  setChecked((s) => {
                    const n = new Set(s);
                    if (e.target.checked) n.add(String(o.id));
                    else n.delete(String(o.id));
                    return n;
                  })
                }
              />
              <button
                type="button"
                className="tg-grow flex min-w-0 items-center gap-3 text-left"
                onClick={() => setCurrent(o.id)}
              >
                <Avatar name={o.customer} size="sm" />
                <span className="min-w-0">
                  <span className="block font-semibold">
                    {orderNo(o.id)} · {o.customer}
                  </span>
                  <span className="tg-tiny block">
                    {o.items} {o.items === 1 ? 'item' : 'items'} · {fmtMoney(o.total)} ·{' '}
                    {fmtTime(o.placed)}
                  </span>
                </span>
              </button>
              <span className="tg-queue__tags">
                <Chip tone="neutral" size="sm">
                  {o.carrier}
                </Chip>
                <Status value={o.status} size="sm" />
              </span>
            </li>
          ))}
        </ul>
      </Pane>

      <Pane label="Pick list" inset>
        {order && (
          <>
            <div className="tg-th">
              <h2>{orderNo(order.id)}</h2>
              <span className="tg-tiny">
                {pickedCount} of {order.lines.length} picked
              </span>
            </div>
            <Track
              value={(pickedCount / order.lines.length) * 100}
              tone="good"
              label="Pick progress"
            />
            <ul className="tg-list tg-list--lined">
              {order.lines.map((l) => {
                const p = productById(l.productId);
                const key = `${order.id}:${l.productId}`;
                return (
                  <li key={l.productId}>
                    <Checkbox
                      size="sm"
                      aria-label={`Picked ${l.name}`}
                      checked={picked.has(key)}
                      onChange={() => togglePick(key)}
                    />
                    <Thumb
                      icon={categoryIcon(p?.category ?? '')}
                      tone={categoryTone(p?.category ?? '')}
                    />
                    <span className="tg-grow min-w-0">
                      <span className="block font-semibold">{l.name}</span>
                      <span className="tg-tiny">
                        {l.productId} · bin {p ? p.category.slice(0, 1) : '?'}-
                        {(p?.stock ?? 0) % 12 || 1}
                      </span>
                    </span>
                    <span className="tg-num tg-num--sm">×{l.qty}</span>
                  </li>
                );
              })}
            </ul>
            <Field label="Carrier" htmlFor="ship-carrier">
              <Select
                id="ship-carrier"
                defaultValue={order.carrier}
                options={shipping.batches.map((b) => ({
                  value: b.name,
                  label: `${b.name} · pickup ${b.pickup}`,
                }))}
              />
            </Field>
            <Dl
              items={[
                {
                  term: 'Ship to',
                  detail: `${order.destination.city}${order.destination.region ? `, ${order.destination.region}` : ''}, ${order.destination.country}`,
                },
                { term: 'Weight', detail: `${(order.items * 0.6).toFixed(1)} kg` },
              ]}
            />
            <div className="tg-row">
              <Button
                variant="primary"
                icon={IconPrinter}
                block
                onClick={() =>
                  toast({
                    text: `Label for ${orderNo(order.id)} sent to the printer.`,
                    tone: 'good',
                  })
                }
              >
                Print label
              </Button>
            </div>
            <p className="tg-tiny flex items-center gap-1">
              <Icon icon={IconTruck} size={14} />
              Pickup{' '}
              {shipping.batches.find((b) => b.name === order.carrier)?.pickup ?? 'later today'}
            </p>
          </>
        )}
      </Pane>
    </AppFrame>
  );
}
