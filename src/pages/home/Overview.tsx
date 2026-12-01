import {
  IconArrowRight,
  IconBell,
  IconCalendar,
  IconDownload,
  IconPlus,
  IconSpeakerphone,
  IconTag,
  IconTruck,
} from '@tabler/icons-react';

import { Bars, Line, Ring } from '@/components/charts';
import { CountUp } from '@/components/motion/CountUp';
import { Stagger } from '@/components/motion/Stagger';
import { PageHead } from '@/components/shell/PageHead';
import {
  Avatar,
  AvatarStack,
  Button,
  Chip,
  type Column,
  Delta,
  Dropdown,
  Icon,
  Link,
  MenuItem,
  MiniCalendar,
  Status,
  Table,
  Tile,
  Track,
} from '@/components/ui';
import {
  activity,
  analytics,
  calendarEvents,
  campaigns,
  campaignSummary,
  type Order,
  orderNo,
  orderSummary,
  ordersToday,
  products,
  productSummary,
  shipping,
  team,
  teamById,
  world,
} from '@/data/demo';
import { LOCALE, fmtAgo, fmtCompact, fmtDate, fmtMoney, fmtNumber, fmtTime } from '@/lib/format';
import { toast } from '@/lib/toast';

const SQ_TONES = ['bg-bad', 'bg-accent', 'bg-primary', 'bg-ink', 'bg-surface'];

function monthName(iso: string, offset = 0): string {
  const d = new Date(`${iso.slice(0, 10)}T12:00:00`);
  d.setMonth(d.getMonth() + offset);
  return new Intl.DateTimeFormat(LOCALE, { month: 'long' }).format(d);
}

function dayLabel(iso: string): string {
  const d = new Date(`${iso}T12:00:00`);
  const weekday = new Intl.DateTimeFormat(LOCALE, { weekday: 'short' }).format(d);
  return `${weekday} ${d.getDate()}`;
}

const ORDER_COLUMNS: Column<Order>[] = [
  { key: 'id', header: 'Order', kind: 'id', cell: (o) => orderNo(o.id) },
  {
    key: 'customer',
    header: 'Customer',
    kind: 'strong',
    cell: (o) => (
      <span className="tg-table__who">
        <Avatar name={o.customer} size="sm" />
        {o.customer}
      </span>
    ),
  },
  { key: 'items', header: 'Items', kind: 'num' },
  { key: 'total', header: 'Total', kind: 'num', cell: (o) => <b>{fmtMoney(o.total)}</b> },
  { key: 'status', header: 'Status', cell: (o) => <Status value={o.status} size="sm" /> },
  { key: 'placed', header: 'Placed', cell: (o) => fmtTime(o.placed) },
];

export default function Overview(): React.JSX.Element {
  const stats = world.today_stats;
  const first = world.user.name.split(' ')[0] ?? world.user.name;
  const monthStart = `${world.today.slice(0, 7)}-01`;
  const thisMonth = monthName(world.today);
  const lastMonth = monthName(world.today, -1);
  const rev = analytics.revenue;
  const goalPct = Math.round((rev.month / rev.goal) * 100);
  const top = [...products]
    .filter((p) => p.status === 'active')
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 5);
  const topMax = top[0]?.sold ?? 1;
  const ending = campaigns.filter((c) => c.status === 'live' && c.end?.startsWith(world.today));
  const recent = ordersToday.slice(0, 6);
  const events = calendarEvents.filter((e) => e.date.startsWith(world.today.slice(0, 7)));
  const dots = Object.fromEntries(
    events.map((e) => [Number(e.date.slice(8, 10)), e.tone === 'bad' ? 'bad' : 'warn']),
  ) as Record<number, 'bad' | 'warn'>;
  const feed = activity.slice(0, 4);
  const returnDelta = orderSummary.returnRateDelta;

  return (
    <>
      <PageHead
        title={`${world.greeting}, ${first}.`}
        docTitle="Overview"
        subtitle={`${fmtDate(world.today, 'weekday')} · ${fmtNumber(stats.ordersToday)} orders to pack, ${stats.campaignsEnding} campaigns ending, ${stats.reviewsWaiting} review waiting.`}
        actions={
          <>
            <Button variant="ghost" icon={IconCalendar}>
              {fmtDate(monthStart, 'short')} – {fmtDate(world.today, 'short')}
            </Button>
            <Button
              iconOnly
              icon={IconBell}
              dot
              aria-label={`${stats.unreadMessages} unread notifications`}
              to="workspace/inbox"
            />
            <Dropdown
              placement="bottom-end"
              trigger={
                <Button variant="accent" icon={IconPlus}>
                  New
                </Button>
              }
            >
              <MenuItem icon={IconPlus} onSelect={() => toast('Opening the product form.')}>
                Product
              </MenuItem>
              <MenuItem icon={IconTag} onSelect={() => toast('Opening the discount form.')}>
                Discount
              </MenuItem>
              <MenuItem
                icon={IconSpeakerphone}
                onSelect={() => toast('Opening the campaign builder.')}
              >
                Campaign
              </MenuItem>
            </Dropdown>
          </>
        }
      />

      <Stagger className="tg-bento">
        <Tile
          tone="butter"
          span={5}
          tall
          title={`Revenue · ${thisMonth}`}
          actions={<Delta value={rev.deltaPct} label={`vs ${lastMonth}`} />}
        >
          <div className="tg-num tg-num--hero">
            <CountUp value={rev.month} format={fmtMoney} />
          </div>
          <div className="tg-tiny tg-tiny--2">
            {fmtMoney(stats.revenueToday)} today so far · {fmtNumber(orderSummary.month)} orders
            this month
          </div>
          <div className="mt-auto">
            <Bars
              data={rev.weekly.map((w, i) => ({
                label: w.label,
                value: w.value,
                muted: w.period === 'aug',
                current: i === rev.weekly.length - 1,
              }))}
              height={150}
              max={35000}
              marker={{
                before: 4,
                leftLabel: lastMonth.slice(0, 3).toUpperCase(),
                rightLabel: thisMonth.slice(0, 3).toUpperCase(),
              }}
              format={(v) => fmtCompact(v)}
              label={`Revenue by week, ${lastMonth} and ${thisMonth}`}
            />
          </div>
          <div className="tg-stack" style={{ gap: 8 }}>
            <div className="flex justify-between font-bold">
              <span>Goal {fmtMoney(rev.goal)}</span>
              <span>{goalPct}%</span>
            </div>
            <Track value={goalPct} tone="ink" size="md" label="Progress to the monthly goal" />
          </div>
        </Tile>

        <Tile
          span={3}
          className="tg-kpi"
          title="Orders"
          actions={<Delta value={orderSummary.deltaPct} light />}
        >
          <div className="tg-num tg-num--kpi">
            <CountUp value={orderSummary.month} />
          </div>
          <div className="tg-ring mt-auto">
            <Ring value={orderSummary.fulfilledPct} label="Fulfilled" />
            <div>
              <b className="text-base">{orderSummary.fulfilledPct}% fulfilled</b>
              <div className="tg-tiny">
                {fmtNumber(orderSummary.toPack)} to pack · {orderSummary.today} today
              </div>
            </div>
          </div>
        </Tile>

        <Tile
          span={4}
          className="tg-kpi"
          title="Visitors · 30 days"
          actions={<Delta value={analytics.visitors.deltaPct} light />}
        >
          <div className="tg-num tg-num--kpi">
            <CountUp value={analytics.visitors.total} format={fmtCompact} />
          </div>
          <Line
            data={analytics.visitors.daily}
            max={5000}
            height={92}
            label="Visitors, last two weeks"
          />
          <div className="tg-tiny">
            Conversion {analytics.visitors.conversionPct}% · Best source:{' '}
            {analytics.visitors.bestSource}
          </div>
        </Tile>

        <Tile
          tone="mint"
          span={4}
          title="Top products"
          more={{ label: `All ${fmtNumber(productSummary.total)}`, to: 'products/list' }}
        >
          <ul className="tg-list">
            {top.map((p, i) => (
              <li key={p.id}>
                <span className={`tg-list__sq ${SQ_TONES[i] ?? 'bg-ink'}`} aria-hidden="true" />
                <span className="tg-list__name">{p.name}</span>
                <span className="tg-list__bar">
                  <Track
                    value={(p.sold / topMax) * 100}
                    tone="ink"
                    size="thin"
                    label={`${p.name}, ${p.sold} sold`}
                  />
                </span>
                <span className="tg-list__num">{fmtNumber(p.sold)}</span>
              </li>
            ))}
          </ul>
        </Tile>

        <Tile tone="coral" span={3} className="tg-cta">
          <h2 className="tg-title tg-title--2xl">{ending.length} campaigns end tonight</h2>
          <p className="font-medium">{ending.map((c) => c.name).join(' · ')}</p>
          <p className="tg-tiny tg-tiny--2 mt-auto pr-16">
            Extend, duplicate, or let them close at midnight.
          </p>
          <Link
            to="grow/campaigns"
            className="tg-cta__go"
            aria-label={`Open the ${campaignSummary.endingTonight} campaigns ending tonight`}
          >
            <Icon icon={IconArrowRight} size={22} />
          </Link>
        </Tile>

        <Tile span={7} title="Recent orders" more={{ label: 'View all', to: 'orders/list' }}>
          <Table<Order>
            columns={ORDER_COLUMNS}
            rows={recent}
            rowKey={(o) => String(o.id)}
            caption="Orders placed today"
          />
        </Tile>

        <Tile span={5}>
          <MiniCalendar
            month={world.today.slice(0, 7)}
            today={world.today}
            events={dots}
            title={thisMonth}
            onPrev={() => toast('The calendar app has every month.')}
            onNext={() => toast('The calendar app has every month.')}
          />
          <ul className="tg-list tg-events">
            {events.slice(0, 3).map((e) => (
              <li key={e.id}>
                <span className="tg-events__t">
                  {e.date === world.today ? 'Today' : dayLabel(e.date)}
                </span>
                <span
                  className={`tg-events__k ${e.tone === 'warn' ? 'tg-events__k--warn' : e.tone === 'primary' ? 'tg-events__k--primary' : e.tone === 'good' ? 'tg-events__k--good' : ''}`}
                  aria-hidden="true"
                />
                <span className="tg-truncate">
                  {e.title}
                  {e.date === world.today ? ` · ${e.time}` : ''}
                </span>
              </li>
            ))}
          </ul>
        </Tile>

        <Tile tone="butter" span={2} className="tg-kpi">
          <div className="tg-num tg-num--kpi">
            <CountUp value={productSummary.lowStock} />
          </div>
          <div className="tg-lbl">
            Low stock
            <br />
            <span className="tg-tiny tg-tiny--2">
              under {productSummary.lowStockThreshold} units
            </span>
          </div>
        </Tile>
        <Tile tone="coral" span={2} className="tg-kpi">
          <div className="tg-num tg-num--kpi">
            <CountUp value={productSummary.outOfStock} />
          </div>
          <div className="tg-lbl">
            Out of stock
            <br />
            <span className="tg-tiny tg-tiny--2">{productSummary.backorders} backorders</span>
          </div>
        </Tile>
        <Tile span={2} className="tg-kpi">
          <div className="tg-num tg-num--kpi">
            <CountUp value={productSummary.restocksDue} />
          </div>
          <div className="tg-lbl">
            Restocks due
            <br />
            <span className="tg-tiny">next 14 days</span>
          </div>
        </Tile>
        <Tile span={2} className="tg-kpi">
          <div className="tg-num tg-num--kpi">
            <CountUp value={orderSummary.returnRatePct} suffix="%" />
          </div>
          <div className="tg-lbl">
            Return rate
            <br />
            <span className="tg-tiny">
              {returnDelta < 0 ? '▼' : '▲'} {Math.abs(returnDelta)} pts
            </span>
          </div>
        </Tile>

        <Tile tone="green" span={4} title="Quick actions">
          <div className="tg-qa">
            <Link to="products/add-product" className="tg-qa__btn">
              <Icon icon={IconPlus} size={20} />
              Add product
            </Link>
            <Link to="grow/discounts" className="tg-qa__btn">
              <Icon icon={IconTag} size={20} />
              Create discount
            </Link>
            <Link to="grow/campaign-builder" className="tg-qa__btn">
              <Icon icon={IconSpeakerphone} size={20} />
              New campaign
            </Link>
            <button
              type="button"
              className="tg-qa__btn"
              onClick={() =>
                toast({
                  text: 'Export started. The CSV lands in your inbox in a minute.',
                  tone: 'good',
                })
              }
            >
              <Icon icon={IconDownload} size={20} />
              Export CSV
            </button>
          </div>
        </Tile>

        <Tile
          span={7}
          title="Team activity"
          actions={<AvatarStack people={team.slice(0, 4)} size="sm" max={4} />}
        >
          <ul className="tg-list tg-feed">
            {feed.map((a) => {
              const who = teamById(a.userId);
              const name =
                who?.id === world.user.id ? 'You' : (who?.name.split(' ')[0] ?? 'Someone');
              return (
                <li key={a.id}>
                  <Avatar name={who?.name ?? name} tone={who?.tone} size="sm" />
                  <p>
                    <b>{name}</b> {a.text}
                  </p>
                  <span className="tg-feed__t">{fmtAgo(a.at, world.now)}</span>
                </li>
              );
            })}
          </ul>
        </Tile>

        <Tile
          span={5}
          title="Shipping today"
          actions={
            <Chip tone="good" icon={IconTruck}>
              {fmtNumber(shipping.today.parcels)} parcels
            </Chip>
          }
        >
          <ul className="tg-list tg-rows">
            {shipping.today.carriers.map((c) => (
              <li key={c.name}>
                <div className="tg-rows__row">
                  <span>{c.name}</span>
                  <span>
                    {fmtNumber(c.parcels)} · {c.onTimePct}% on time
                  </span>
                </div>
                <Track
                  value={c.onTimePct}
                  size="fat"
                  tone={c.tone as 'primary' | 'bad' | 'ink'}
                  label={`${c.name}, ${c.onTimePct}% on time`}
                />
              </li>
            ))}
          </ul>
        </Tile>
      </Stagger>
    </>
  );
}
