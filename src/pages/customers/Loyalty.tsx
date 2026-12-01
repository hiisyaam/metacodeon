import { IconGift, IconSettings } from '@tabler/icons-react';

import { Chart, Ring } from '@/components/charts';
import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { PageHead } from '@/components/shell/PageHead';
import {
  Avatar,
  Button,
  Chip,
  type Column,
  Dl,
  Status,
  Table,
  Tile,
  type TileTone,
  Track,
} from '@/components/ui';
import {
  customerSummary,
  loyalty,
  loyaltyEarnRules,
  loyaltyTiers,
  type LoyaltyRedemption,
  redemptions,
} from '@/data/demo';
import { cx } from '@/lib/cx';
import { fmtCompact, fmtDateTime, fmtMoney, fmtNumber, fmtPercent } from '@/lib/format';
import { toast } from '@/lib/toast';

const enrolledPct = Math.round((loyalty.members / customerSummary.total) * 100);
const tierTone = (r: string): 'good' | 'warn' | 'bad' | 'neutral' =>
  r === 'mint' ? 'good' : r === 'butter' ? 'warn' : r === 'coral' ? 'bad' : 'neutral';

const REDEMPTION_COLUMNS: Column<LoyaltyRedemption>[] = [
  {
    key: 'customer',
    header: 'Member',
    kind: 'strong',
    sort: 'customer',
    cell: (r) => (
      <span className="tg-table__who">
        <Avatar name={r.customer} size="sm" />
        {r.customer}
      </span>
    ),
  },
  { key: 'reward', header: 'Reward', sort: 'reward' },
  {
    key: 'points',
    header: 'Points',
    kind: 'num',
    sort: 'points',
    cell: (r) => <b>{fmtNumber(r.points)}</b>,
  },
  { key: 'at', header: 'Taken', sort: 'at', cell: (r) => fmtDateTime(r.at) },
  {
    key: 'status',
    header: 'Status',
    sort: 'status',
    cell: (r) => <Status value={r.status} size="sm" />,
  },
];

export default function Loyalty(): React.JSX.Element {
  return (
    <>
      <PageHead
        title="Loyalty"
        subtitle={`${loyalty.name} · ${fmtNumber(loyalty.members)} members across ${loyaltyTiers.length} tiers.`}
        actions={
          <>
            <Button
              variant="ghost"
              icon={IconSettings}
              onClick={() => toast('Program settings open here.')}
            >
              Settings
            </Button>
            <Button
              variant="accent"
              icon={IconGift}
              onClick={() => toast('A reward editor opens here.')}
            >
              New reward
            </Button>
          </>
        }
      />
      <Stagger className="tg-bento">
        <Kpi
          label="Members"
          value={loyalty.members}
          delta={loyalty.memberDeltaPct}
          deltaDecimals={1}
          tone="butter"
          foot="Enrolled in the program"
        />
        <Kpi
          label="Points outstanding"
          value={loyalty.pointsOutstanding}
          format={fmtCompact}
          foot={`A liability of ${fmtMoney(loyalty.liabilityUsd)}`}
        />
        <Kpi
          label="Redeemed this month"
          value={loyalty.redeemedThisMonth}
          format={fmtCompact}
          foot="Points spent on rewards"
        />
        <Kpi
          label="Repeat rate"
          value={loyalty.repeatRatePct}
          suffix="%"
          foot="Members who order again"
        />

        {loyaltyTiers.map((t) => {
          const onColor = t.tone !== 'bone';
          return (
            <Tile key={t.id} span={3} tone={t.tone as TileTone} title={t.name}>
              <div className="tg-num tg-num--md">{fmtNumber(t.members)}</div>
              <div className={cx('tg-tiny', onColor && 'tg-tiny--2')}>
                {t.min === 0
                  ? 'members, from the first order'
                  : `members, from ${fmtNumber(t.min)} points`}
              </div>
              <Track
                value={(t.members / loyalty.members) * 100}
                size="thin"
                tone="ink"
                label={`${t.name}, ${t.members} members`}
              />
              <ul className="tg-list tg-list--lined">
                {t.perks.map((p) => (
                  <li key={p}>
                    <span className="tg-list__name">{p}</span>
                  </li>
                ))}
              </ul>
            </Tile>
          );
        })}

        <Tile span={4} title="Members by tier">
          <Chart
            type="donut"
            series={loyaltyTiers.map((t) => t.members)}
            labels={loyaltyTiers.map((t) => t.name)}
            height={250}
            legend
            centerLabel="Members"
            centerValue={fmtNumber(loyalty.members)}
            label="Members by loyalty tier"
          />
        </Tile>
        <Tile span={4} title="How points are earned">
          <ul className="tg-list tg-list--lined">
            {loyaltyEarnRules.map((r) => (
              <li key={r.id}>
                <span className="tg-grow min-w-0">
                  <span className="tg-list__name block">{r.label}</span>
                  <span className="tg-tiny">{r.detail}</span>
                </span>
                <Chip tone={tierTone(r.tone)} size="sm">
                  +{fmtNumber(r.points)}
                </Chip>
              </li>
            ))}
          </ul>
          <p className="tg-tiny">
            Points post when an order is paid and expire after two years of no activity.
          </p>
        </Tile>
        <Tile span={4} title="Program">
          <div className="flex items-center gap-5">
            <Ring
              value={enrolledPct}
              center={fmtPercent(enrolledPct, 0)}
              tone="accent"
              label="Share of customers enrolled"
            />
            <div>
              <b>Enrolled</b>
              <p className="tg-tiny">of {fmtNumber(customerSummary.total)} customers</p>
            </div>
          </div>
          <Dl
            items={[
              { term: 'Earn rate', detail: `${loyalty.pointsPerDollar} points per $1 spent` },
              {
                term: 'Reward',
                detail: `${fmtNumber(loyalty.redeemPoints)} points for ${fmtMoney(loyalty.redeemValue)}`,
              },
              { term: 'Tiers', detail: fmtNumber(loyaltyTiers.length) },
              { term: 'Liability', detail: <b>{fmtMoney(loyalty.liabilityUsd)}</b> },
            ]}
          />
        </Tile>

        <Tile span={12} title="Rewards taken" more={{ label: 'All members', to: 'customers/list' }}>
          <Table<LoyaltyRedemption>
            columns={REDEMPTION_COLUMNS}
            rows={redemptions}
            rowKey={(r) => r.id}
            caption="Recent loyalty redemptions"
          />
        </Tile>
      </Stagger>
    </>
  );
}
