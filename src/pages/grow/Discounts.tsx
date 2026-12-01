import { IconCopy, IconPlus, IconPower, IconTag, IconTrash } from '@tabler/icons-react';

import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { ListPage } from '@/components/patterns/ListPage';
import { Button, Chip, type Column, Status, Track } from '@/components/ui';
import { type Discount, discounts, discountSummary, loyalty } from '@/data/demo';
import { fmtDate, fmtMoney, fmtNumber } from '@/lib/format';
import { toast } from '@/lib/toast';

const KINDS: Record<Discount['kind'], string> = {
  percent: 'Percent off',
  fixed: 'Amount off',
  shipping: 'Free delivery',
  bogo: 'Two for one',
};
const APPLIES: Record<string, string> = {
  everything: 'The whole shop',
  textiles: 'Textiles',
  kitchen: 'Kitchen',
  stationery: 'Stationery',
};
const AUDIENCE: Record<string, string> = {
  all: 'Everyone',
  new: 'First order only',
  vip: 'VIP customers',
  circle: loyalty.name,
  wholesale: 'Trade accounts',
};

function offerText(d: Discount): string {
  if (d.kind === 'percent') return `${d.value}% off`;
  if (d.kind === 'fixed') return `${fmtMoney(d.value)} off`;
  return KINDS[d.kind];
}

const COLUMNS: Column<Discount>[] = [
  {
    key: 'code',
    header: 'Code',
    kind: 'strong',
    sort: 'code',
    cell: (d) => <span className="tg-mono">{d.code}</span>,
  },
  {
    key: 'offer',
    header: 'Offer',
    sort: (d) => d.kind,
    cell: (d) => (
      <span className="min-w-0">
        <span className="block">{offerText(d)}</span>
        <span className="tg-tiny">
          {APPLIES[d.applies] ?? d.applies}
          {d.minimum > 0 ? ` · over ${fmtMoney(d.minimum)}` : ''}
        </span>
      </span>
    ),
  },
  {
    key: 'customers',
    header: 'Who',
    sort: 'customers',
    cell: (d) => (
      <Chip tone={d.customers === 'all' ? 'neutral' : 'info'} size="sm">
        {AUDIENCE[d.customers] ?? d.customers}
      </Chip>
    ),
  },
  {
    key: 'used',
    header: 'Used',
    kind: 'num',
    sort: 'used',
    cell: (d) => (
      <span className="inline-flex w-28 flex-col items-end gap-1">
        <span>
          {fmtNumber(d.used)}
          {d.limit > 0 ? ` of ${fmtNumber(d.limit)}` : ''}
        </span>
        {d.limit > 0 && (
          <Track
            value={(d.used / d.limit) * 100}
            size="thin"
            tone="accent"
            label={`${d.code}, ${d.used} of ${d.limit} used`}
            className="w-full"
          />
        )}
      </span>
    ),
  },
  {
    key: 'revenue',
    header: 'Revenue',
    kind: 'num',
    sort: 'revenue',
    cell: (d) =>
      d.revenue > 0 ? <b>{fmtMoney(d.revenue)}</b> : <span className="tg-tiny">—</span>,
  },
  {
    key: 'starts',
    header: 'Runs',
    sort: 'starts',
    cell: (d) =>
      `${fmtDate(d.starts, 'short')} to ${d.ends ? fmtDate(d.ends, 'short') : 'no end date'}`,
  },
  {
    key: 'status',
    header: 'Status',
    sort: 'status',
    cell: (d) => <Status value={d.status} size="sm" />,
  },
];

export default function Discounts(): React.JSX.Element {
  return (
    <ListPage<Discount>
      title="Discounts"
      subtitle={`${discountSummary.active} codes are live and ${discountSummary.scheduled} are waiting for their date.`}
      actions={
        <>
          <Button icon={IconCopy} onClick={() => toast('A bulk code generator opens here.')}>
            Bulk codes
          </Button>
          <Button
            variant="accent"
            icon={IconPlus}
            onClick={() => toast('The discount editor opens here.')}
          >
            New discount
          </Button>
        </>
      }
      lead={
        <Stagger className="tg-bento">
          <Kpi
            label="Live codes"
            value={discountSummary.active}
            tone="mint"
            foot={`${discountSummary.expired} have expired`}
          />
          <Kpi label="Redemptions" value={discountSummary.redeemed} foot="Times a code was used" />
          <Kpi
            label="Revenue with a code"
            value={discountSummary.revenue}
            format={fmtMoney}
            tone="butter"
            foot="All time"
          />
          <Kpi label="Scheduled" value={discountSummary.scheduled} foot="Start on a future date" />
        </Stagger>
      }
      columns={COLUMNS}
      rows={discounts}
      rowKey={(d) => d.id}
      searchKeys={['code', 'applies']}
      searchPlaceholder="Search codes"
      filters={[
        {
          id: 'kind',
          label: 'Kind',
          icon: IconTag,
          options: (Object.keys(KINDS) as Discount['kind'][]).map((k) => ({
            value: k,
            label: KINDS[k],
          })),
          get: (d) => d.kind,
        },
      ]}
      tabs={[
        { id: 'all', label: 'All' },
        { id: 'active', label: 'Live', filter: (d) => d.status === 'active' },
        { id: 'scheduled', label: 'Scheduled', filter: (d) => d.status === 'scheduled' },
        { id: 'expired', label: 'Expired', filter: (d) => d.status === 'expired' },
      ]}
      bulkActions={[
        { label: 'Deactivate', icon: IconPower },
        { label: 'Delete', icon: IconTrash, danger: true },
      ]}
      onRowClick={(d) => toast(`${d.code} opens in the editor.`)}
      caption="Discount codes"
    />
  );
}
