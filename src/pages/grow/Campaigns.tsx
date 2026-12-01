import {
  IconCategory,
  IconCopy,
  IconPlayerPause,
  IconPlus,
  IconSpeakerphone,
  IconTrash,
} from '@tabler/icons-react';

import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { ListPage } from '@/components/patterns/ListPage';
import { Avatar, Button, Chip, type Column, Status, Track } from '@/components/ui';
import { type Campaign, campaigns, campaignSummary, teamById } from '@/data/demo';
import { useGo } from '@/hooks/useGo';
import { fmtDate, fmtMoney, fmtNumber } from '@/lib/format';
import { toast } from '@/lib/toast';

const TYPES: Record<Campaign['type'], string> = {
  sale: 'Sale',
  shipping: 'Shipping',
  referral: 'Referral',
  email: 'Email',
  social: 'Social',
};
const CHANNELS = [...new Set(campaigns.map((c) => c.channel))];
const roas = (c: Campaign): number => (c.spent > 0 ? c.revenue / c.spent : 0);

const COLUMNS: Column<Campaign>[] = [
  {
    key: 'name',
    header: 'Campaign',
    kind: 'strong',
    sort: 'name',
    cell: (c) => (
      <span className="min-w-0">
        <span className="tg-truncate block">{c.name}</span>
        <span className="tg-tiny tg-truncate block">{c.offer}</span>
      </span>
    ),
  },
  {
    key: 'type',
    header: 'Type',
    sort: 'type',
    cell: (c) => (
      <Chip tone="neutral" size="sm">
        {TYPES[c.type]}
      </Chip>
    ),
  },
  { key: 'channel', header: 'Channel', sort: 'channel' },
  {
    key: 'owner',
    header: 'Owner',
    sort: 'owner',
    cell: (c) => {
      const who = teamById(c.owner);
      return (
        <span className="tg-table__who">
          <Avatar name={who?.name ?? ''} tone={who?.tone} size="sm" />
          {who?.name.split(' ')[0]}
        </span>
      );
    },
  },
  {
    key: 'spent',
    header: 'Budget',
    kind: 'num',
    sort: 'spent',
    cell: (c) => (
      <span className="inline-flex w-28 flex-col items-end gap-1">
        <span>
          {fmtMoney(c.spent)} of {fmtMoney(c.budget)}
        </span>
        <Track
          value={c.budget > 0 ? (c.spent / c.budget) * 100 : 0}
          size="thin"
          tone={c.spent > c.budget ? 'bad' : 'accent'}
          label={`${c.name}, budget used`}
          className="w-full"
        />
      </span>
    ),
  },
  {
    key: 'revenue',
    header: 'Revenue',
    kind: 'num',
    sort: 'revenue',
    cell: (c) => <b>{fmtMoney(c.revenue)}</b>,
  },
  {
    key: 'roas',
    header: 'Return',
    kind: 'num',
    sort: (c) => roas(c),
    cell: (c) => (c.spent > 0 ? `${roas(c).toFixed(1)}×` : '—'),
  },
  {
    key: 'orders',
    header: 'Orders',
    kind: 'num',
    sort: 'orders',
    cell: (c) => fmtNumber(c.orders),
  },
  {
    key: 'end',
    header: 'Ends',
    sort: 'end',
    cell: (c) => (c.end ? fmtDate(c.end, 'short') : 'Open'),
  },
  {
    key: 'status',
    header: 'Status',
    sort: 'status',
    cell: (c) => <Status value={c.status} size="sm" />,
  },
];

export default function Campaigns(): React.JSX.Element {
  const go = useGo();
  return (
    <ListPage<Campaign>
      title="Campaigns"
      subtitle={`${campaignSummary.live} running now. ${campaignSummary.endingTonight} finish tonight.`}
      actions={
        <>
          <Button
            icon={IconCopy}
            onClick={() => toast('Pick a finished campaign to copy its settings.')}
          >
            Duplicate
          </Button>
          <Button variant="accent" icon={IconPlus} to="grow/campaign-builder">
            New campaign
          </Button>
        </>
      }
      lead={
        <Stagger className="tg-bento">
          <Kpi
            label="Live"
            value={campaignSummary.live}
            tone="mint"
            foot={`${campaignSummary.scheduled} more scheduled`}
          />
          <Kpi
            label="Ending tonight"
            value={campaignSummary.endingTonight}
            tone="coral"
            foot="Offers expire at midnight"
          />
          <Kpi
            label="Spent this month"
            value={campaignSummary.spentMonth}
            format={fmtMoney}
            foot="Across every channel"
          />
          <Kpi
            label="Revenue attributed"
            value={campaignSummary.revenueMonth}
            format={fmtMoney}
            tone="butter"
            foot={`${(campaignSummary.revenueMonth / campaignSummary.spentMonth).toFixed(1)}× on spend`}
          />
        </Stagger>
      }
      columns={COLUMNS}
      rows={campaigns}
      rowKey={(c) => c.id}
      searchKeys={['name', 'offer', 'channel']}
      searchPlaceholder="Search campaigns"
      filters={[
        {
          id: 'type',
          label: 'Type',
          icon: IconCategory,
          options: (Object.keys(TYPES) as Campaign['type'][]).map((t) => ({
            value: t,
            label: TYPES[t],
          })),
          get: (c) => c.type,
        },
        {
          id: 'channel',
          label: 'Channel',
          icon: IconSpeakerphone,
          options: CHANNELS.map((c) => ({ value: c, label: c })),
          get: (c) => c.channel,
        },
      ]}
      tabs={[
        { id: 'all', label: 'All' },
        { id: 'live', label: 'Live', filter: (c) => c.status === 'live' },
        { id: 'scheduled', label: 'Scheduled', filter: (c) => c.status === 'scheduled' },
        { id: 'paused', label: 'Paused', filter: (c) => c.status === 'paused' },
        { id: 'ended', label: 'Ended', filter: (c) => c.status === 'ended' },
        { id: 'draft', label: 'Draft', filter: (c) => c.status === 'draft' },
      ]}
      bulkActions={[
        { label: 'Pause', icon: IconPlayerPause },
        { label: 'Duplicate', icon: IconCopy },
        { label: 'Delete', icon: IconTrash, danger: true },
      ]}
      onRowClick={() => go('grow/campaign-detail')}
      caption="Campaigns"
    />
  );
}
