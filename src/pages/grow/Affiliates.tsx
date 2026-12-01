import { IconAward, IconCash, IconPlayerPause, IconUserPlus } from '@tabler/icons-react';

import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { ListPage } from '@/components/patterns/ListPage';
import { Avatar, Button, Chip, type Column, Status } from '@/components/ui';
import { type Affiliate, affiliates, affiliateSummary } from '@/data/demo';
import { fmtDate, fmtMoney, fmtNumber, fmtPercent } from '@/lib/format';
import { toast } from '@/lib/toast';

const TIERS: Record<Affiliate['tier'], string> = {
  gold: 'Gold',
  silver: 'Silver',
  bronze: 'Bronze',
};
const TIER_TONE: Record<Affiliate['tier'], 'warn' | 'neutral' | 'line'> = {
  gold: 'warn',
  silver: 'neutral',
  bronze: 'line',
};

const COLUMNS: Column<Affiliate>[] = [
  {
    key: 'name',
    header: 'Partner',
    kind: 'strong',
    sort: 'name',
    cell: (a) => (
      <span className="flex items-center gap-3">
        <Avatar name={a.name} tone={a.tone} size="sm" />
        <span className="min-w-0">
          <span className="tg-truncate block">{a.name}</span>
          <span className="tg-tiny tg-truncate block">{a.handle}</span>
        </span>
      </span>
    ),
  },
  {
    key: 'code',
    header: 'Code',
    sort: 'code',
    cell: (a) => <span className="tg-mono">{a.code}</span>,
  },
  {
    key: 'tier',
    header: 'Tier',
    sort: 'tier',
    cell: (a) => (
      <Chip tone={TIER_TONE[a.tier]} size="sm">
        {TIERS[a.tier]}
      </Chip>
    ),
  },
  {
    key: 'clicks',
    header: 'Clicks',
    kind: 'num',
    sort: 'clicks',
    cell: (a) => fmtNumber(a.clicks),
  },
  {
    key: 'orders',
    header: 'Orders',
    kind: 'num',
    sort: 'orders',
    cell: (a) => fmtNumber(a.orders),
  },
  {
    key: 'conversion',
    header: 'Converts',
    kind: 'num',
    sort: (a) => a.orders / a.clicks,
    cell: (a) => fmtPercent((a.orders / a.clicks) * 100),
  },
  {
    key: 'revenue',
    header: 'Revenue',
    kind: 'num',
    sort: 'revenue',
    cell: (a) => <b>{fmtMoney(a.revenue)}</b>,
  },
  {
    key: 'commission',
    header: 'Commission',
    kind: 'num',
    sort: 'commission',
    cell: (a) => (
      <span className="inline-flex flex-col items-end">
        <span>{fmtMoney(a.commission)}</span>
        <span className="tg-tiny">{fmtPercent(a.rate, 0)} rate</span>
      </span>
    ),
  },
  {
    key: 'lastPayout',
    header: 'Last paid',
    sort: 'lastPayout',
    cell: (a) => (a.lastPayout ? fmtDate(a.lastPayout, 'short') : 'Not yet'),
  },
  {
    key: 'status',
    header: 'Status',
    sort: 'status',
    cell: (a) => <Status value={a.status} size="sm" />,
  },
];

export default function Affiliates(): React.JSX.Element {
  return (
    <ListPage<Affiliate>
      title="Affiliates"
      subtitle="Makers and writers who send customers our way, and what they have earned."
      actions={
        <>
          <Button
            icon={IconCash}
            onClick={() => toast({ text: 'Payouts queued for the next run.', tone: 'good' })}
          >
            Pay out
          </Button>
          <Button
            variant="accent"
            icon={IconUserPlus}
            onClick={() => toast('An invitation link is copied to your clipboard.')}
          >
            Invite partner
          </Button>
        </>
      }
      lead={
        <Stagger className="tg-bento">
          <Kpi
            label="Partners"
            value={affiliateSummary.partners}
            tone="butter"
            foot={`${affiliateSummary.active} sending traffic`}
          />
          <Kpi
            label="Referred revenue"
            value={affiliateSummary.revenue}
            format={fmtMoney}
            foot={`From ${fmtNumber(affiliateSummary.orders)} orders`}
          />
          <Kpi
            label="Commission"
            value={affiliateSummary.commission}
            format={fmtMoney}
            foot={`${fmtMoney(affiliateSummary.pendingPayout)} due this month`}
          />
          <Kpi
            label="Converts"
            value={affiliateSummary.conversionPct}
            suffix="%"
            foot={`Of ${fmtNumber(affiliateSummary.clicks)} clicks`}
          />
        </Stagger>
      }
      columns={COLUMNS}
      rows={affiliates}
      rowKey={(a) => a.id}
      searchKeys={['name', 'handle', 'code']}
      searchPlaceholder="Search partners or codes"
      filters={[
        {
          id: 'tier',
          label: 'Tier',
          icon: IconAward,
          options: (Object.keys(TIERS) as Affiliate['tier'][]).map((t) => ({
            value: t,
            label: TIERS[t],
          })),
          get: (a) => a.tier,
        },
      ]}
      tabs={[
        { id: 'all', label: 'All' },
        { id: 'active', label: 'Active', filter: (a) => a.status === 'active' },
        { id: 'pending', label: 'Pending', filter: (a) => a.status === 'pending' },
        { id: 'paused', label: 'Paused', filter: (a) => a.status === 'paused' },
      ]}
      bulkActions={[
        { label: 'Pay out', icon: IconCash },
        { label: 'Pause', icon: IconPlayerPause },
      ]}
      onRowClick={(a) => toast(`${a.name} earns ${fmtPercent(a.rate, 0)} on every order.`)}
      caption="Affiliate partners"
    />
  );
}
