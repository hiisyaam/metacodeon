import { IconCopy, IconPlus, IconTrash, IconX } from '@tabler/icons-react';
import { useMemo, useState } from 'react';

import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { ListPage } from '@/components/patterns/ListPage';
import {
  Button,
  Chip,
  type Column,
  Delta,
  Field,
  Input,
  Select,
  Tile,
  Track,
} from '@/components/ui';
import {
  type Customer,
  customers,
  type CustomerSegment,
  segments,
  segmentSummary,
  type SegmentRule,
  world,
} from '@/data/demo';
import { ruleText, segmentField, SEGMENT_FIELDS, SEGMENT_OPS } from '@/data/demo/segment-vocab';
import { fmtDate, fmtNumber, fmtPercent } from '@/lib/format';
import { toast } from '@/lib/toast';

const DAY = 86400000;

function daysSince(date: string): number {
  const then = new Date(`${date}T12:00:00`).getTime();
  const now = new Date(`${world.today}T12:00:00`).getTime();
  return Math.round((now - then) / DAY);
}

/* What a rule's field reads on one customer. Numbers compare, words match. */
function fieldValue(c: Customer, field: string): number | string {
  if (field === 'spend') return c.spent;
  if (field === 'orders') return c.orders;
  if (field === 'lastOrder') return daysSince(c.lastOrder);
  if (field === 'joined') return daysSince(c.joined);
  if (field === 'country') return c.country;
  if (field === 'marketing') return c.marketing ? 'granted' : 'declined';
  return c.segment;
}

function matches(c: Customer, rule: SegmentRule): boolean {
  const actual = fieldValue(c, rule.field);
  if (typeof actual === 'number') {
    const n = Number(rule.value);
    if (Number.isNaN(n)) return true;
    if (rule.op === 'gt') return actual > n;
    if (rule.op === 'lt' || rule.op === 'within') return actual < n;
    if (rule.op === 'gte') return actual >= n;
    if (rule.op === 'ne') return actual !== n;
    return actual === n;
  }
  const want = rule.value.trim().toLowerCase();
  if (!want) return true;
  return rule.op === 'ne' ? actual.toLowerCase() !== want : actual.toLowerCase() === want;
}

const COLUMNS: Column<CustomerSegment>[] = [
  {
    key: 'name',
    header: 'Segment',
    kind: 'strong',
    sort: 'name',
    cell: (s) => (
      <span className="min-w-0">
        <span className="block">{s.name}</span>
        <span className="tg-tiny tg-truncate block">{s.description}</span>
      </span>
    ),
  },
  {
    key: 'type',
    header: 'Type',
    sort: 'type',
    cell: (s) => (
      <Chip tone={s.type === 'dynamic' ? 'info' : 'neutral'} size="sm">
        {s.type}
      </Chip>
    ),
  },
  {
    key: 'members',
    header: 'Members',
    kind: 'num',
    sort: 'members',
    cell: (s) => <b>{fmtNumber(s.members)}</b>,
  },
  {
    key: 'deltaPct',
    header: 'Change',
    sort: 'deltaPct',
    cell: (s) =>
      s.type === 'dynamic' ? (
        <Delta value={s.deltaPct} decimals={1} />
      ) : (
        <span className="tg-tiny">Hand-picked</span>
      ),
  },
  {
    key: 'revenueShare',
    header: 'Revenue',
    kind: 'num',
    sort: 'revenueShare',
    cell: (s) => (
      <span className="flex items-center justify-end gap-2">
        <Track
          value={s.revenueShare}
          size="thin"
          tone="accent"
          label={`${s.name}, ${s.revenueShare}% of revenue`}
          className="w-16"
        />
        {fmtPercent(s.revenueShare, 0)}
      </span>
    ),
  },
  {
    key: 'updated',
    header: 'Refreshed',
    sort: 'updated',
    cell: (s) => fmtDate(s.updated, 'short'),
  },
];

export default function Segments(): React.JSX.Element {
  const [name, setName] = useState(segments[0]?.name ?? '');
  const [rules, setRules] = useState<SegmentRule[]>(segments[0]?.rules ?? []);

  const matched = useMemo(
    () => customers.filter((c) => rules.every((r) => matches(c, r))),
    [rules],
  );

  const setRule = (i: number, patch: Partial<SegmentRule>): void =>
    setRules((rs) => rs.map((r, j) => (j === i ? { ...r, ...patch } : r)));

  return (
    <ListPage<CustomerSegment>
      title="Segments"
      subtitle="Dynamic segments refresh themselves; static ones are picked by hand."
      actions={
        <Button
          variant="accent"
          icon={IconPlus}
          onClick={() => {
            setName('');
            setRules([{ field: 'spend', op: 'gt', value: '' }]);
            toast('Start with one rule and add more.');
          }}
        >
          New segment
        </Button>
      }
      lead={
        <Stagger className="tg-bento">
          <Kpi
            label="Segments"
            value={segmentSummary.total}
            tone="butter"
            foot={`${segmentSummary.dynamic} dynamic, ${segmentSummary.static} static`}
          />
          <Kpi label="Reach" value={segmentSummary.reach} foot="In at least one segment" span={3} />
          <Kpi
            label="Largest"
            value={Math.max(...segments.map((s) => s.members))}
            foot={[...segments].sort((a, b) => b.members - a.members)[0]?.name ?? 'No segments yet'}
          />
          <Kpi
            label="Fastest growing"
            value={Math.max(...segments.map((s) => s.deltaPct))}
            suffix="%"
            foot={
              [...segments].sort((a, b) => b.deltaPct - a.deltaPct)[0]?.name ?? 'No segments yet'
            }
          />

          <Tile span={12} title="Rule builder">
            <p className="tg-tiny">
              Pick a row in the table to load its rules, then change them here. The preview counts
              the demo customers that match.
            </p>
            <Field label="Segment name" htmlFor="seg-name">
              <Input
                id="seg-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name this audience"
                wrapClassName="max-w-sm"
              />
            </Field>
            <ul className="tg-stack">
              {rules.map((r, i) => {
                const kind = segmentField(r.field)?.kind;
                return (
                  <li key={i} className="tg-rule">
                    <span className="tg-tiny tg-rule__join">{i === 0 ? 'Where' : 'And'}</span>
                    <Select
                      aria-label="Field"
                      value={r.field}
                      onChange={(v) => setRule(i, { field: v })}
                      options={SEGMENT_FIELDS.map((f) => ({ value: f.id, label: f.label }))}
                      wrapClassName="tg-rule__field"
                    />
                    <Select
                      aria-label="Condition"
                      value={r.op}
                      onChange={(v) => setRule(i, { op: v })}
                      options={SEGMENT_OPS.map((o) => ({ value: o.id, label: o.label }))}
                      wrapClassName="tg-rule__op"
                    />
                    <Input
                      aria-label="Value"
                      value={r.value}
                      onChange={(e) => setRule(i, { value: e.target.value })}
                      prefix={kind === 'money' ? '$' : undefined}
                      suffix={kind === 'days' ? 'days' : undefined}
                      inputMode={kind === 'text' ? 'text' : 'numeric'}
                      wrapClassName="tg-rule__value"
                    />
                    <Button
                      variant="quiet"
                      iconOnly
                      icon={IconX}
                      onClick={() => setRules((rs) => rs.filter((_, j) => j !== i))}
                    >
                      Remove this rule
                    </Button>
                  </li>
                );
              })}
              {rules.length === 0 && (
                <li className="tg-tiny">No rules yet, so every customer matches.</li>
              )}
            </ul>
            <div className="tg-row">
              <Button
                size="sm"
                variant="soft"
                icon={IconPlus}
                onClick={() => setRules((rs) => [...rs, { field: 'orders', op: 'gte', value: '' }])}
              >
                Add rule
              </Button>
              <span className="tg-grow" />
              <Button
                size="sm"
                variant="accent"
                disabled={!name.trim()}
                onClick={() => toast({ text: `${name.trim()} saved.`, tone: 'good' })}
              >
                Save segment
              </Button>
            </div>
            <div className="tg-inset tg-stack p-4">
              <b>
                {rules.length
                  ? rules.map((r) => ruleText(r)).join(' and ')
                  : 'Everyone in the customer list'}
              </b>
              <span className="tg-tiny">
                {fmtNumber(matched.length)} of {fmtNumber(customers.length)} demo customers match. A
                live store would count all {fmtNumber(segmentSummary.reach)} addressable customers.
              </span>
              <span className="flex flex-wrap gap-2">
                {matched.slice(0, 10).map((c) => (
                  <Chip key={c.id} tone="neutral" size="sm">
                    {c.name}
                  </Chip>
                ))}
                {matched.length === 0 && <span className="tg-tiny">Nobody matches yet.</span>}
              </span>
            </div>
          </Tile>
        </Stagger>
      }
      columns={COLUMNS}
      rows={segments}
      rowKey={(s) => s.id}
      searchKeys={['name', 'description']}
      searchPlaceholder="Search segments"
      tabs={[
        { id: 'all', label: 'All' },
        { id: 'dynamic', label: 'Dynamic', filter: (s) => s.type === 'dynamic' },
        { id: 'static', label: 'Static', filter: (s) => s.type === 'static' },
      ]}
      bulkActions={[
        { label: 'Duplicate', icon: IconCopy },
        { label: 'Delete', icon: IconTrash, danger: true },
      ]}
      onRowClick={(s) => {
        setName(s.name);
        setRules(s.rules);
        toast(
          s.rules.length
            ? `${s.name} loaded into the builder.`
            : `${s.name} is picked by hand, so it has no rules.`,
        );
      }}
      pageSize={9}
      caption="Customer segments"
    />
  );
}
