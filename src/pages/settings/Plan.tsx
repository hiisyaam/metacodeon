import { IconCheck, IconCreditCard, IconDownload } from '@tabler/icons-react';

import { Ring } from '@/components/charts';
import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { PageHead } from '@/components/shell/PageHead';
import { Button, Chip, type Column, Dl, Icon, Status, Table, Tile, Track } from '@/components/ui';
import { type BillingLine, billing, mediaSummary, plans, world } from '@/data/demo';
import { fmtBytes, fmtDate, fmtMoney, fmtNumber, fmtPercent } from '@/lib/format';
import { toast } from '@/lib/toast';

const plan = world.plan;
const storagePct = (plan.storageUsedGb / plan.storageTotalGb) * 100;
const seatsPct = (plan.seatsUsed / plan.seats) * 100;
const current = plans.find((p) => p.name === plan.name);
const paidThisYear = billing.reduce((a, b) => a + b.amount, 0);

const BILLING_COLUMNS: Column<BillingLine>[] = [
  { key: 'period', header: 'Month', kind: 'strong', sort: 'period' },
  { key: 'date', header: 'Charged', sort: 'date', cell: (b) => fmtDate(b.date) },
  {
    key: 'amount',
    header: 'Amount',
    kind: 'num',
    sort: 'amount',
    cell: (b) => <b>{fmtMoney(b.amount)}</b>,
  },
  { key: 'status', header: 'Status', cell: (b) => <Status value={b.status} size="sm" /> },
  {
    key: 'receipt',
    header: '',
    srHeader: 'Receipt',
    kind: 'num',
    cell: (b) => (
      <Button
        size="sm"
        variant="quiet"
        icon={IconDownload}
        onClick={() => toast(`Receipt for ${b.period} downloaded.`)}
      >
        Receipt
      </Button>
    ),
  },
];

export default function Plan(): React.JSX.Element {
  return (
    <>
      <PageHead
        title="Plan and storage"
        subtitle={`The shop is on the ${plan.name} at ${fmtMoney(plan.price)} a ${plan.interval}, renewing ${fmtDate(plan.renews)}.`}
        actions={
          <>
            <Button
              icon={IconCreditCard}
              onClick={() => toast('The card on file opens in a secure window.')}
            >
              Payment method
            </Button>
            <Button
              variant="accent"
              onClick={() => toast('Pick a plan below to see what changes.')}
            >
              Change plan
            </Button>
          </>
        }
      />
      <Stagger className="tg-bento">
        <Kpi
          label="Monthly"
          value={plan.price}
          format={fmtMoney}
          tone="butter"
          foot={`Renews ${fmtDate(plan.renews, 'short')}`}
        />
        <Kpi
          label="Seats"
          value={plan.seatsUsed}
          suffix={` of ${plan.seats}`}
          foot={plan.seatsUsed >= plan.seats ? 'Every seat is taken' : 'Room for more'}
        />
        <Kpi
          label="Storage"
          value={plan.storageUsedGb}
          format={fmtBytes}
          foot={`of ${fmtBytes(plan.storageTotalGb)}`}
        />
        <Kpi
          label="Paid this year"
          value={paidThisYear}
          format={fmtMoney}
          foot={`${billing.length} charges on file`}
        />

        <Tile span={4} title="Storage">
          <div className="flex items-center gap-5">
            <Ring
              value={storagePct}
              center={fmtPercent(storagePct, 0)}
              tone="accent"
              label="Share of storage used"
            />
            <div>
              <b>{fmtBytes(plan.storageUsedGb)}</b>
              <p className="tg-tiny">of {fmtBytes(plan.storageTotalGb)} used</p>
            </div>
          </div>
          <Dl
            items={[
              { term: 'Files', detail: fmtNumber(mediaSummary.files) },
              { term: 'Unused files', detail: fmtNumber(mediaSummary.unusedFiles) },
              { term: 'Video', detail: fmtNumber(mediaSummary.videos) },
            ]}
          />
          <Button size="sm" variant="soft" to="content/media">
            Open the media library
          </Button>
        </Tile>
        <Tile span={4} title="Seats">
          <div className="tg-num tg-num--md">
            {plan.seatsUsed}
            <span className="tg-tiny"> of {plan.seats}</span>
          </div>
          <Track value={seatsPct} tone={seatsPct >= 100 ? 'bad' : 'primary'} label="Seats used" />
          <p className="tg-tiny">
            {plan.seatsUsed >= plan.seats
              ? 'Adding somebody needs a bigger plan, or a seat freed up.'
              : 'Invitations are free; a seat is only used once somebody signs in.'}
          </p>
          <Button size="sm" variant="soft" to="workspace/team">
            Manage the team
          </Button>
        </Tile>
        <Tile span={4} tone="mint" title="What you get">
          <ul className="tg-list tg-list--lined">
            {current?.features.map((f) => (
              <li key={f}>
                <Icon icon={IconCheck} size={16} />
                <span className="tg-list__name">{f}</span>
              </li>
            ))}
          </ul>
          <span className="tg-tiny tg-tiny--2">
            Card fees on this plan are {fmtPercent(current?.feePct ?? 0)} a charge.
          </span>
        </Tile>

        {plans.map((p) => {
          const isCurrent = p.name === plan.name;
          return (
            <Tile
              key={p.id}
              span={4}
              tone={isCurrent ? 'butter' : 'bone'}
              title={p.name}
              actions={
                isCurrent && (
                  <Chip tone="ink" size="sm">
                    Current
                  </Chip>
                )
              }
            >
              <div className="tg-num tg-num--md">
                {fmtMoney(p.price)}
                <span className="tg-tiny"> a {p.interval}</span>
              </div>
              <Dl
                items={[
                  { term: 'Seats', detail: fmtNumber(p.seats) },
                  { term: 'Storage', detail: fmtBytes(p.storageGb) },
                  { term: 'Card fee', detail: fmtPercent(p.feePct) },
                ]}
              />
              <ul className="tg-list tg-list--lined">
                {p.features.map((f) => (
                  <li key={f}>
                    <span className="tg-list__name">{f}</span>
                  </li>
                ))}
              </ul>
              <Button
                variant={isCurrent ? 'quiet' : 'ink'}
                block
                disabled={isCurrent}
                onClick={() =>
                  toast({
                    text:
                      p.price > plan.price
                        ? `${p.name} starts today; the difference is charged now.`
                        : `${p.name} starts when the current month ends.`,
                    tone: 'good',
                  })
                }
              >
                {isCurrent ? 'This is your plan' : p.price > plan.price ? 'Move up' : 'Move down'}
              </Button>
            </Tile>
          );
        })}

        <Tile span={12} title="Charges">
          <Table<BillingLine>
            columns={BILLING_COLUMNS}
            rows={billing}
            rowKey={(b) => b.id}
            caption="Plan charges"
          />
          <p className="tg-tiny">
            Charges are taken on the first of the month. Card fees on orders are separate and appear
            in payments.
          </p>
        </Tile>
      </Stagger>
    </>
  );
}
