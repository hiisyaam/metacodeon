import { IconMail, IconShieldLock, IconUserCog, IconUserPlus } from '@tabler/icons-react';

import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { ListPage } from '@/components/patterns/ListPage';
import { Avatar, Button, Chip, type Column, Status } from '@/components/ui';
import { team, type TeamMember, world } from '@/data/demo';
import { fmtDate } from '@/lib/format';
import { toast } from '@/lib/toast';

const ROLES = [...new Set(team.map((m) => m.role))];
/* Years of service, counted against the demo's today rather than the clock. */
const longest = team[0];
const years =
  Number(world.today.slice(0, 4)) - Number((longest?.joined ?? world.today).slice(0, 4));
const PRESENCE: Record<TeamMember['status'], string> = {
  online: 'Here now',
  away: 'Away',
  offline: 'Offline',
};
const PRESENCE_TONE: Record<TeamMember['status'], 'good' | 'warn' | 'neutral'> = {
  online: 'good',
  away: 'warn',
  offline: 'neutral',
};

const COLUMNS: Column<TeamMember>[] = [
  {
    key: 'name',
    header: 'Member',
    kind: 'strong',
    sort: 'name',
    cell: (m) => (
      <span className="flex items-center gap-3">
        <Avatar name={m.name} tone={m.tone} size="sm" status={m.status} />
        <span className="min-w-0">
          <span className="tg-truncate block">{m.name}</span>
          <span className="tg-tiny tg-truncate block">{m.email}</span>
        </span>
      </span>
    ),
  },
  {
    key: 'role',
    header: 'Role',
    sort: 'role',
    cell: (m) => <Status value={m.role} size="sm" />,
  },
  {
    key: 'status',
    header: 'Presence',
    sort: 'status',
    cell: (m) => (
      <Chip tone={PRESENCE_TONE[m.status]} size="sm" dot>
        {PRESENCE[m.status]}
      </Chip>
    ),
  },
  { key: 'joined', header: 'Joined', sort: 'joined', cell: (m) => fmtDate(m.joined) },
];

export default function Team(): React.JSX.Element {
  const online = team.filter((m) => m.status === 'online').length;
  return (
    <ListPage<TeamMember>
      title="Team"
      subtitle={`${world.plan.seatsUsed} of ${world.plan.seats} seats on the ${world.plan.name} are in use.`}
      actions={
        <>
          <Button icon={IconShieldLock} to="settings/team-roles">
            Roles
          </Button>
          <Button
            variant="accent"
            icon={IconUserPlus}
            onClick={() =>
              toast(
                world.plan.seatsUsed >= world.plan.seats
                  ? 'Every seat is taken. Add one in the plan settings first.'
                  : 'An invitation link is copied to your clipboard.',
              )
            }
          >
            Invite
          </Button>
        </>
      }
      lead={
        <Stagger className="tg-bento">
          <Kpi
            label="Seats"
            value={world.plan.seats}
            tone="butter"
            foot={`${world.plan.seatsUsed} in use`}
          />
          <Kpi label="Here now" value={online} tone="mint" foot="Signed in today" />
          <Kpi label="Roles" value={ROLES.length} foot="One owner, the rest scoped" />
          <Kpi label="Longest serving" value={years} suffix=" yr" foot={longest?.name} />
        </Stagger>
      }
      columns={COLUMNS}
      rows={team}
      rowKey={(m) => m.id}
      searchKeys={['name', 'email', 'role']}
      searchPlaceholder="Search the team"
      filters={[
        {
          id: 'role',
          label: 'Role',
          icon: IconUserCog,
          options: ROLES.map((r) => ({ value: r, label: r })),
          get: (m) => m.role,
        },
      ]}
      tabs={[
        { id: 'all', label: 'All' },
        { id: 'online', label: 'Here now', filter: (m) => m.status === 'online' },
        { id: 'away', label: 'Away', filter: (m) => m.status !== 'online' },
      ]}
      bulkActions={[{ label: 'Send a message', icon: IconMail }]}
      onRowClick={(m) => toast(`${m.name} is the ${m.role.toLowerCase()}.`)}
      selectable={false}
      caption="The team"
    />
  );
}
