import { IconLayoutGrid, IconLayoutList, IconTable } from '@tabler/icons-react';
import { useState } from 'react';

import { KitNote, KitRow, KitTile } from '@/components/kit/Kit';
import { Stagger } from '@/components/motion/Stagger';
import { PageHead } from '@/components/shell/PageHead';
import { Button, Checkbox, Chip, Field, Radio, Segmented, Stepper, Switch } from '@/components/ui';

type View = 'grid' | 'list' | 'table';
type Ship = 'standard' | 'express' | 'pickup';

const TAGS = ['Bestseller', 'Gift', 'Limited', 'Organic', 'Restock'];

export default function Selection(): React.JSX.Element {
  const [checks, setChecks] = useState({
    track: true,
    taxable: true,
    physical: true,
    digital: false,
  });
  const [ship, setShip] = useState<Ship>('standard');
  const [view, setView] = useState<View>('grid');
  const [period, setPeriod] = useState<'day' | 'week' | 'month'>('month');
  const [storefront, setStorefront] = useState(true);
  const [preorder, setPreorder] = useState(false);
  const [tags, setTags] = useState<string[]>(['Bestseller', 'Gift']);
  const [seats, setSeats] = useState(6);

  const allOn = Object.values(checks).every(Boolean);
  const someOn = Object.values(checks).some(Boolean);
  const toggleTag = (t: string): void =>
    setTags((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));

  return (
    <>
      <PageHead
        title="Selection"
        subtitle="Checkboxes, radios, switches and segmented controls. Rounded squares for many, circles for one, a pill track for on or off."
      />
      <Stagger className="tg-bento">
        <KitTile
          title="Checkboxes"
          description="A 22px rounded square with a drawn check. The parent shows a bar when only some children are on."
        >
          <KitRow label="Group" stack>
            <Checkbox
              label="Everything"
              checked={allOn}
              indeterminate={!allOn && someOn}
              onChange={(e) => {
                const v = e.target.checked;
                setChecks({ track: v, taxable: v, physical: v, digital: v });
              }}
            />
            <div className="ml-8 flex flex-col gap-2">
              <Checkbox
                label="Track inventory"
                checked={checks.track}
                onChange={(e) => setChecks({ ...checks, track: e.target.checked })}
              />
              <Checkbox
                label="Taxable"
                checked={checks.taxable}
                onChange={(e) => setChecks({ ...checks, taxable: e.target.checked })}
              />
              <Checkbox
                label="Physical product"
                description="Needs a weight and a shipping profile."
                checked={checks.physical}
                onChange={(e) => setChecks({ ...checks, physical: e.target.checked })}
              />
              <Checkbox
                label="Digital download"
                checked={checks.digital}
                onChange={(e) => setChecks({ ...checks, digital: e.target.checked })}
              />
            </div>
          </KitRow>
          <KitRow label="States">
            <Checkbox label="Off" />
            <Checkbox label="On" defaultChecked />
            <Checkbox label="Disabled" disabled />
            <Checkbox label="Disabled, on" disabled defaultChecked />
          </KitRow>
          <KitRow label="Small">
            <Checkbox size="sm" label="Compact rows" defaultChecked />
            <Checkbox size="sm" label="Show archived" />
          </KitRow>
        </KitTile>

        <KitTile
          title="Radios"
          description="One of a few. Radios get a name so the arrow keys move between them."
        >
          <Field label="Shipping" asGroup>
            <div className="flex flex-col gap-2">
              <Radio
                name="k-ship"
                label="Standard"
                description="Three to five working days, free."
                checked={ship === 'standard'}
                onChange={() => setShip('standard')}
              />
              <Radio
                name="k-ship"
                label="Express"
                description="Next working day."
                checked={ship === 'express'}
                onChange={() => setShip('express')}
              />
              <Radio
                name="k-ship"
                label="Pickup"
                description="From the studio in Portland."
                checked={ship === 'pickup'}
                onChange={() => setShip('pickup')}
              />
            </div>
          </Field>
          <KitRow label="States">
            <Radio name="k-r2" label="Off" />
            <Radio name="k-r2" label="On" defaultChecked />
            <Radio name="k-r3" label="Disabled" disabled />
            <Radio name="k-r3" label="Disabled, on" disabled defaultChecked />
          </KitRow>
          <KitRow label="Small">
            <Radio name="k-r4" size="sm" label="Newest first" defaultChecked />
            <Radio name="k-r4" size="sm" label="Oldest first" />
          </KitRow>
        </KitTile>

        <KitTile
          title="Switches"
          description="On or off, applied immediately. The track is a pill; the knob slides. A muted switch is for settings that rarely change."
        >
          <KitRow label="Settings" stack>
            <Switch
              label="Show on storefront"
              checked={storefront}
              onChange={(e) => setStorefront(e.target.checked)}
            />
            <Switch
              label="Allow pre-orders"
              description="Customers can buy while the item is out of stock."
              checked={preorder}
              onChange={(e) => setPreorder(e.target.checked)}
            />
            <Switch label="Weekly digest" muted defaultChecked />
          </KitRow>
          <KitRow label="States">
            <Switch label="Off" />
            <Switch label="On" defaultChecked />
            <Switch label="Disabled" disabled />
            <Switch label="Disabled, on" disabled defaultChecked />
          </KitRow>
          <KitRow label="Small">
            <Switch size="sm" label="Sound" defaultChecked />
            <Switch size="sm" label="Badges" />
          </KitRow>
        </KitTile>

        <KitTile
          title="Segmented"
          description="A pill with one raised segment. Use it for views and ranges; use tabs when each choice has its own content."
        >
          <KitRow label="Text">
            <Segmented
              label="Period"
              value={period}
              onChange={setPeriod}
              options={[
                { value: 'day', label: 'Day' },
                { value: 'week', label: 'Week' },
                { value: 'month', label: 'Month' },
              ]}
            />
          </KitRow>
          <KitRow label="Icons">
            <Segmented<View>
              label="View"
              value={view}
              onChange={setView}
              options={[
                { value: 'grid', label: 'Grid', icon: IconLayoutGrid },
                { value: 'list', label: 'List', icon: IconLayoutList },
                { value: 'table', label: 'Table', icon: IconTable },
              ]}
            />
          </KitRow>
          <KitRow label="Small">
            <Segmented
              size="sm"
              label="Period, small"
              value={period}
              onChange={setPeriod}
              options={[
                { value: 'day', label: 'D' },
                { value: 'week', label: 'W' },
                { value: 'month', label: 'M' },
              ]}
            />
          </KitRow>
          <KitRow label="Block">
            <div className="w-full max-w-sm">
              <Segmented
                block
                label="Period, block"
                value={period}
                onChange={setPeriod}
                options={[
                  { value: 'day', label: 'Day' },
                  { value: 'week', label: 'Week' },
                  { value: 'month', label: 'Month', disabled: false },
                ]}
              />
            </div>
          </KitRow>
        </KitTile>

        <KitTile
          title="Toggle pills and steppers"
          description="Selected buttons and removable chips are the product's multi-select. The stepper counts in whole units."
        >
          <KitRow label="Toggle">
            {TAGS.map((t) => (
              <Button
                key={t}
                size="sm"
                selected={tags.includes(t)}
                onClick={() => toggleTag(t)}
                aria-pressed={tags.includes(t)}
              >
                {t}
              </Button>
            ))}
          </KitRow>
          <KitRow label="Chosen">
            {tags.length ? (
              tags.map((t) => (
                <Chip key={t} tone="ink" onRemove={() => toggleTag(t)}>
                  {t}
                </Chip>
              ))
            ) : (
              <span className="tg-tiny">Nothing chosen</span>
            )}
          </KitRow>
          <KitRow label="Stepper">
            <Stepper value={seats} onChange={setSeats} min={1} max={12} label="Seats" />
            <span className="tg-tiny">{seats} seats on the plan</span>
          </KitRow>
          <KitNote className="mt-3">
            Selection in tables is a checkbox column with a bulk action bar. See the Tables page.
          </KitNote>
        </KitTile>
      </Stagger>
    </>
  );
}
