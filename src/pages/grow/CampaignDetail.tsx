import { IconCopy, IconPencil, IconPlayerPause } from '@tabler/icons-react';

import { Bars } from '@/components/charts';
import { DetailPage } from '@/components/patterns/DetailPage';
import { Avatar, Button, Chip, Dl, Status, Thumb, Tile, Track } from '@/components/ui';
import {
  campaignExtra,
  campaigns,
  productById,
  segments,
  teamById,
  type Campaign,
} from '@/data/demo';
import { categoryIcon, categoryTone } from '@/data/demo/catalog';
import { fmtDate, fmtDateTime, fmtMoney, fmtNumber, fmtPercent } from '@/lib/format';
import { toast } from '@/lib/toast';

/* The detail page opens on the campaign at the top of the list. */
const campaign: Campaign | undefined = campaigns[0];
const extra = campaign ? campaignExtra(campaign.id) : undefined;
const owner = campaign ? teamById(campaign.owner) : undefined;
const TYPES: Record<Campaign['type'], string> = {
  sale: 'Sale',
  shipping: 'Shipping',
  referral: 'Referral',
  email: 'Email',
  social: 'Social',
};

export default function CampaignDetail(): React.JSX.Element {
  if (!campaign || !extra) return <DetailPage title="Campaign">No campaign.</DetailPage>;
  const audience = extra.audience;
  const segment = segments.find((s) => s.id === audience.segmentId);
  const best = extra.creatives.reduce((a, b) => (b.openRate > a.openRate ? b : a));
  const peak = Math.max(...extra.days.map((d) => d.revenue));
  const left = campaign.budget - campaign.spent;

  return (
    <DetailPage
      title={campaign.name}
      docTitle={campaign.name}
      subtitle={extra.goal}
      actions={
        <>
          <Button
            variant="ghost"
            icon={IconPlayerPause}
            onClick={() => toast({ text: `${campaign.name} paused.`, tone: 'bad' })}
          >
            Pause
          </Button>
          <Button icon={IconCopy} onClick={() => toast('Duplicated as a draft.')}>
            Duplicate
          </Button>
          <Button
            variant="accent"
            icon={IconPencil}
            onClick={() => toast({ text: 'Campaign saved.', tone: 'good' })}
          >
            Edit
          </Button>
        </>
      }
      meta={
        <>
          <Status value={campaign.status} />
          <Chip tone="neutral">{TYPES[campaign.type]}</Chip>
          <span className="tg-tiny">
            {fmtDate(campaign.start)} to {campaign.end ? fmtDate(campaign.end) : 'no end date'} ·{' '}
            {campaign.channel}
          </span>
          {owner && (
            <span className="tg-tiny flex items-center gap-2">
              <Avatar name={owner.name} tone={owner.tone} size="xs" />
              {owner.name}
            </span>
          )}
        </>
      }
      tabs={[
        {
          id: 'results',
          label: 'Results',
          content: (
            <>
              <Tile title="Revenue by day">
                <Bars
                  data={extra.days.map((d, i) => ({
                    label: fmtDate(d.date, 'short'),
                    value: d.revenue,
                    current: i === extra.days.length - 1,
                  }))}
                  max={peak * 1.15}
                  height={180}
                  format={fmtMoney}
                  label="Revenue for each day of the campaign"
                />
                <Dl
                  items={[
                    { term: 'Revenue', detail: <b>{fmtMoney(campaign.revenue)}</b> },
                    { term: 'Orders', detail: fmtNumber(campaign.orders) },
                    { term: 'Clicks', detail: fmtNumber(campaign.clicks) },
                    {
                      term: 'Click to order',
                      detail: fmtPercent((campaign.orders / campaign.clicks) * 100),
                    },
                  ]}
                />
              </Tile>
              <Tile title="Where the orders came from">
                <ul className="tg-list tg-rows">
                  {extra.channels.map((c) => (
                    <li key={c.label}>
                      <div className="tg-rows__row">
                        <span>{c.label}</span>
                        <span>
                          {fmtMoney(c.revenue)} · {fmtNumber(c.orders)} orders
                        </span>
                      </div>
                      <Track
                        value={(c.revenue / campaign.revenue) * 100}
                        size="thin"
                        tone={c.tone === 'coral' ? 'bad' : c.tone === 'mint' ? 'good' : 'ink'}
                        label={`${c.label}, ${c.revenue} in revenue`}
                      />
                    </li>
                  ))}
                </ul>
              </Tile>
            </>
          ),
        },
        {
          id: 'audience',
          label: 'Audience',
          content: (
            <>
              <Tile
                title="Who it went to"
                more={{ label: 'All segments', to: 'customers/segments' }}
              >
                <div className="flex items-center gap-3">
                  <div className="tg-num tg-num--md">{fmtNumber(audience.size)}</div>
                  <div>
                    <b>{audience.name}</b>
                    <div className="tg-tiny">{segment?.description}</div>
                  </div>
                </div>
                <ul className="tg-list tg-rows">
                  {[
                    { label: 'Delivered', value: audience.size },
                    { label: 'Opened', value: audience.opened },
                    { label: 'Clicked', value: audience.clicked },
                    { label: 'Ordered', value: campaign.orders },
                  ].map((step) => (
                    <li key={step.label}>
                      <div className="tg-rows__row">
                        <span>{step.label}</span>
                        <span>
                          {fmtNumber(step.value)} ·{' '}
                          {fmtPercent((step.value / audience.size) * 100, 0)}
                        </span>
                      </div>
                      <Track
                        value={(step.value / audience.size) * 100}
                        size="thin"
                        tone="accent"
                        label={`${step.label}, ${step.value} people`}
                      />
                    </li>
                  ))}
                </ul>
              </Tile>
              <Tile title="What they bought">
                <ul className="tg-list tg-list--lined">
                  {extra.topProducts.map((id) => {
                    const p = productById(id);
                    if (!p) return null;
                    return (
                      <li key={id}>
                        <Thumb icon={categoryIcon(p.category)} tone={categoryTone(p.category)} />
                        <span className="tg-grow min-w-0">
                          <span className="tg-list__name tg-truncate block">{p.name}</span>
                          <span className="tg-tiny">{p.category}</span>
                        </span>
                        <span className="tg-num tg-num--sm">{fmtMoney(p.price)}</span>
                      </li>
                    );
                  })}
                </ul>
              </Tile>
            </>
          ),
        },
        {
          id: 'creatives',
          label: 'Creatives',
          count: extra.creatives.length,
          content: (
            <Tile title="Subject lines">
              <ul className="tg-stack">
                {extra.creatives.map((c) => (
                  <li key={c.id} className="tg-inset tg-stack p-4">
                    <div className="tg-row">
                      <b>{c.label}</b>
                      {c.id === best.id && (
                        <Chip tone="good" size="sm">
                          Winner
                        </Chip>
                      )}
                      <span className="tg-grow" />
                      <span className="tg-tiny">
                        {fmtPercent(c.openRate, 0)} opened · {fmtPercent(c.clickRate, 0)} clicked
                      </span>
                    </div>
                    <span>{c.subject}</span>
                    <Track
                      value={c.openRate}
                      size="thin"
                      tone={c.id === best.id ? 'good' : 'ink'}
                      label={`${c.label}, ${c.openRate}% opened`}
                    />
                  </li>
                ))}
              </ul>
              <p className="tg-tiny">
                The test ran on the first two thousand sends and the winner took the rest.
              </p>
            </Tile>
          ),
        },
        {
          id: 'timeline',
          label: 'Timeline',
          content: (
            <Tile title="What happened">
              <ul className="tg-list tg-events">
                {extra.timeline.map((e) => (
                  <li key={e.at}>
                    <span className="tg-events__t">{fmtDate(e.at, 'short')}</span>
                    <span
                      className={`tg-events__k ${e.tone === 'warn' ? 'tg-events__k--warn' : e.tone === 'primary' ? 'tg-events__k--primary' : e.tone === 'good' ? 'tg-events__k--good' : ''}`}
                      aria-hidden="true"
                    />
                    <span>
                      <b>{e.title}</b>
                      <span className="tg-tiny block">{e.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Tile>
          ),
        },
      ]}
      aside={
        <>
          <Tile tone="butter" title="Budget">
            <div className="tg-num tg-num--md">{fmtMoney(campaign.spent)}</div>
            <div className="tg-tiny tg-tiny--2">of {fmtMoney(campaign.budget)} spent</div>
            <Track
              value={(campaign.spent / campaign.budget) * 100}
              tone="ink"
              label="Budget used"
            />
            <div className="tg-tiny tg-tiny--2">{fmtMoney(left)} still available</div>
          </Tile>
          <Tile title="Performance">
            <Dl
              items={[
                { term: 'Revenue', detail: <b>{fmtMoney(campaign.revenue)}</b> },
                { term: 'Return', detail: `${(campaign.revenue / campaign.spent).toFixed(1)}×` },
                { term: 'Orders', detail: fmtNumber(campaign.orders) },
                {
                  term: 'Cost an order',
                  detail: fmtMoney(campaign.spent / campaign.orders),
                },
                { term: 'Clicks', detail: fmtNumber(campaign.clicks) },
              ]}
            />
          </Tile>
          <Tile title="Tracking">
            <Dl
              items={[
                { term: 'Source', detail: campaign.channel },
                { term: 'Campaign', detail: <span className="tg-mono">{extra.utm}</span> },
                { term: 'Last updated', detail: fmtDateTime(extra.timeline[0]?.at ?? '') },
              ]}
            />
            <Button
              size="sm"
              variant="soft"
              icon={IconCopy}
              onClick={() => toast({ text: 'Tracking link copied.', tone: 'good' })}
            >
              Copy link
            </Button>
          </Tile>
        </>
      }
    />
  );
}
