import { IconArrowLeft, IconArrowRight, IconCheck } from '@tabler/icons-react';
import { useState } from 'react';

import { AuthCard } from '@/components/patterns/AuthCard';
import {
  Button,
  Checkbox,
  Chip,
  Dl,
  Field,
  Fields,
  Input,
  Select,
  Steps,
  Switch,
  Thumb,
} from '@/components/ui';
import { plans, world } from '@/data/demo';
import { CATEGORIES, categoryIcon, categoryTone } from '@/data/demo/catalog';
import { COUNTRY_OPTIONS } from '@/data/demo/geo-vocab';
import { useGo } from '@/hooks/useGo';
import { cx } from '@/lib/cx';
import { fmtMoney } from '@/lib/format';
import { toast } from '@/lib/toast';

const STEPS = ['The shop', 'What you sell', 'Where you are', 'Ready'];

export default function Onboarding(): React.JSX.Element {
  const go = useGo();
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [kinds, setKinds] = useState<string[]>([CATEGORIES[0] ?? '']);
  const [country, setCountry] = useState(world.store.address.country);
  const [planId, setPlanId] = useState(plans.find((p) => p.name === world.plan.name)?.id ?? '');
  const plan = plans.find((p) => p.id === planId);
  const last = STEPS.length - 1;

  const toggleKind = (c: string): void =>
    setKinds((k) => (k.includes(c) ? k.filter((x) => x !== c) : [...k, c]));

  return (
    <AuthCard
      wide
      eyebrow="Setting up"
      title="Tell us about the shop."
      intro="Four short questions. Everything here can be changed later in the settings."
      lead={<Steps steps={STEPS} current={step} onSelect={setStep} />}
      links={[{ label: 'Do this later', to: 'home/overview' }]}
      onSubmit={() => {
        if (step < last) {
          setStep((s) => s + 1);
          return;
        }
        toast({ text: `${name.trim() || 'Your shop'} is ready.`, tone: 'good' });
        go('home/overview');
      }}
    >
      {step === 0 && (
        <>
          <Field label="Shop name" htmlFor="ob-name" required>
            <Input
              id="ob-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="What customers will see"
            />
          </Field>
          <Field
            label="Address on the web"
            htmlFor="ob-domain"
            hint="A proper domain can come later."
          >
            <Input
              id="ob-domain"
              suffix=".tangram.shop"
              defaultValue={name.trim().toLowerCase().replace(/\s+/g, '-')}
            />
          </Field>
          <Field label="Who is setting this up" htmlFor="ob-you">
            <Input id="ob-you" defaultValue={world.user.name} />
          </Field>
        </>
      )}

      {step === 1 && (
        <>
          <div className="tg-field">
            <span className="tg-field__label">Pick anything that fits</span>
            <div className="tg-row">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={cx(
                    'tg-inset tg-line-slot flex flex-col items-center gap-2 p-3',
                    kinds.includes(c) && 'tg-line-2',
                  )}
                  onClick={() => toggleKind(c)}
                  aria-pressed={kinds.includes(c)}
                >
                  <Thumb icon={categoryIcon(c)} tone={categoryTone(c)} size="lg" />
                  <span className="tg-tiny">{c}</span>
                </button>
              ))}
            </div>
            <span className="tg-field__hint">
              This only seeds the first collections; the catalog is yours to shape.
            </span>
          </div>
          <Switch defaultChecked label="Add a few example products so the shop is not empty" />
          <Switch label="I am moving from another platform" description="We can import a CSV." />
        </>
      )}

      {step === 2 && (
        <>
          <Fields cols={2}>
            <Field label="Country" htmlFor="ob-country" required>
              <Select
                id="ob-country"
                value={country}
                onChange={setCountry}
                options={COUNTRY_OPTIONS}
              />
            </Field>
            <Field label="City" htmlFor="ob-city">
              <Input id="ob-city" defaultValue={world.store.address.city} />
            </Field>
          </Fields>
          <Field
            label="Where parcels go out from"
            htmlFor="ob-ship"
            hint="Used for shipping rates."
          >
            <Input id="ob-ship" defaultValue={world.store.address.line1} />
          </Field>
          <div className="tg-field">
            <span className="tg-field__label">Plan</span>
            <div className="tg-row">
              {plans.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={cx(
                    'tg-inset tg-line-slot flex flex-col items-start gap-1 p-4',
                    p.id === planId && 'tg-line-2',
                  )}
                  onClick={() => setPlanId(p.id)}
                  aria-pressed={p.id === planId}
                >
                  <b>{p.name}</b>
                  <span className="tg-num tg-num--sm">{fmtMoney(p.price)}</span>
                  <span className="tg-tiny">a {p.interval}</span>
                </button>
              ))}
            </div>
            <span className="tg-field__hint">
              Nothing is charged for a fortnight, and you can move plan at any point.
            </span>
          </div>
          <Checkbox defaultChecked label="Email me the setup checklist" />
        </>
      )}

      {step === 3 && (
        <>
          <Dl
            items={[
              { term: 'Shop', detail: <b>{name.trim() || 'Untitled shop'}</b> },
              {
                term: 'Selling',
                detail: kinds.length > 0 ? kinds.join(', ') : 'Not said yet',
              },
              { term: 'Based in', detail: country },
              { term: 'Plan', detail: `${plan?.name ?? '—'} · ${fmtMoney(plan?.price ?? 0)}` },
            ]}
          />
          <div className="tg-row">
            {kinds.map((c) => (
              <Chip key={c} tone="neutral" size="sm">
                {c}
              </Chip>
            ))}
          </div>
          <p className="tg-tiny">
            The admin opens on the dashboard. A checklist in the corner walks you through the rest:
            a first product, a payment method, and the delivery rates.
          </p>
        </>
      )}

      <div className="tg-row">
        {step > 0 && (
          <Button variant="line" icon={IconArrowLeft} onClick={() => setStep((s) => s - 1)}>
            Back
          </Button>
        )}
        <span className="tg-grow" />
        <Button
          type="submit"
          variant="accent"
          icon={step === last ? IconCheck : undefined}
          iconEnd={step === last ? undefined : IconArrowRight}
          disabled={step === 0 && !name.trim()}
        >
          {step === last ? 'Open the admin' : 'Continue'}
        </Button>
      </div>
    </AuthCard>
  );
}
