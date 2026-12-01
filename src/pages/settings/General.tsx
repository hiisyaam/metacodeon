import { useState } from 'react';

import { FormPage } from '@/components/patterns/FormPage';
import {
  Alert,
  Button,
  Dl,
  Field,
  Fields,
  Input,
  Select,
  Switch,
  Textarea,
  Tile,
} from '@/components/ui';
import { world } from '@/data/demo';
import { fmtDate, fmtDateTime } from '@/lib/format';
import { toast } from '@/lib/toast';

const LANGUAGES = [
  { value: 'en', label: 'English (US)' },
  { value: 'en-GB', label: 'English (UK)' },
  { value: 'de', label: 'Deutsch' },
  { value: 'fr', label: 'Français' },
];
const TIMEZONES = [
  { value: 'America/Los_Angeles', label: 'Pacific time' },
  { value: 'America/New_York', label: 'Eastern time' },
  { value: 'Europe/London', label: 'London' },
  { value: 'Europe/Berlin', label: 'Central European time' },
];
const UNITS = [
  { value: 'imperial', label: 'Pounds and inches' },
  { value: 'metric', label: 'Kilograms and centimeters' },
];
const WEEK = [
  { value: 'monday', label: 'Monday' },
  { value: 'sunday', label: 'Sunday' },
];

export default function General(): React.JSX.Element {
  const [name, setName] = useState(world.store.name);
  const [closed, setClosed] = useState(false);

  return (
    <FormPage
      title="General"
      subtitle="How this admin behaves and what the shop is called."
      submitLabel="Save changes"
      cancelTo="home/overview"
      onSubmit={() => `${name.trim() || 'The shop'} updated.`}
      sections={[
        {
          id: 'identity',
          title: 'The shop',
          description: 'The name people see in the tab, on receipts and in email.',
          content: (
            <>
              <Field label="Shop name" htmlFor="sg-name" required>
                <Input id="sg-name" value={name} onChange={(e) => setName(e.target.value)} />
              </Field>
              <Field label="Tagline" htmlFor="sg-tag" hint="One line, used on the storefront.">
                <Input id="sg-tag" defaultValue={world.store.tagline} />
              </Field>
              <Field label="What the shop does" htmlFor="sg-about">
                <Textarea id="sg-about" rows={3} placeholder="A sentence for search engines" />
              </Field>
            </>
          ),
        },
        {
          id: 'locale',
          title: 'Language and time',
          description: 'This affects the admin only; the storefront has its own settings.',
          content: (
            <>
              <Fields cols={2}>
                <Field label="Admin language" htmlFor="sg-lang">
                  <Select id="sg-lang" defaultValue="en" options={LANGUAGES} />
                </Field>
                <Field label="Time zone" htmlFor="sg-tz">
                  <Select id="sg-tz" defaultValue={world.store.timezone} options={TIMEZONES} />
                </Field>
              </Fields>
              <Fields cols={2}>
                <Field label="Week starts on" htmlFor="sg-week">
                  <Select id="sg-week" defaultValue="monday" options={WEEK} />
                </Field>
                <Field label="Units" htmlFor="sg-units">
                  <Select id="sg-units" defaultValue="imperial" options={UNITS} />
                </Field>
              </Fields>
              <p className="tg-tiny">
                Dates in this demo are shown against {fmtDateTime(world.now)}, so screenshots stay
                the same.
              </p>
            </>
          ),
        },
        {
          id: 'behaviour',
          title: 'Working habits',
          content: (
            <>
              <Switch
                defaultChecked
                label="Remember my filters on each list"
                description="Search, tabs and sorting come back the way you left them."
              />
              <Switch defaultChecked label="Confirm before refunding an order" />
              <Switch label="Open records in a new tab from a list" />
              <Switch
                defaultChecked
                label="Show the keyboard hints"
                description="The palette opens with the slash key."
              />
            </>
          ),
        },
        {
          id: 'closing',
          title: 'Closing the shop',
          description: 'Turn the storefront off without taking anything down.',
          content: (
            <>
              <Switch
                checked={closed}
                onChange={(e) => setClosed(e.target.checked)}
                label="Put the storefront in maintenance mode"
                description="Customers see a holding page. The admin keeps working."
              />
              {closed && (
                <Alert
                  tone="warn"
                  title="The storefront is closed to customers"
                  actions={
                    <Button size="sm" variant="ink" to="error/maintenance">
                      See the page
                    </Button>
                  }
                >
                  Orders cannot be placed while this is on. Existing orders are unaffected.
                </Alert>
              )}
              <Field label="Reopen on" htmlFor="sg-reopen" hint="Leave empty to reopen by hand.">
                <Input id="sg-reopen" type="date" wrapClassName="w-52" />
              </Field>
            </>
          ),
        },
      ]}
      aside={
        <>
          <Tile title="This shop">
            <Dl
              items={[
                { term: 'Opened', detail: fmtDate(world.store.founded) },
                { term: 'Domain', detail: world.store.domain },
                { term: 'Currency', detail: world.store.currency },
                { term: 'Plan', detail: world.plan.name },
              ]}
            />
            <Button size="sm" variant="soft" to="settings/plan">
              Plan and storage
            </Button>
          </Tile>
          <Tile title="Elsewhere">
            <ul className="tg-list tg-list--lined">
              <li>
                <Button variant="quiet" to="settings/store">
                  Address and contact details
                </Button>
              </li>
              <li>
                <Button variant="quiet" to="settings/notifications">
                  What we send you
                </Button>
              </li>
              <li>
                <Button variant="quiet" to="account/profile">
                  Your own profile
                </Button>
              </li>
            </ul>
          </Tile>
          <Tile tone="coral" title="Careful">
            <p className="tg-tiny tg-tiny--2">
              Closing the shop and exporting everything are the only actions here that customers
              notice.
            </p>
            <Button
              size="sm"
              variant="ink"
              onClick={() =>
                toast({ text: 'An export of everything is being prepared.', tone: 'good' })
              }
            >
              Export everything
            </Button>
          </Tile>
        </>
      }
    />
  );
}
