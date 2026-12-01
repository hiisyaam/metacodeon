import { IconBolt, IconCheck, IconClock, IconStar, IconX } from '@tabler/icons-react';

import { KitNote, KitRow, KitTile } from '@/components/kit/Kit';
import { Stagger } from '@/components/motion/Stagger';
import { PageHead } from '@/components/shell/PageHead';
import { Avatar, AvatarStack, Chip, Count, Delta, Status, Thumb, Track } from '@/components/ui';
import { orderNo, ordersToday, products, stockStatus, team } from '@/data/demo';
import { fmtMoney, fmtTime } from '@/lib/format';
import { type Tone } from '@/lib/status';

const TONES: { tone: Tone; label: string; note: string }[] = [
  { tone: 'good', label: 'Good', note: 'mint' },
  { tone: 'warn', label: 'Pending', note: 'butter' },
  { tone: 'bad', label: 'Urgent', note: 'coral' },
  { tone: 'info', label: 'Featured', note: 'green' },
  { tone: 'ink', label: 'Ink', note: 'ink' },
  { tone: 'neutral', label: 'Neutral', note: 'bone 2' },
  { tone: 'line', label: 'Line', note: '2px ink' },
  { tone: 'default', label: 'Default', note: 'bone 2' },
];

const WORDS = [
  'paid',
  'pending',
  'shipped',
  'delivered',
  'refunded',
  'cancelled',
  'active',
  'draft',
  'archived',
  'live',
  'scheduled',
  'ended',
  'in stock',
  'low stock',
  'out of stock',
  'featured',
  'new',
  'vip',
];

export default function StatusPage(): React.JSX.Element {
  const recent = ordersToday.slice(0, 6);
  const stock = products.filter((p) => p.status === 'active').slice(0, 8);

  return (
    <>
      <PageHead
        title="Status"
        subtitle="Mint means good, butter means pending, coral means urgent. Every status is a word in a pill, so color alone never carries the meaning."
      />
      <Stagger className="tg-bento">
        <KitTile
          title="Chip tones"
          span={7}
          description="Eight tones. The first three are the product's traffic light; info is the canvas green for labels like featured or new; the rest are neutrals."
        >
          <KitRow label="Tones">
            {TONES.map((t) => (
              <Chip key={t.tone} tone={t.tone}>
                {t.label}
              </Chip>
            ))}
          </KitRow>
          <KitRow label="With dot">
            <Chip tone="good" dot>
              Live
            </Chip>
            <Chip tone="warn" dot>
              Scheduled
            </Chip>
            <Chip tone="bad" dot>
              Ended
            </Chip>
            <Chip tone="neutral" dot>
              Paused
            </Chip>
          </KitRow>
          <KitRow label="With icon">
            <Chip tone="good" icon={IconCheck}>
              Approved
            </Chip>
            <Chip tone="warn" icon={IconClock}>
              Waiting
            </Chip>
            <Chip tone="bad" icon={IconX}>
              Declined
            </Chip>
            <Chip tone="info" icon={IconStar}>
              Featured
            </Chip>
            <Chip tone="ink" icon={IconBolt}>
              Rush
            </Chip>
          </KitRow>
          <KitRow label="Sizes">
            <Chip tone="good" size="sm">
              Small
            </Chip>
            <Chip tone="good">Medium</Chip>
            <Chip tone="good" size="lg">
              Large
            </Chip>
          </KitRow>
          <KitRow label="Removable">
            <Chip tone="ink" onRemove={() => undefined}>
              Bestseller
            </Chip>
            <Chip tone="neutral" onRemove={() => undefined}>
              Gift
            </Chip>
            <Chip tone="line" onRemove={() => undefined}>
              Limited
            </Chip>
          </KitRow>
        </KitTile>

        <KitTile
          title="Status words"
          span={5}
          description="Status takes a word and picks the tone from one shared map, so an order, a campaign and a product agree on what pending looks like."
        >
          <div className="flex flex-wrap gap-2">
            {WORDS.map((w) => (
              <Status key={w} value={w} />
            ))}
          </div>
          <KitNote className="mt-4">
            Unknown words fall back to the default tone. Add words to the map, not to pages.
          </KitNote>
        </KitTile>

        <KitTile
          title="Counts and deltas"
          description="Counts are for badges in the nav and on tabs. Deltas pair an arrow with the number and get their tone from the sign; invert flips it for costs and return rates."
        >
          <KitRow label="Count">
            <Count value={24} />
            <Count value={3} tone="accent" />
            <Count value={12} tone="neutral" />
            <Count value={7} tone="ink" />
            <Count value="99+" />
          </KitRow>
          <KitRow label="Delta">
            <Delta value={18} label="vs August" />
            <Delta value={-4} label="vs last week" />
            <Delta value={0.4} unit=" pts" decimals={1} invert label="return rate" />
            <Delta value={12} tone="ink" />
          </KitRow>
          <KitRow label="On color">
            <div className="tg-tile tg-tile--butter flex items-center gap-3 p-4">
              <span className="tg-num tg-num--md">86%</span>
              <Delta value={8} light />
            </div>
            <div className="tg-tile tg-tile--green flex items-center gap-3 p-4">
              <span className="tg-num tg-num--md">2.9%</span>
              <Delta value={-1.2} decimals={1} light />
            </div>
          </KitRow>
        </KitTile>

        <KitTile
          title="Presence and progress"
          description="Avatars carry a presence dot in three tones, ringed in the paint behind it so it reads on a bone, butter or coral disc alike, and sized from the avatar so it rides the edge at every size. Tracks fill from zero on mount; their tone follows the message, not the value."
        >
          <KitRow label="Presence">
            {team.slice(0, 4).map((m) => (
              <Avatar key={m.id} name={m.name} tone={m.tone} status={m.status} />
            ))}
            <AvatarStack people={team} size="sm" max={4} />
          </KitRow>
          <KitRow label="Sizes">
            <Avatar name={team[0]?.name ?? ''} tone="butter" size="xs" />
            <Avatar name={team[1]?.name ?? ''} tone="coral" size="sm" />
            <Avatar name={team[2]?.name ?? ''} tone="mint" size="md" />
            <Avatar name={team[3]?.name ?? ''} tone="green" size="lg" />
            <Avatar name={team[4]?.name ?? ''} tone="bone" size="xl" />
          </KitRow>
          <KitRow label="Tracks" stack>
            <Track value={86} label="Fulfilled" />
            <Track value={62} tone="accent" label="Goal" size="thin" />
            <Track value={31} max={50} tone="good" label="Storage" size="fat" />
            <Track value={91} tone="bad" label="Backorders" />
          </KitRow>
          <KitRow label="Thumbs">
            <Thumb icon={IconStar} tone="good" />
            <Thumb icon={IconStar} tone="accent" />
            <Thumb icon={IconStar} tone="bad" />
            <Thumb icon={IconStar} tone="primary" />
            <Thumb icon={IconStar} tone="ink" />
            <Thumb icon={IconStar} tone="neutral" />
          </KitRow>
        </KitTile>

        <KitTile
          title="In context: orders"
          description="The same Status pill on today's orders, from the shared demo data."
        >
          <ul className="tg-list tg-list--lined">
            {recent.map((o) => (
              <li key={o.id}>
                <span className="tg-mono tg-tabular">{orderNo(o.id)}</span>
                <span className="tg-grow tg-truncate">{o.customer}</span>
                <span className="tg-tabular">{fmtMoney(o.total)}</span>
                <Status value={o.status} size="sm" />
                <span className="tg-tiny w-12 text-right">{fmtTime(o.placed)}</span>
              </li>
            ))}
          </ul>
        </KitTile>

        <KitTile
          title="In context: stock"
          description="Stock status is derived from the count, so a product never has to store a word that can go stale."
        >
          <ul className="tg-list tg-list--lined">
            {stock.map((p) => (
              <li key={p.id}>
                <span className="tg-grow tg-truncate">{p.name}</span>
                <span className="tg-tabular tg-tiny w-16 text-right">{p.stock} units</span>
                <Status value={stockStatus(p)} size="sm" />
              </li>
            ))}
          </ul>
        </KitTile>
      </Stagger>
    </>
  );
}
