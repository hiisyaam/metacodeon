import { useState } from 'react';

import { FormPage } from '@/components/patterns/FormPage';
import {
  Checkbox,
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
import { locations, productSummary, world } from '@/data/demo';
import { CATEGORIES, categoryIcon, categoryTone } from '@/data/demo/catalog';
import { fmtMoney } from '@/lib/format';

const STEPS = ['Details', 'Pricing', 'Inventory', 'Review'];

export default function AddProduct(): React.JSX.Element {
  const [name, setName] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0] ?? '');
  const [price, setPrice] = useState('');
  const [cost, setCost] = useState('');
  const [sku, setSku] = useState('');
  const [qty, setQty] = useState({ studio: '', warehouse: '' });
  const [tried, setTried] = useState(false);
  const priceN = Number(price) || 0;
  const costN = Number(cost) || 0;
  const nameError = tried && !name.trim() ? 'Give the product a name.' : undefined;
  const priceError = tried && priceN <= 0 ? 'Price must be more than zero.' : undefined;

  return (
    <FormPage
      title="Add product"
      subtitle="Four short steps. The product is saved as a draft until you publish it."
      steps={STEPS}
      cancelTo="products/list"
      submitLabel="Create draft"
      validateStep={(step) => {
        setTried(true);
        if (step === 0) return !!name.trim();
        if (step === 1) return priceN > 0;
        return true;
      }}
      onSubmit={() => `${name.trim() || 'Product'} created as a draft.`}
      sections={[
        {
          id: 'basics',
          step: 0,
          title: 'Basics',
          description: 'What it is and where it lives in the catalog.',
          content: (
            <>
              <Field label="Name" htmlFor="ap-name" required error={nameError}>
                <Input
                  id="ap-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name your product"
                  invalid={!!nameError}
                />
              </Field>
              <Fields cols={2}>
                <Field label="Category" htmlFor="ap-cat">
                  <Select
                    id="ap-cat"
                    value={category}
                    onChange={setCategory}
                    options={CATEGORIES.map((c) => ({ value: c, label: c }))}
                  />
                </Field>
                <Field label="Vendor" htmlFor="ap-vendor">
                  <Input id="ap-vendor" defaultValue={world.store.name} />
                </Field>
              </Fields>
              <Field
                label="Description"
                htmlFor="ap-desc"
                hint="A few sentences. You can polish it later."
              >
                <Textarea id="ap-desc" rows={4} />
              </Field>
            </>
          ),
        },
        {
          id: 'pricing',
          step: 1,
          title: 'Pricing',
          content: (
            <>
              <Fields cols={3}>
                <Field label="Price" htmlFor="ap-price" required error={priceError}>
                  <Input
                    id="ap-price"
                    prefix="$"
                    inputMode="decimal"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    invalid={!!priceError}
                  />
                </Field>
                <Field label="Compare at" htmlFor="ap-cmp">
                  <Input id="ap-cmp" prefix="$" inputMode="decimal" />
                </Field>
                <Field label="Cost" htmlFor="ap-cost">
                  <Input
                    id="ap-cost"
                    prefix="$"
                    inputMode="decimal"
                    value={cost}
                    onChange={(e) => setCost(e.target.value)}
                  />
                </Field>
              </Fields>
              <div className="tg-inset p-4">
                <Dl
                  items={[
                    {
                      term: 'Margin',
                      detail:
                        priceN > 0 ? `${Math.round(((priceN - costN) / priceN) * 100)}%` : '—',
                    },
                    { term: 'Profit a unit', detail: priceN > 0 ? fmtMoney(priceN - costN) : '—' },
                  ]}
                />
              </div>
              <Switch defaultChecked label="Charge tax on this product" />
            </>
          ),
        },
        {
          id: 'inventory',
          step: 2,
          title: 'Inventory',
          content: (
            <>
              <Fields cols={2}>
                <Field label="SKU" htmlFor="ap-sku" hint="Leave empty to generate one.">
                  <Input
                    id="ap-sku"
                    value={sku}
                    onChange={(e) => setSku(e.target.value)}
                    placeholder="SS-1025"
                  />
                </Field>
                <Field label="Barcode" htmlFor="ap-bar">
                  <Input id="ap-bar" inputMode="numeric" />
                </Field>
              </Fields>
              <Checkbox
                defaultChecked
                label="Track inventory"
                description="Stop selling when the stock hits zero."
              />
              <Fields cols={2}>
                {locations.map((l) => (
                  <Field key={l.id} label={l.name} htmlFor={`ap-q-${l.id}`}>
                    <Input
                      id={`ap-q-${l.id}`}
                      inputMode="numeric"
                      value={qty[l.id as 'studio' | 'warehouse'] ?? ''}
                      onChange={(e) => setQty({ ...qty, [l.id]: e.target.value })}
                      placeholder="0"
                    />
                  </Field>
                ))}
              </Fields>
              <Field
                label="Low stock alert"
                htmlFor="ap-low"
                hint="Alerts go to the warehouse lead."
              >
                <Input
                  id="ap-low"
                  inputMode="numeric"
                  defaultValue={String(productSummary.lowStockThreshold)}
                  suffix="units"
                  wrapClassName="w-44"
                />
              </Field>
            </>
          ),
        },
      ]}
      review={
        <>
          <div className="flex items-center gap-3">
            <Thumb icon={categoryIcon(category)} tone={categoryTone(category)} size="lg" />
            <div>
              <b>{name.trim() || 'Untitled product'}</b>
              <div className="tg-tiny">{category}</div>
            </div>
          </div>
          <Dl
            items={[
              { term: 'Price', detail: priceN > 0 ? fmtMoney(priceN) : 'Not set' },
              { term: 'Cost', detail: costN > 0 ? fmtMoney(costN) : 'Not set' },
              { term: 'SKU', detail: sku || 'Generated on save' },
              {
                term: 'Stock',
                detail: `${Number(qty.studio) || 0} at the studio, ${Number(qty.warehouse) || 0} at the warehouse`,
              },
              { term: 'Status', detail: 'Draft' },
            ]}
          />
        </>
      }
      aside={
        <>
          <Tile title="Tips">
            <ul className="tg-list tg-list--lined">
              <li>
                <span className="tg-list__note">
                  Name it the way a customer would search for it.
                </span>
              </li>
              <li>
                <span className="tg-list__note">
                  A compare-at price shows the saving on the storefront.
                </span>
              </li>
              <li>
                <span className="tg-list__note">
                  Stock lives per location; transfers happen in Inventory.
                </span>
              </li>
            </ul>
          </Tile>
          <Tile tone="mint" title="Preview">
            {/* The xl thumb is a full-width 4:3 media block, so the name and the
                price sit under it rather than beside it. */}
            <Thumb icon={categoryIcon(category)} tone={categoryTone(category)} size="xl" />
            <div className="min-w-0">
              <b className="tg-truncate block">{name.trim() || 'Your product'}</b>
              <div className="tg-num tg-num--sm">{priceN > 0 ? fmtMoney(priceN) : '$0'}</div>
            </div>
          </Tile>
        </>
      }
    />
  );
}
