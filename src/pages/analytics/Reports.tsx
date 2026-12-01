import { IconChartBar, IconPlayerPlay, IconPlus, IconTrash } from '@tabler/icons-react';

import { ListPage } from '@/components/patterns/ListPage';
import { Avatar, Button, Chip, type Column, Status } from '@/components/ui';
import { type Report, reports, teamById } from '@/data/demo';
import { fmtDateTime } from '@/lib/format';
import { toast } from '@/lib/toast';

const COLUMNS: Column<Report>[] = [
  { key: 'name', header: 'Report', kind: 'strong', sort: 'name' },
  {
    key: 'type',
    header: 'Type',
    sort: 'type',
    cell: (r) => (
      <Chip tone="neutral" size="sm">
        {r.type}
      </Chip>
    ),
  },
  { key: 'schedule', header: 'Schedule', sort: 'schedule' },
  { key: 'format', header: 'Format', cell: (r) => <span className="tg-mono">{r.format}</span> },
  {
    key: 'owner',
    header: 'Owner',
    cell: (r) => {
      const m = teamById(r.owner);
      return m ? (
        <span className="tg-table__who">
          <Avatar name={m.name} tone={m.tone} size="xs" />
          {m.name}
        </span>
      ) : null;
    },
  },
  { key: 'lastRun', header: 'Last run', sort: 'lastRun', cell: (r) => fmtDateTime(r.lastRun) },
  { key: 'status', header: 'Status', cell: (r) => <Status value={r.status} size="sm" /> },
];

export default function Reports(): React.JSX.Element {
  return (
    <ListPage<Report>
      title="Reports"
      subtitle="Saved and scheduled reports. Scheduled ones land in your inbox as PDF or CSV."
      actions={
        <Button
          variant="accent"
          icon={IconPlus}
          onClick={() => toast('The report builder opens here.')}
        >
          New report
        </Button>
      }
      columns={COLUMNS}
      rows={reports}
      rowKey={(r) => r.id}
      searchKeys={['name', 'type']}
      searchPlaceholder="Search reports"
      filters={[
        {
          id: 'type',
          label: 'Type',
          icon: IconChartBar,
          options: [...new Set(reports.map((r) => r.type))].map((t) => ({ value: t, label: t })),
          get: (r) => r.type,
        },
      ]}
      tabs={[
        { id: 'all', label: 'All' },
        { id: 'scheduled', label: 'Scheduled', filter: (r) => r.status === 'scheduled' },
        { id: 'manual', label: 'Manual', filter: (r) => r.status === 'manual' },
        { id: 'paused', label: 'Paused', filter: (r) => r.status === 'paused' },
      ]}
      bulkActions={[
        { label: 'Run now', icon: IconPlayerPlay },
        { label: 'Delete', icon: IconTrash, danger: true },
      ]}
      onRowClick={(r) => toast({ text: `Running ${r.name}.`, tone: 'good' })}
      caption="Saved reports"
    />
  );
}
