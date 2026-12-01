import { FormPage } from '@/components/patterns/FormPage';
import {
  Button,
  Chip,
  Dl,
  Field,
  Fields,
  Input,
  Select,
  Switch,
  Textarea,
  Thumb,
  Tile,
} from '@/components/ui';
import { socialAccounts, world } from '@/data/demo';
import { categoryIcon, categoryTone } from '@/data/demo/catalog';
import { COUNTRY_OPTIONS } from '@/data/demo/geo-vocab';
import { fmtDate } from '@/lib/format';
import { toast } from '@/lib/toast';

const CURRENCIES = [
  { value: 'USD', label: 'US dollar' },
  { value: 'EUR', label: 'Euro' },
  { value: 'GBP', label: 'Pound sterling' },
  { value: 'CAD', label: 'Canadian dollar' },
];

export default function Store(): React.JSX.Element {
  return (
    <FormPage
      title="Store details"
      subtitle="The address on the invoice, the email customers reply to, and how money is counted."
      submitLabel="Save details"
      cancelTo="settings/general"
      onSubmit={() => 'Store details saved.'}
      sections={[
        {
          id: 'legal',
          title: 'Business',
          description: 'What the tax office and the payment provider have on file.',
          content: (
            <>
              <Field label="Legal name" htmlFor="st-legal" required>
                <Input id="st-legal" defaultValue={world.store.name} />
              </Field>
              <Fields cols={2}>
                <Field label="Trading name" htmlFor="st-trading" hint="Shown to customers.">
                  <Input id="st-trading" defaultValue={world.store.name} />
                </Field>
                <Field label="Registered since" htmlFor="st-since">
                  <Input id="st-since" type="date" defaultValue={world.store.founded} />
                </Field>
              </Fields>
              <Field label="Description" htmlFor="st-desc">
                <Textarea id="st-desc" rows={3} defaultValue={world.store.tagline} />
              </Field>
            </>
          ),
        },
        {
          id: 'address',
          title: 'Address',
          description: 'Used on invoices, in shipping labels and for tax.',
          content: (
            <>
              <Field label="Street" htmlFor="st-line1" required>
                <Input id="st-line1" defaultValue={world.store.address.line1} />
              </Field>
              <Fields cols={3}>
                <Field label="City" htmlFor="st-city">
                  <Input id="st-city" defaultValue={world.store.address.city} />
                </Field>
                <Field label="State" htmlFor="st-region">
                  <Input id="st-region" defaultValue={world.store.address.region} />
                </Field>
                <Field label="Postal code" htmlFor="st-postal">
                  <Input id="st-postal" defaultValue={world.store.address.postal} />
                </Field>
              </Fields>
              <Field label="Country" htmlFor="st-country">
                <Select
                  id="st-country"
                  defaultValue={world.store.address.country}
                  options={COUNTRY_OPTIONS}
                />
              </Field>
              <Switch defaultChecked label="This is also where orders are shipped from" />
            </>
          ),
        },
        {
          id: 'contact',
          title: 'Contact',
          content: (
            <>
              <Fields cols={2}>
                <Field label="Email" htmlFor="st-email" required>
                  <Input id="st-email" type="email" defaultValue={world.store.email} />
                </Field>
                <Field label="Phone" htmlFor="st-phone">
                  <Input id="st-phone" type="tel" defaultValue={world.store.phone} />
                </Field>
              </Fields>
              <Field label="Domain" htmlFor="st-domain" hint="Where the storefront lives.">
                <Input id="st-domain" prefix="https://" defaultValue={world.store.domain} />
              </Field>
              <div className="tg-field">
                <span className="tg-field__label">Social accounts</span>
                <div className="tg-row">
                  {socialAccounts.map((a) => (
                    <Chip key={a.id} tone="neutral">
                      {a.handle}
                    </Chip>
                  ))}
                </div>
                <span className="tg-field__hint">
                  Managed in the social planner, shown on the storefront footer.
                </span>
              </div>
            </>
          ),
        },
        {
          id: 'money',
          title: 'Money',
          content: (
            <>
              <Fields cols={2}>
                <Field label="Currency" htmlFor="st-currency">
                  <Select
                    id="st-currency"
                    defaultValue={world.store.currency}
                    options={CURRENCIES}
                  />
                </Field>
                <Field label="Invoice prefix" htmlFor="st-prefix" hint="Appears before the number.">
                  <Input id="st-prefix" defaultValue="INV" wrapClassName="w-32" />
                </Field>
              </Fields>
              <Switch defaultChecked label="Show prices with the currency code" />
              <Switch label="Round prices to whole numbers on the storefront" />
            </>
          ),
        },
      ]}
      aside={
        <>
          <Tile tone="mint" title="On the invoice">
            <b>{world.store.name}</b>
            <span className="tg-tiny tg-tiny--2 block">{world.store.address.line1}</span>
            <span className="tg-tiny tg-tiny--2 block">
              {world.store.address.city}, {world.store.address.region} {world.store.address.postal}
            </span>
            <span className="tg-tiny tg-tiny--2 block">{world.store.address.country}</span>
            <span className="tg-tiny tg-tiny--2 block">{world.store.email}</span>
            <Button size="sm" variant="ink" to="payments/invoice-detail">
              See an invoice
            </Button>
          </Tile>
          <Tile title="Where orders ship from">
            <div className="flex items-center gap-3">
              <Thumb icon={categoryIcon('Home')} tone={categoryTone('Home')} size="lg" />
              <div>
                <b>{world.store.address.city}</b>
                <div className="tg-tiny">Studio and warehouse</div>
              </div>
            </div>
            <Dl
              items={[
                { term: 'Opened', detail: fmtDate(world.store.founded) },
                { term: 'Time zone', detail: world.store.timezone },
              ]}
            />
            <Button size="sm" variant="soft" to="settings/shipping-zones">
              Shipping zones
            </Button>
          </Tile>
          <Tile title="Need a hand">
            <p className="tg-tiny">
              Changing the legal name or the country can affect tax. Tell the bookkeeper before you
              do.
            </p>
            <Button
              size="sm"
              variant="quiet"
              onClick={() => toast('A note went to the bookkeeper.')}
            >
              Send them a note
            </Button>
          </Tile>
        </>
      }
    />
  );
}
