import { IconDownload, IconUser } from '@tabler/icons-react';

import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { ListPage } from '@/components/patterns/ListPage';
import { Avatar, Button, type Column } from '@/components/ui';
import { activity, type Activity, team, teamById, world } from '@/data/demo';
import { fmtAgo, fmtDateTime } from '@/lib/format';
import { toast } from '@/lib/toast';

/* The demo's today, seven days back, without touching the real clock. */
const weekAgo = new Date(`${world.today}T12:00:00`);
weekAgo.setDate(weekAgo.getDate() - 7);
const WEEK_AGO = `${weekAgo.getFullYear()}-${String(weekAgo.getMonth() + 1).padStart(2, '0')}-${String(weekAgo.getDate()).padStart(2, '0')}`;
const today = activity.filter((a) => a.at.startsWith(world.today));
const thisWeek = activity.filter((a) => a.at.slice(0, 10) >= WEEK_AGO);
const people = new Set(activity.map((a) => a.userId));

const COLUMNS: Column<Activity>[] = [
  {
    key: 'userId',
    header: 'Who',
    kind: 'strong',
    sort: 'userId',
    cell: (a) => {
      const who = teamById(a.userId);
      return (
        <span className="flex items-center gap-3">
          <Avatar name={who?.name ?? ''} tone={who?.tone} size="sm" />
          <span className="min-w-0">
            <span className="tg-truncate block">{who?.name}</span>
            <span className="tg-tiny tg-truncate block">{who?.role}</span>
          </span>
        </span>
      );
    },
  },
  { key: 'text', header: 'What happened', cell: (a) => a.text },
  {
    key: 'at',
    header: 'When',
    sort: 'at',
    cell: (a) => (
      <span className="min-w-0">
        <span className="block">{fmtDateTime(a.at)}</span>
        <span className="tg-tiny">{fmtAgo(a.at, world.now)} ago</span>
      </span>
    ),
  },
];

export default function ActivityLog(): React.JSX.Element {
  return (
    <ListPage<Activity>
      title="Activity"
      subtitle="Everything the team did, newest first. Kept for ninety days."
      actions={
        <Button
          icon={IconDownload}
          onClick={() => toast({ text: 'Activity export started.', tone: 'good' })}
        >
          Export
        </Button>
      }
      lead={
        <Stagger className="tg-bento">
          <Kpi label="Today" value={today.length} tone="butter" foot="Entries since midnight" />
          <Kpi label="This week" value={thisWeek.length} foot="Last seven days" />
          <Kpi label="People" value={people.size} foot={`Of ${team.length} in the team`} />
          <Kpi label="Kept" value={activity.length} foot="Entries in the log" />
        </Stagger>
      }
      columns={COLUMNS}
      rows={activity}
      rowKey={(a) => a.id}
      searchKeys={['text']}
      searchPlaceholder="Search the log"
      filters={[
        {
          id: 'userId',
          label: 'Person',
          icon: IconUser,
          options: team.map((m) => ({ value: m.id, label: m.name })),
          get: (a) => a.userId,
        },
      ]}
      tabs={[
        { id: 'all', label: 'All' },
        { id: 'today', label: 'Today', filter: (a) => a.at.startsWith(world.today) },
        { id: 'week', label: 'This week', filter: (a) => a.at.slice(0, 10) >= WEEK_AGO },
      ]}
      selectable={false}
      pageSize={12}
      caption="Team activity"
    />
  );
}
