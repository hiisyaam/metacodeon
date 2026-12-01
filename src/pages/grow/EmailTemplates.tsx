import { IconCopy, IconMail, IconPlus, IconSend, IconTrash } from '@tabler/icons-react';

import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { ListPage } from '@/components/patterns/ListPage';
import { Avatar, Button, Chip, type Column, Status, Track } from '@/components/ui';
import { type EmailTemplate, teamById, templates, templateSummary } from '@/data/demo';
import { fmtDate, fmtNumber, fmtPercent } from '@/lib/format';
import { toast } from '@/lib/toast';

const KINDS: Record<EmailTemplate['kind'], string> = {
  lifecycle: 'Lifecycle',
  transactional: 'Receipt',
  promo: 'Promotion',
  winback: 'Win-back',
};
const KIND_TONE: Record<EmailTemplate['kind'], 'info' | 'neutral' | 'warn'> = {
  lifecycle: 'info',
  transactional: 'neutral',
  promo: 'warn',
  winback: 'neutral',
};

const COLUMNS: Column<EmailTemplate>[] = [
  {
    key: 'name',
    header: 'Template',
    kind: 'strong',
    sort: 'name',
    cell: (t) => (
      <span className="min-w-0">
        <span className="tg-truncate block">{t.name}</span>
        <span className="tg-tiny tg-truncate block">{t.subject}</span>
      </span>
    ),
  },
  {
    key: 'kind',
    header: 'Kind',
    sort: 'kind',
    cell: (t) => (
      <Chip tone={KIND_TONE[t.kind]} size="sm">
        {KINDS[t.kind]}
      </Chip>
    ),
  },
  { key: 'sent', header: 'Sent', kind: 'num', sort: 'sent', cell: (t) => fmtNumber(t.sent) },
  {
    key: 'openRate',
    header: 'Opened',
    kind: 'num',
    sort: 'openRate',
    cell: (t) => (
      <span className="inline-flex w-24 flex-col items-end gap-1">
        <b>{fmtPercent(t.openRate, 0)}</b>
        <Track
          value={t.openRate}
          size="thin"
          tone="good"
          label={`${t.name}, ${t.openRate}% opened`}
          className="w-full"
        />
      </span>
    ),
  },
  {
    key: 'clickRate',
    header: 'Clicked',
    kind: 'num',
    sort: 'clickRate',
    cell: (t) => fmtPercent(t.clickRate, 0),
  },
  {
    key: 'owner',
    header: 'Owner',
    sort: 'owner',
    cell: (t) => {
      const who = teamById(t.owner);
      return (
        <span className="tg-table__who">
          <Avatar name={who?.name ?? ''} tone={who?.tone} size="sm" />
          {who?.name.split(' ')[0]}
        </span>
      );
    },
  },
  { key: 'updated', header: 'Edited', sort: 'updated', cell: (t) => fmtDate(t.updated, 'short') },
  {
    key: 'status',
    header: 'Status',
    sort: 'status',
    cell: (t) => <Status value={t.status} size="sm" />,
  },
];

export default function EmailTemplates(): React.JSX.Element {
  return (
    <ListPage<EmailTemplate>
      title="Email templates"
      subtitle="Every email the shop sends, from receipts to the newsletter."
      actions={
        <>
          <Button icon={IconSend} onClick={() => toast('A test email goes to your address.')}>
            Send a test
          </Button>
          <Button
            variant="accent"
            icon={IconPlus}
            onClick={() => toast('The template editor opens here.')}
          >
            New template
          </Button>
        </>
      }
      lead={
        <Stagger className="tg-bento">
          <Kpi
            label="Templates"
            value={templateSummary.total}
            tone="butter"
            foot={`${templateSummary.active} in use`}
          />
          <Kpi label="Sent this month" value={templateSummary.sentMonth} foot="Receipts included" />
          <Kpi label="Opened" value={templateSummary.openRate} suffix="%" foot="Shop average" />
          <Kpi
            label="Clicked"
            value={templateSummary.clickRate}
            suffix="%"
            foot="Of everyone who opened"
          />
        </Stagger>
      }
      columns={COLUMNS}
      rows={templates}
      rowKey={(t) => t.id}
      searchKeys={['name', 'subject']}
      searchPlaceholder="Search templates"
      filters={[
        {
          id: 'kind',
          label: 'Kind',
          icon: IconMail,
          options: (Object.keys(KINDS) as EmailTemplate['kind'][]).map((k) => ({
            value: k,
            label: KINDS[k],
          })),
          get: (t) => t.kind,
        },
      ]}
      tabs={[
        { id: 'all', label: 'All' },
        { id: 'active', label: 'In use', filter: (t) => t.status === 'active' },
        { id: 'draft', label: 'Drafts', filter: (t) => t.status === 'draft' },
        { id: 'paused', label: 'Paused', filter: (t) => t.status === 'paused' },
      ]}
      bulkActions={[
        { label: 'Duplicate', icon: IconCopy },
        { label: 'Delete', icon: IconTrash, danger: true },
      ]}
      onRowClick={(t) => toast(`${t.name} opens in the editor.`)}
      caption="Email templates"
    />
  );
}
