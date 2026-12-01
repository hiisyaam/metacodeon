import { IconPlus, IconReportMoney } from '@tabler/icons-react';

import { FormPage } from '@/components/patterns/FormPage';
import {
  Alert,
  Button,
  Chip,
  type Column,
  Dl,
  Field,
  Radio,
  Select,
  Status,
  Switch,
  Table,
  Tile,
} from '@/components/ui';
import { invoices, taxRates, type TaxRate, world } from '@/data/demo';
import { fmtDate, fmtMoney, fmtPercent } from '@/lib/format';
import { toast } from '@/lib/toast';

const KINDS: Record<TaxRate['kind'], string> = {
  sales: 'Sales tax',
  vat: 'Value added tax',
  gst: 'Goods and services tax',
};
const FILING = [
  { value: 'monthly', label: 'Every month' },
  { value: 'quarterly', label: 'Every quarter' },
  { value: 'yearly', label: 'Once a year' },
];
const pending = taxRates.filter((t) => t.status === 'pending');
const taxCollected = invoices.reduce((a, i) => a + i.tax, 0);

const COLUMNS: Column<TaxRate>[] = [
  { key: 'region', header: 'Where', kind: 'strong', sort: 'region' },
  {
    key: 'kind',
    header: 'Kind',
    sort: 'kind',
    cell: (t) => (
      <Chip tone="neutral" size="sm">
        {KINDS[t.kind]}
      </Chip>
    ),
  },
  {
    key: 'ratePct',
    header: 'Rate',
    kind: 'num',
    sort: 'ratePct',
    cell: (t) => (t.ratePct > 0 ? <b>{fmtPercent(t.ratePct, 2)}</b> : 'No tax'),
  },
  {
    key: 'filing',
    header: 'Filed',
    sort: 'filing',
    cell: (t) => FILING.find((f) => f.value === t.filing)?.label ?? t.filing,
  },
  {
    key: 'registered',
    header: 'Registered',
    sort: 'registered',
    cell: (t) => fmtDate(t.registered, 'short'),
  },
  {
    key: 'status',
    header: 'Status',
    sort: 'status',
    cell: (t) => <Status value={t.status} size="sm" />,
  },
];

export default function Taxes(): React.JSX.Element {
  return (
    <FormPage
      title="Taxes"
      subtitle="Where the shop is registered, what it charges, and how prices are shown."
      submitLabel="Save tax settings"
      cancelTo="settings/general"
      onSubmit={() => 'Tax settings saved.'}
      sections={[
        {
          id: 'prices',
          title: 'How prices are shown',
          description: 'This changes what customers see on every product.',
          content: (
            <div className="tg-field" role="radiogroup" aria-label="How prices are shown">
              <Radio
                name="taxmode"
                defaultChecked
                label="Prices exclude tax"
                description={`Tax is added at the checkout, the usual way in ${world.store.address.country}.`}
              />
              <Radio
                name="taxmode"
                label="Prices include tax"
                description="What European customers expect to see."
              />
            </div>
          ),
        },
        {
          id: 'rules',
          title: 'What gets taxed',
          content: (
            <>
              <Switch defaultChecked label="Charge tax on delivery" />
              <Switch label="Charge tax on gift cards" description="Usually taxed when spent." />
              <Switch
                defaultChecked
                label="Use the customer's address to pick the rate"
                description="Rather than the address the parcel ships from."
              />
              <Field label="Rounding" htmlFor="tx-round">
                <Select
                  id="tx-round"
                  defaultValue="line"
                  options={[
                    { value: 'line', label: 'Round each line' },
                    { value: 'total', label: 'Round the order total' },
                  ]}
                />
              </Field>
            </>
          ),
        },
        {
          id: 'registrations',
          title: 'Registrations',
          description: 'One row for every place the shop is registered to collect tax.',
          content: (
            <>
              {pending.length > 0 && (
                <Alert
                  tone="warn"
                  title={`${pending.length} registration is still being confirmed`}
                  actions={
                    <Button
                      size="sm"
                      variant="ink"
                      onClick={() => toast('The tax office usually takes two weeks.')}
                    >
                      What happens next
                    </Button>
                  }
                >
                  Tax is not collected in {pending.map((t) => t.region).join(', ')} until the
                  registration is active.
                </Alert>
              )}
              <Table<TaxRate>
                columns={COLUMNS}
                rows={taxRates}
                rowKey={(t) => t.id}
                caption="Tax registrations"
              />
              <Button
                size="sm"
                variant="soft"
                icon={IconPlus}
                onClick={() => toast('A new registration opens here.')}
              >
                Add a registration
              </Button>
            </>
          ),
        },
        {
          id: 'filing',
          title: 'Filing',
          content: (
            <>
              <Switch
                defaultChecked
                label="Remind me before a filing is due"
                description="Two weeks and then two days before."
              />
              <Switch defaultChecked label="Send the bookkeeper a copy of every report" />
              <Field label="Financial year starts" htmlFor="tx-year">
                <Select
                  id="tx-year"
                  defaultValue="january"
                  options={[
                    { value: 'january', label: 'January' },
                    { value: 'april', label: 'April' },
                    { value: 'july', label: 'July' },
                    { value: 'october', label: 'October' },
                  ]}
                  wrapClassName="w-48"
                />
              </Field>
            </>
          ),
        },
      ]}
      aside={
        <>
          <Tile tone="butter" title="Collected on invoices">
            <div className="tg-num tg-num--md">{fmtMoney(taxCollected)}</div>
            <div className="tg-tiny tg-tiny--2">on the trade invoices on file</div>
            <Button size="sm" variant="ink" icon={IconReportMoney} to="payments/invoices">
              Open invoices
            </Button>
          </Tile>
          <Tile title="Registrations">
            <Dl
              items={[
                { term: 'Places', detail: taxRates.length },
                {
                  term: 'Active',
                  detail: taxRates.filter((t) => t.status === 'active').length,
                },
                {
                  term: 'Highest rate',
                  detail: fmtPercent(Math.max(...taxRates.map((t) => t.ratePct)), 2),
                },
                { term: 'Home state', detail: world.store.address.region },
              ]}
            />
          </Tile>
          <Tile title="Not advice">
            <p className="tg-tiny">
              These settings only tell the shop what to charge. Whether you should be registered
              somewhere is a question for your accountant.
            </p>
          </Tile>
        </>
      }
    />
  );
}
