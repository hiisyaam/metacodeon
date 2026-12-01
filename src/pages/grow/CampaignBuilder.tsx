import { useState } from 'react';

import { FormPage } from '@/components/patterns/FormPage';
import {
  Checkbox,
  Chip,
  Dl,
  Field,
  Fields,
  Input,
  Select,
  Switch,
  Textarea,
  Tile,
  Track,
} from '@/components/ui';
import { discounts, segments, team, templates, world } from '@/data/demo';
import { fmtDate, fmtMoney, fmtNumber, fmtPercent } from '@/lib/format';

const STEPS = ['Basics', 'Audience', 'Offer', 'Schedule', 'Review'];
const TYPES = [
  { value: 'email', label: 'Email campaign' },
  { value: 'sale', label: 'Storewide sale' },
  { value: 'social', label: 'Social push' },
  { value: 'referral', label: 'Referral push' },
  { value: 'shipping', label: 'Shipping offer' },
];
const CHANNELS = [
  { value: 'email', label: 'Email' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'storefront', label: 'Storefront banner' },
];

/** ISO date `days` after the demo's today, so defaults move with the data. */
function isoAfter(days: number): string {
  const d = new Date(`${world.today}T12:00:00`);
  d.setDate(d.getDate() + days);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${String(d.getDate()).padStart(2, '0')}`;
}

export default function CampaignBuilder(): React.JSX.Element {
  const [name, setName] = useState('');
  const [type, setType] = useState(TYPES[0]?.value ?? 'email');
  const [channel, setChannel] = useState(CHANNELS[0]?.value ?? 'email');
  const [segmentId, setSegmentId] = useState(segments[0]?.id ?? '');
  const [templateId, setTemplateId] = useState(templates[0]?.id ?? '');
  const [subject, setSubject] = useState('');
  const [code, setCode] = useState('');
  const [budget, setBudget] = useState('');
  const [start, setStart] = useState(isoAfter(1));
  const [end, setEnd] = useState(isoAfter(8));
  const [owner, setOwner] = useState(world.user.id);
  const [tried, setTried] = useState(false);

  const segment = segments.find((s) => s.id === segmentId);
  const reach = segment?.members ?? 0;
  const budgetN = Number(budget) || 0;
  const nameError = tried && !name.trim() ? 'Give the campaign a name.' : undefined;
  const subjectError = tried && !subject.trim() ? 'A subject line is required.' : undefined;

  return (
    <FormPage
      title="Campaign builder"
      subtitle="Five steps from an idea to a scheduled campaign. Nothing sends until you confirm."
      steps={STEPS}
      cancelTo="grow/campaigns"
      submitLabel="Schedule campaign"
      validateStep={(step) => {
        setTried(true);
        if (step === 0) return !!name.trim();
        if (step === 2) return !!subject.trim();
        return true;
      }}
      onSubmit={() => `${name.trim() || 'Campaign'} is scheduled for ${fmtDate(start)}.`}
      sections={[
        {
          id: 'basics',
          step: 0,
          title: 'Basics',
          description: 'What this campaign is and who owns it.',
          content: (
            <>
              <Field label="Name" htmlFor="cb-name" required error={nameError}>
                <Input
                  id="cb-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name this campaign"
                  invalid={!!nameError}
                />
              </Field>
              <Fields cols={2}>
                <Field label="Type" htmlFor="cb-type">
                  <Select id="cb-type" value={type} onChange={setType} options={TYPES} />
                </Field>
                <Field label="Channel" htmlFor="cb-channel">
                  <Select
                    id="cb-channel"
                    value={channel}
                    onChange={setChannel}
                    options={CHANNELS}
                  />
                </Field>
              </Fields>
              <Field label="Owner" htmlFor="cb-owner" hint="They get the results digest.">
                <Select
                  id="cb-owner"
                  value={owner}
                  onChange={setOwner}
                  options={team.map((m) => ({ value: m.id, label: `${m.name} · ${m.role}` }))}
                />
              </Field>
              <Field label="Goal" htmlFor="cb-goal" hint="One line, for the team.">
                <Textarea id="cb-goal" rows={3} />
              </Field>
            </>
          ),
        },
        {
          id: 'audience',
          step: 1,
          title: 'Audience',
          description: 'Who receives it. Segments refresh at send time.',
          content: (
            <>
              <Field label="Segment" htmlFor="cb-seg">
                <Select
                  id="cb-seg"
                  value={segmentId}
                  onChange={setSegmentId}
                  options={segments.map((s) => ({
                    value: s.id,
                    label: `${s.name} · ${fmtNumber(s.members)}`,
                  }))}
                />
              </Field>
              {segment && (
                <div className="tg-inset tg-stack p-4">
                  <div className="tg-row">
                    <b>{segment.name}</b>
                    <Chip tone={segment.type === 'dynamic' ? 'info' : 'neutral'} size="sm">
                      {segment.type}
                    </Chip>
                    <span className="tg-grow" />
                    <span className="tg-num tg-num--sm">{fmtNumber(reach)}</span>
                  </div>
                  <span className="tg-tiny">{segment.description}</span>
                  <Track
                    value={(reach / Math.max(...segments.map((s) => s.members))) * 100}
                    size="thin"
                    tone="accent"
                    label={`${segment.name}, ${reach} members`}
                  />
                </div>
              )}
              <Checkbox
                defaultChecked
                label="Only people who opted into marketing"
                description="Required in most places, and always a good idea."
              />
              <Checkbox label="Skip anyone who ordered in the last seven days" />
              <Checkbox label="Include the press list" />
            </>
          ),
        },
        {
          id: 'offer',
          step: 2,
          title: 'Offer and message',
          content: (
            <>
              <Field label="Template" htmlFor="cb-tpl">
                <Select
                  id="cb-tpl"
                  value={templateId}
                  onChange={setTemplateId}
                  options={templates.map((t) => ({ value: t.id, label: t.name }))}
                />
              </Field>
              <Field label="Subject line" htmlFor="cb-subject" required error={subjectError}>
                <Input
                  id="cb-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Write the subject line"
                  invalid={!!subjectError}
                />
              </Field>
              <Field
                label="Discount code"
                htmlFor="cb-code"
                hint="Leave empty to send without an offer."
              >
                <Select
                  id="cb-code"
                  value={code}
                  onChange={setCode}
                  placeholder="No discount"
                  options={discounts
                    .filter((d) => d.status !== 'expired')
                    .map((d) => ({ value: d.code, label: d.code }))}
                />
              </Field>
              <div className="tg-inset tg-stack p-4">
                <span className="tg-tiny">Inbox preview</span>
                <b>{subject.trim() || 'Your subject line goes here'}</b>
                <span className="tg-tiny">
                  {world.store.name} · {world.store.email}
                </span>
              </div>
            </>
          ),
        },
        {
          id: 'schedule',
          step: 3,
          title: 'Schedule and budget',
          content: (
            <>
              <Fields cols={2}>
                <Field label="Starts" htmlFor="cb-start">
                  <Input
                    id="cb-start"
                    type="date"
                    value={start}
                    onChange={(e) => setStart(e.target.value)}
                  />
                </Field>
                <Field label="Ends" htmlFor="cb-end" hint="Offers expire at midnight.">
                  <Input
                    id="cb-end"
                    type="date"
                    value={end}
                    onChange={(e) => setEnd(e.target.value)}
                  />
                </Field>
              </Fields>
              <Field label="Budget" htmlFor="cb-budget" hint="Paid placement only.">
                <Input
                  id="cb-budget"
                  prefix="$"
                  inputMode="decimal"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  wrapClassName="w-44"
                />
              </Field>
              <Switch defaultChecked label="Send a reminder on the last day" />
              <Switch label="Stop automatically if the budget runs out" />
            </>
          ),
        },
      ]}
      review={
        <>
          <Dl
            items={[
              { term: 'Name', detail: <b>{name.trim() || 'Untitled campaign'}</b> },
              {
                term: 'Type',
                detail: TYPES.find((t) => t.value === type)?.label ?? type,
              },
              {
                term: 'Channel',
                detail: CHANNELS.find((c) => c.value === channel)?.label ?? channel,
              },
              { term: 'Audience', detail: `${segment?.name ?? '—'} · ${fmtNumber(reach)} people` },
              { term: 'Subject', detail: subject.trim() || 'Not written yet' },
              { term: 'Discount', detail: code || 'None' },
              { term: 'Runs', detail: `${fmtDate(start)} to ${fmtDate(end)}` },
              { term: 'Budget', detail: budgetN > 0 ? fmtMoney(budgetN) : 'No paid placement' },
            ]}
          />
          <p className="tg-tiny">
            Scheduling puts it in the queue. You can still edit or cancel until it sends.
          </p>
        </>
      }
      aside={
        <>
          <Tile tone="mint" title="Reach">
            <div className="tg-num tg-num--md">{fmtNumber(reach)}</div>
            <div className="tg-tiny tg-tiny--2">people in this segment</div>
            <Dl
              items={[
                {
                  term: 'Expected opens',
                  detail: fmtNumber(Math.round(reach * 0.54)),
                },
                {
                  term: 'Expected clicks',
                  detail: fmtNumber(Math.round(reach * 0.16)),
                },
              ]}
            />
            <span className="tg-tiny tg-tiny--2">
              Based on the shop average of {fmtPercent(54, 0)} opened.
            </span>
          </Tile>
          <Tile title="Before you send">
            <ul className="tg-list tg-list--lined">
              <li>
                <span className="tg-list__name">Send yourself a test first.</span>
              </li>
              <li>
                <span className="tg-list__name">Check the offer works on a real cart.</span>
              </li>
              <li>
                <span className="tg-list__name">Avoid the hour before a restock goes live.</span>
              </li>
            </ul>
          </Tile>
        </>
      }
    />
  );
}
