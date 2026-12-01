import { FormPage } from '@/components/patterns/FormPage';
import {
  Button,
  Chip,
  Dl,
  Field,
  Fields,
  Input,
  Radio,
  Select,
  Status,
  Switch,
  Textarea,
  Tile,
  Track,
} from '@/components/ui';
import { abandonedSummary, gateways, orderSummary, world } from '@/data/demo';
import { fmtMoney, fmtNumber, fmtPercent } from '@/lib/format';
import { toast } from '@/lib/toast';

const DELAYS = [
  { value: '1', label: 'One hour later' },
  { value: '4', label: 'Four hours later' },
  { value: '24', label: 'The next day' },
  { value: '48', label: 'Two days later' },
];

export default function Checkout(): React.JSX.Element {
  return (
    <FormPage
      title="Checkout"
      subtitle="What customers are asked for, how they pay, and what happens when they leave."
      submitLabel="Save checkout"
      cancelTo="settings/general"
      onSubmit={() => 'Checkout settings saved.'}
      sections={[
        {
          id: 'accounts',
          title: 'Accounts',
          description: 'Whether people need an account to buy something.',
          content: (
            <>
              <div className="tg-field" role="radiogroup" aria-label="Accounts">
                <Radio
                  name="accounts"
                  defaultChecked
                  label="Accounts are optional"
                  description="Buy as a guest, or sign in to see past orders."
                />
                <Radio
                  name="accounts"
                  label="An account is required"
                  description="Best for trade-only shops."
                />
                <Radio name="accounts" label="No accounts at all" />
              </div>
              <Switch defaultChecked label="Offer a one-time code instead of a password" />
            </>
          ),
        },
        {
          id: 'form',
          title: 'What to ask for',
          content: (
            <>
              <Fields cols={2}>
                <Field label="Phone number" htmlFor="ck-phone">
                  <Select
                    id="ck-phone"
                    defaultValue="optional"
                    options={[
                      { value: 'off', label: 'Do not ask' },
                      { value: 'optional', label: 'Ask, but allow skipping' },
                      { value: 'required', label: 'Require it' },
                    ]}
                  />
                </Field>
                <Field label="Company name" htmlFor="ck-company">
                  <Select
                    id="ck-company"
                    defaultValue="optional"
                    options={[
                      { value: 'off', label: 'Do not ask' },
                      { value: 'optional', label: 'Ask, but allow skipping' },
                      { value: 'required', label: 'Require it' },
                    ]}
                  />
                </Field>
              </Fields>
              <Switch defaultChecked label="Allow a note with the order" />
              <Switch defaultChecked label="Offer a gift message" />
              <Switch label="Ask how they heard about the shop" />
              <Field
                label="Terms customers must accept"
                htmlFor="ck-terms"
                hint="Leave empty to skip the checkbox."
              >
                <Textarea
                  id="ck-terms"
                  rows={2}
                  placeholder="I agree to the delivery and returns policy"
                />
              </Field>
            </>
          ),
        },
        {
          id: 'payment',
          title: 'How they pay',
          description: 'Fees are charged by the provider, not by us.',
          content: (
            <>
              <ul className="tg-list tg-list--lined">
                {gateways.map((g) => (
                  <li key={g.id}>
                    <span className="tg-grow min-w-0">
                      <span className="tg-list__name block">{g.name}</span>
                      <span className="tg-tiny">
                        {fmtPercent(g.feePct)} plus {fmtMoney(g.feeFixed)} a charge
                      </span>
                    </span>
                    {g.share > 0 && (
                      <Chip tone="neutral" size="sm">
                        {fmtPercent(g.share, 0)} of orders
                      </Chip>
                    )}
                    <Status value={g.status} size="sm" />
                  </li>
                ))}
              </ul>
              <Button
                size="sm"
                variant="soft"
                onClick={() => toast('The provider settings open in a new tab.')}
              >
                Manage providers
              </Button>
            </>
          ),
        },
        {
          id: 'abandoned',
          title: 'When someone leaves',
          content: (
            <>
              <Switch
                defaultChecked
                label="Email people who leave something in the basket"
                description="Only when they gave an email address."
              />
              <Field label="Send it" htmlFor="ck-delay">
                <Select id="ck-delay" defaultValue="4" options={DELAYS} wrapClassName="w-60" />
              </Field>
              <Field
                label="Include a discount"
                htmlFor="ck-disc"
                hint="Leave at zero to send a plain reminder."
              >
                <Input
                  id="ck-disc"
                  suffix="%"
                  inputMode="numeric"
                  defaultValue="0"
                  wrapClassName="w-32"
                />
              </Field>
              <div className="tg-inset p-4">
                <Dl
                  items={[
                    { term: 'Left behind', detail: fmtNumber(abandonedSummary.week) },
                    { term: 'Worth', detail: fmtMoney(abandonedSummary.value) },
                    {
                      term: 'Recovered',
                      detail: fmtPercent(abandonedSummary.recoveredPct, 0),
                    },
                  ]}
                />
              </div>
            </>
          ),
        },
        {
          id: 'numbers',
          title: 'Order numbers',
          content: (
            <>
              <Fields cols={2}>
                <Field label="Prefix" htmlFor="ck-prefix">
                  <Input id="ck-prefix" defaultValue="#" wrapClassName="w-24" />
                </Field>
                <Field label="Next number" htmlFor="ck-next">
                  <Input
                    id="ck-next"
                    inputMode="numeric"
                    defaultValue={String(world.today_stats.ordersToday + 10482)}
                  />
                </Field>
              </Fields>
              <p className="tg-tiny">Numbers never repeat, even if an order is cancelled.</p>
            </>
          ),
        },
      ]}
      aside={
        <>
          <Tile tone="butter" title="Completion">
            <div className="tg-num tg-num--md">{fmtPercent(orderSummary.fulfilledPct, 0)}</div>
            <div className="tg-tiny tg-tiny--2">of started checkouts finish</div>
            <Track value={orderSummary.fulfilledPct} tone="ink" label="Checkout completion" />
            <span className="tg-tiny tg-tiny--2">Every field you add costs a little of this.</span>
          </Tile>
          <Tile title="Advice">
            <ul className="tg-list tg-list--lined">
              <li>
                <span className="tg-list__note">Ask for as little as you can get away with.</span>
              </li>
              <li>
                <span className="tg-list__note">
                  A phone number helps the courier, so ask for it but do not require it.
                </span>
              </li>
              <li>
                <span className="tg-list__note">
                  Test the whole checkout after any change here.
                </span>
              </li>
            </ul>
            <Button size="sm" variant="soft" to="orders/abandoned">
              See who left
            </Button>
          </Tile>
        </>
      }
    />
  );
}
