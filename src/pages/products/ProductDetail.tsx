import { IconCopy, IconExternalLink, IconPhotoPlus, IconWorld } from '@tabler/icons-react';
import { useState } from 'react';

import { DetailPage } from '@/components/patterns/DetailPage';
import {
  Button,
  Chip,
  type Column,
  Dl,
  Field,
  Fields,
  Input,
  Select,
  Stars,
  Status,
  Switch,
  Table,
  Textarea,
  Thumb,
  Tile,
  Track,
} from '@/components/ui';
import {
  inventoryFor,
  locations,
  productById,
  productExtra,
  products,
  stockStatus,
} from '@/data/demo';
import { CATEGORIES, categoryIcon } from '@/data/demo/catalog';
import { fmtDate, fmtMoney, fmtNumber } from '@/lib/format';
import { toast } from '@/lib/toast';

/* The detail page opens on the first product in the demo catalog. */
const ID = products[0]?.id ?? '';
const product = productById(ID);
const extra = productExtra(ID);
const inv = inventoryFor(ID);

type Variant = NonNullable<typeof extra>['variants'][number];

const VARIANT_COLUMNS: Column<Variant>[] = [
  { key: 'name', header: 'Variant', kind: 'strong' },
  { key: 'sku', header: 'SKU', cell: (v) => <span className="tg-mono">{v.sku}</span> },
  {
    key: 'price',
    header: 'Price',
    kind: 'num',
    cell: (v) => (
      <Input
        size="sm"
        prefix="$"
        defaultValue={v.price.toFixed(2)}
        inputMode="decimal"
        aria-label={`Price for ${v.name}`}
        wrapClassName="w-28 ml-auto"
      />
    ),
  },
  {
    key: 'stock',
    header: 'Stock',
    kind: 'num',
    cell: (v) => (
      <Input
        size="sm"
        defaultValue={String(v.stock)}
        inputMode="numeric"
        aria-label={`Stock for ${v.name}`}
        wrapClassName="w-20 ml-auto"
      />
    ),
  },
];

export default function ProductDetail(): React.JSX.Element {
  const [price, setPrice] = useState(product?.price ?? 0);
  const [cost, setCost] = useState(product?.cost ?? 0);
  if (!product || !extra || !inv) return <DetailPage title="Product">No product.</DetailPage>;
  const margin = price > 0 ? Math.round(((price - cost) / price) * 100) : 0;
  const total = inv.studio + inv.warehouse;

  return (
    <DetailPage
      title={product.name}
      docTitle={product.name}
      subtitle={`${product.id} · ${product.category} · updated ${fmtDate(product.updated)}`}
      actions={
        <>
          <Button
            variant="ghost"
            icon={IconExternalLink}
            onClick={() => toast('The storefront opens in a new tab.')}
          >
            Preview
          </Button>
          <Button
            icon={IconCopy}
            onClick={() => toast({ text: 'Duplicated as a draft.', tone: 'good' })}
          >
            Duplicate
          </Button>
          <Button variant="accent" onClick={() => toast({ text: 'Product saved.', tone: 'good' })}>
            Save
          </Button>
        </>
      }
      meta={
        <>
          <Status value={product.status} />
          <Status value={stockStatus(product)} />
          {product.reviews > 0 && (
            <span className="flex items-center gap-2">
              <Stars value={product.rating} />
              <span className="tg-tiny">
                {product.rating.toFixed(1)} from {product.reviews} reviews
              </span>
            </span>
          )}
        </>
      }
      tabs={[
        {
          id: 'details',
          label: 'Details',
          content: (
            <>
              <Tile title="Description">
                <Field label="Title" htmlFor="pd-title">
                  <Input id="pd-title" defaultValue={product.name} />
                </Field>
                <Field
                  label="Description"
                  htmlFor="pd-desc"
                  hint="Shown on the product page and in search results."
                >
                  <Textarea id="pd-desc" rows={5} defaultValue={extra.description} />
                </Field>
              </Tile>
              <Tile title="Specifications">
                <Fields cols={2}>
                  <Field label="Materials" htmlFor="pd-mat">
                    <Input id="pd-mat" defaultValue={extra.materials} />
                  </Field>
                  <Field label="Dimensions" htmlFor="pd-dim">
                    <Input id="pd-dim" defaultValue={extra.dimensions} />
                  </Field>
                  <Field label="Weight" htmlFor="pd-w">
                    <Input id="pd-w" defaultValue={extra.weight} />
                  </Field>
                  <Field label="Care" htmlFor="pd-care">
                    <Input id="pd-care" defaultValue={extra.care} />
                  </Field>
                </Fields>
              </Tile>
            </>
          ),
        },
        {
          id: 'media',
          label: 'Media',
          count: extra.media.length,
          content: (
            <Tile
              title="Media"
              actions={
                <Button
                  size="sm"
                  variant="soft"
                  icon={IconPhotoPlus}
                  onClick={() => toast('The uploader opens here.')}
                >
                  Add
                </Button>
              }
            >
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {extra.media.map((m, i) => (
                  <figure key={m.id} className="tg-inset flex flex-col items-center gap-2 p-4">
                    <Thumb icon={categoryIcon(product.category)} tone={m.tone} size="xl" />
                    <figcaption className="tg-tiny">
                      {m.label}
                      {i === 0 ? ' · cover' : ''}
                    </figcaption>
                  </figure>
                ))}
              </div>
              <p className="tg-tiny">
                Drag to reorder. The first image is the cover on the storefront and in the catalog.
              </p>
            </Tile>
          ),
        },
        {
          id: 'variants',
          label: 'Variants',
          count: extra.variants.length,
          content: (
            <Tile
              title="Variants"
              actions={
                <Button
                  size="sm"
                  variant="soft"
                  onClick={() => toast('A new variant row is added here.')}
                >
                  Add variant
                </Button>
              }
            >
              <Table<Variant>
                columns={VARIANT_COLUMNS}
                rows={extra.variants}
                rowKey={(v) => v.id}
                caption="Variants"
              />
            </Tile>
          ),
        },
        {
          id: 'pricing',
          label: 'Pricing',
          content: (
            <Tile title="Pricing">
              <Fields cols={3}>
                <Field label="Price" htmlFor="pd-price">
                  <Input
                    id="pd-price"
                    prefix="$"
                    inputMode="decimal"
                    value={String(price)}
                    onChange={(e) => setPrice(Number(e.target.value) || 0)}
                  />
                </Field>
                <Field label="Compare at" htmlFor="pd-cmp" hint="Shown struck through.">
                  <Input
                    id="pd-cmp"
                    prefix="$"
                    inputMode="decimal"
                    defaultValue={String(extra.compareAt)}
                  />
                </Field>
                <Field label="Cost" htmlFor="pd-cost">
                  <Input
                    id="pd-cost"
                    prefix="$"
                    inputMode="decimal"
                    value={String(cost)}
                    onChange={(e) => setCost(Number(e.target.value) || 0)}
                  />
                </Field>
              </Fields>
              <div className="tg-inset p-4">
                <Dl
                  items={[
                    { term: 'Margin', detail: <b>{margin}%</b> },
                    { term: 'Profit a unit', detail: fmtMoney(price - cost) },
                    {
                      term: 'Taxable',
                      detail: <Switch size="sm" defaultChecked label="Charge tax" />,
                    },
                  ]}
                />
              </div>
            </Tile>
          ),
        },
        {
          id: 'seo',
          label: 'SEO',
          content: (
            <Tile title="Search listing">
              <Field label="Page title" htmlFor="pd-seo-t">
                <Input id="pd-seo-t" defaultValue={extra.seo.title} />
              </Field>
              <Field label="Handle" htmlFor="pd-seo-h">
                <Input id="pd-seo-h" prefix="/products/" defaultValue={extra.handle} />
              </Field>
              <Field label="Meta description" htmlFor="pd-seo-d">
                <Textarea id="pd-seo-d" rows={3} defaultValue={extra.seo.description} />
              </Field>
              <div className="tg-inset p-4">
                <div className="tg-tiny flex items-center gap-1">
                  <IconWorld size={14} stroke={2.1} aria-hidden="true" />
                  sundry.studio › products › {extra.handle}
                </div>
                <b className="text-info">{extra.seo.title}</b>
                <p className="tg-tiny">{extra.seo.description}</p>
              </div>
            </Tile>
          ),
        },
      ]}
      aside={
        <>
          <Tile title="Status">
            <Field label="Status" htmlFor="pd-status">
              <Select
                id="pd-status"
                defaultValue={product.status}
                options={[
                  { value: 'active', label: 'Active' },
                  { value: 'draft', label: 'Draft' },
                  { value: 'archived', label: 'Archived' },
                ]}
              />
            </Field>
            <Switch defaultChecked label="Show on storefront" />
            <Switch label="Allow pre-orders" description="Sell while out of stock." />
          </Tile>
          <Tile title="Organization">
            <Field label="Category" htmlFor="pd-cat">
              <Select
                id="pd-cat"
                defaultValue={product.category}
                options={CATEGORIES.map((c) => ({ value: c, label: c }))}
                icon={categoryIcon(product.category)}
              />
            </Field>
            <div className="tg-field">
              <span className="tg-field__label">Collections</span>
              <div className="flex flex-wrap gap-2">
                {extra.collections.map((c) => (
                  <Chip key={c} tone="ink" size="sm" onRemove={() => toast(`Removed from ${c}.`)}>
                    {c}
                  </Chip>
                ))}
              </div>
            </div>
            <div className="tg-field">
              <span className="tg-field__label">Tags</span>
              <div className="flex flex-wrap gap-2">
                {extra.tags.map((t) => (
                  <Chip key={t} tone="neutral" size="sm">
                    {t}
                  </Chip>
                ))}
              </div>
            </div>
          </Tile>
          <Tile title="Inventory" more={{ label: 'All stock', to: 'products/inventory' }}>
            <div className="tg-num tg-num--md">{fmtNumber(total)}</div>
            <div className="tg-tiny">
              on hand · {fmtNumber(inv.incoming)} incoming
              {product.restock ? ` ${fmtDate(product.restock, 'short')}` : ''}
            </div>
            <ul className="tg-list tg-rows">
              {locations.map((l) => {
                const n = l.id === 'studio' ? inv.studio : inv.warehouse;
                return (
                  <li key={l.id}>
                    <div className="tg-rows__row">
                      <span>{l.name}</span>
                      <span>{fmtNumber(n)}</span>
                    </div>
                    <Track
                      value={total ? (n / total) * 100 : 0}
                      size="thin"
                      tone={l.tone as 'primary' | 'ink'}
                      label={`${l.name}, ${n} units`}
                    />
                  </li>
                );
              })}
            </ul>
          </Tile>
        </>
      }
    />
  );
}
