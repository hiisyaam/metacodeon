import { IconMapPin, IconPlus, IconTrash } from '@tabler/icons-react';
import { useState } from 'react';

import { FormPage } from '@/components/patterns/FormPage';
import {
  Button,
  Chip,
  type Column,
  Dl,
  Field,
  Fields,
  Input,
  Status,
  Switch,
  Table,
  Tile,
} from '@/components/ui';
import { locations, type ShippingRate, world, zones } from '@/data/demo';
import { fmtMoney, fmtNumber } from '@/lib/format';
import { toast } from '@/lib/toast';

/** How long a rate takes, in the shop's own words. */
function eta(r: ShippingRate): string {
  if (r.maxDays === 0) return 'Ready today';
  if (r.minDays === r.maxDays)
    return r.maxDays === 1 ? 'The next day' : `${fmtNumber(r.maxDays)} days`;
  return `${fmtNumber(r.minDays)} to ${fmtNumber(r.maxDays)} days`;
}

const RATE_COLUMNS: Column<ShippingRate>[] = [
  { key: 'name', header: 'Rate', kind: 'strong' },
  {
    key: 'price',
    header: 'Price',
    kind: 'num',
    cell: (r) => (r.price > 0 ? fmtMoney(r.price) : 'Free'),
  },
  { key: 'days', header: 'Arrives in', cell: (r) => eta(r) },
  {
    key: 'freeOver',
    header: 'Free over',
    kind: 'num',
    cell: (r) => (r.freeOver > 0 ? fmtMoney(r.freeOver) : <span className="tg-tiny">—</span>),
  },
];

export default function ShippingZones(): React.JSX.Element {
  const [free, setFree] = useState(true);

  return (
    <FormPage
      title="Shipping zones"
      subtitle="Where the shop ships, what it charges, and how long it takes."
      submitLabel="Save zones"
      cancelTo="settings/general"
      onSubmit={() => 'Shipping zones saved.'}
      sections={[
        {
          id: 'origin',
          title: 'Ships from',
          description: 'Rates and delivery times are counted from here.',
          content: (
            <>
              <ul className="tg-list tg-list--lined">
                {locations.map((l) => (
                  <li key={l.id}>
                    <span className="tg-grow min-w-0">
                      <span className="tg-list__name block">{l.name}</span>
                      <span className="tg-tiny">
                        {world.store.address.city}, {world.store.address.region}
                      </span>
                    </span>
                    <Chip tone="neutral" size="sm" icon={IconMapPin}>
                      {l.id === 'studio' ? 'Pickup too' : 'Parcels only'}
                    </Chip>
                  </li>
                ))}
              </ul>
              <Switch defaultChecked label="Let customers collect from the studio" />
            </>
          ),
        },
        ...zones.map((z) => ({
          id: z.id,
          title: z.name,
          description: z.regions.join(', '),
          content: (
            <>
              <div className="tg-row">
                <Status value={z.status} size="sm" />
                <Chip tone="neutral" size="sm">
                  {fmtNumber(z.orders)} orders shipped
                </Chip>
                <span className="tg-grow" />
                <Button
                  size="sm"
                  variant="soft"
                  icon={IconPlus}
                  onClick={() => toast(`A new rate for ${z.name} opens here.`)}
                >
                  Add a rate
                </Button>
              </div>
              <Table<ShippingRate>
                columns={RATE_COLUMNS}
                rows={z.rates}
                rowKey={(r) => r.id}
                caption={`Rates for ${z.name}`}
              />
              <Fields cols={2}>
                <Field label="Handling fee" htmlFor={`sz-fee-${z.id}`}>
                  <Input
                    id={`sz-fee-${z.id}`}
                    prefix="$"
                    inputMode="decimal"
                    defaultValue="0"
                    wrapClassName="w-32"
                  />
                </Field>
                <Field label="Cut-off time" htmlFor={`sz-cut-${z.id}`} hint="Same-day dispatch.">
                  <Input
                    id={`sz-cut-${z.id}`}
                    type="time"
                    defaultValue="14:00"
                    wrapClassName="w-32"
                  />
                </Field>
              </Fields>
              <div className="tg-row">
                <Button
                  size="sm"
                  variant="quiet"
                  icon={IconTrash}
                  onClick={() => toast({ text: `${z.name} would be removed.`, tone: 'bad' })}
                >
                  Remove this zone
                </Button>
              </div>
            </>
          ),
        })),
        {
          id: 'rules',
          title: 'Rules everywhere',
          content: (
            <>
              <Switch
                checked={free}
                onChange={(e) => setFree(e.target.checked)}
                label="Offer free delivery above an order value"
                description="The value is set per zone in the tables above."
              />
              <Switch defaultChecked label="Charge tax on delivery" />
              <Switch label="Hide rates that are slower than the cheapest one" />
              <Field
                label="Weight of the packaging"
                htmlFor="sz-pack"
                hint="Added to every parcel before the rate is worked out."
              >
                <Input id="sz-pack" suffix="lb" defaultValue="0.4" wrapClassName="w-32" />
              </Field>
            </>
          ),
        },
      ]}
      aside={
        <>
          <Tile tone="mint" title="Where parcels go">
            <div className="tg-num tg-num--md">
              {fmtNumber(zones.reduce((a, z) => a + z.orders, 0))}
            </div>
            <div className="tg-tiny tg-tiny--2">parcels shipped, all time</div>
            <ul className="tg-list tg-rows">
              {zones.map((z) => (
                <li key={z.id}>
                  <div className="tg-rows__row">
                    <span>{z.name}</span>
                    <span>{fmtNumber(z.orders)}</span>
                  </div>
                </li>
              ))}
            </ul>
          </Tile>
          <Tile title="Zones at a glance">
            <Dl
              items={[
                { term: 'Zones', detail: fmtNumber(zones.length) },
                {
                  term: 'Rates',
                  detail: fmtNumber(zones.reduce((a, z) => a + z.rates.length, 0)),
                },
                {
                  term: 'Paused',
                  detail: fmtNumber(zones.filter((z) => z.status === 'paused').length),
                },
              ]}
            />
            <Button size="sm" variant="soft" to="orders/shipping">
              Open the shipping app
            </Button>
          </Tile>
        </>
      }
    />
  );
}
