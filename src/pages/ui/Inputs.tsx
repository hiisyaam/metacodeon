import {
  IconAt,
  IconBuildingStore,
  IconCalendar,
  IconEye,
  IconEyeOff,
  IconMail,
  IconMapPin,
  IconSearch,
  IconTruckDelivery,
  IconUser,
  IconWorld,
} from '@tabler/icons-react';
import { useState } from 'react';

import { KitNote, KitRow, KitTile } from '@/components/kit/Kit';
import { Stagger } from '@/components/motion/Stagger';
import { PageHead } from '@/components/shell/PageHead';
import {
  Button,
  Field,
  Fields,
  FilterSelect,
  Input,
  SearchInput,
  Select,
  Stepper,
  Textarea,
} from '@/components/ui';

const REGIONS = [
  { value: 'na', label: 'North America' },
  { value: 'ca', label: 'Canada' },
  { value: 'eu', label: 'Europe' },
];

const KIT_CHANNELS = [
  { value: 'online', label: 'Online' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'pos', label: 'Studio' },
];

const KIT_CARRIERS = [
  { value: 'post', label: 'Post' },
  { value: 'courier', label: 'Courier' },
  { value: 'pickup', label: 'Pickup' },
];

const CATEGORIES = [
  { value: 'bags', label: 'Bags' },
  { value: 'kitchen', label: 'Kitchen' },
  { value: 'stationery', label: 'Stationery' },
  { value: 'home', label: 'Home' },
  { value: 'textiles', label: 'Textiles' },
];

export default function Inputs(): React.JSX.Element {
  const [showPw, setShowPw] = useState(false);
  const [qty, setQty] = useState(2);
  const [price, setPrice] = useState('-4.00');
  const [range, setRange] = useState(60);
  const [channel, setChannel] = useState('');
  const [carrier, setCarrier] = useState('instagram');
  const invalid = Number(price) < 0;

  return (
    <>
      <PageHead
        title="Inputs"
        subtitle="Bone inset fields with a 46px height, pill corners and a 2px ink line on focus. Validation speaks in words, not just color."
      />
      <Stagger className="tg-bento">
        <KitTile
          title="Text fields"
          description="A field is a label, an input and, when needed, a hint or an error. The label sits above; the hint and the error share the line below."
        >
          <Field
            label="Product name"
            htmlFor="k-name"
            hint="Shown on the storefront and in receipts."
          >
            <Input id="k-name" defaultValue="Linen tote" placeholder="Name" />
          </Field>
          <Field label="Email" htmlFor="k-email" required>
            <Input id="k-email" type="email" icon={IconMail} placeholder="you@example.com" />
          </Field>
          <Field label="Password" htmlFor="k-pw" hint="At least 12 characters.">
            <Input
              id="k-pw"
              type={showPw ? 'text' : 'password'}
              defaultValue="correct-horse-battery"
              iconEnd={showPw ? IconEyeOff : IconEye}
            />
            <Button size="sm" variant="line" className="mt-2" onClick={() => setShowPw((v) => !v)}>
              {showPw ? 'Hide password' : 'Show password'}
            </Button>
          </Field>
          <Field
            label="Price"
            htmlFor="k-price"
            error={invalid ? 'Price cannot be negative.' : undefined}
          >
            <Input
              id="k-price"
              prefix="$"
              suffix="USD"
              inputMode="decimal"
              value={price}
              invalid={invalid}
              onChange={(e) => setPrice(e.target.value)}
            />
          </Field>
        </KitTile>

        <KitTile
          title="Affixes and icons"
          description="A leading icon, a prefix, a suffix, or a trailing icon. All of them sit inside the pill so the field stays one shape."
        >
          <KitRow label="Icon" stack>
            <Input icon={IconUser} placeholder="Full name" aria-label="Full name" />
            <Input icon={IconMapPin} placeholder="Street address" aria-label="Street address" />
          </KitRow>
          <KitRow label="Prefix" stack>
            <Input prefix="https://" placeholder="yourshop.com" aria-label="Domain" />
            <Input icon={IconAt} prefix="@" placeholder="handle" aria-label="Handle" />
          </KitRow>
          <KitRow label="Suffix" stack>
            <Input suffix="kg" inputMode="decimal" defaultValue="1.2" aria-label="Weight" />
            <Input suffix=".sundry.studio" placeholder="subdomain" aria-label="Subdomain" />
          </KitRow>
          <KitRow label="Search" stack>
            <SearchInput placeholder="Search orders, products, customers" aria-label="Search" />
            <Input icon={IconSearch} size="sm" placeholder="Filter rows" aria-label="Filter rows" />
          </KitRow>
        </KitTile>

        <KitTile
          title="Select and textarea"
          description="A select opens a listbox of the product's own, not the browser's: arrow keys and Home and End move, letters jump, Escape closes. A filter pill is the same control with its name in front and an ink fill once it holds a value. Textareas keep the same inset and radius."
        >
          <Fields cols={2}>
            <Field label="Category" htmlFor="k-cat">
              <Select id="k-cat" options={CATEGORIES} defaultValue="bags" />
            </Field>
            <Field label="Region" htmlFor="k-region">
              <Select
                id="k-region"
                icon={IconWorld}
                placeholder="Choose a region"
                options={REGIONS}
              />
            </Field>
          </Fields>
          <KitRow label="Filter pills" stack>
            <FilterSelect
              label="Channel"
              icon={IconBuildingStore}
              aria-label="Channel"
              options={KIT_CHANNELS}
              value={channel}
              onChange={setChannel}
            />
            <FilterSelect
              label="Carrier"
              icon={IconTruckDelivery}
              aria-label="Carrier"
              options={KIT_CARRIERS}
              value={carrier}
              onChange={setCarrier}
            />
          </KitRow>
          <Field label="Description" htmlFor="k-desc" hint="Plain text. Line breaks are kept.">
            <Textarea id="k-desc" rows={4} placeholder="A few sentences about the product" />
          </Field>
        </KitTile>

        <KitTile
          title="Numbers, dates and ranges"
          description="Steppers for small counts, native date inputs with the product's icon, a range with a pill thumb."
        >
          <KitRow label="Stepper">
            <Stepper value={qty} onChange={setQty} min={1} max={20} label="Quantity" />
            <span className="tg-tiny">{qty} in cart</span>
          </KitRow>
          <KitRow label="Date">
            <Input
              type="date"
              icon={IconCalendar}
              defaultValue="2026-09-12"
              aria-label="Date"
              wrapClassName="w-52"
            />
            <Input type="time" defaultValue="09:00" aria-label="Time" wrapClassName="w-32" />
          </KitRow>
          <KitRow label="Range">
            <div className="flex w-full max-w-sm items-center gap-3">
              <input
                className="tg-range"
                type="range"
                min={0}
                max={100}
                value={range}
                onChange={(e) => setRange(Number(e.target.value))}
                aria-label="Discount"
              />
              <span className="tg-num tg-num--sm w-14 text-right">{range}%</span>
            </div>
          </KitRow>
        </KitTile>

        <KitTile
          title="Sizes and states"
          description="Medium is the default. Small fits toolbars and table filters. Disabled fields keep their text readable."
        >
          <KitRow label="Medium">
            <Input placeholder="Medium" aria-label="Medium" />
          </KitRow>
          <KitRow label="Small">
            <Input size="sm" placeholder="Small" aria-label="Small" />
          </KitRow>
          <KitRow label="Disabled">
            <Input disabled defaultValue="Read only" aria-label="Disabled" />
          </KitRow>
          <KitRow label="Invalid">
            <Input invalid defaultValue="sundry studio" aria-label="Invalid" />
          </KitRow>
        </KitTile>

        <KitTile
          title="Layout"
          description="Two- and three-column groups collapse to one column below 760px. Required marks are the coral asterisk; optional fields say nothing."
        >
          <Fields cols={3}>
            <Field label="First name" htmlFor="k-fn" required>
              <Input id="k-fn" />
            </Field>
            <Field label="Last name" htmlFor="k-ln" required>
              <Input id="k-ln" />
            </Field>
            <Field label="Nickname" htmlFor="k-nn">
              <Input id="k-nn" />
            </Field>
          </Fields>
          <Fields cols={2}>
            <Field label="City" htmlFor="k-city">
              <Input id="k-city" />
            </Field>
            <Field label="Postal code" htmlFor="k-zip" hint="Five digits.">
              <Input id="k-zip" inputMode="numeric" />
            </Field>
          </Fields>
          <KitNote>Forms end in a sticky action bar. See any form page in the inventory.</KitNote>
        </KitTile>
      </Stagger>
    </>
  );
}
