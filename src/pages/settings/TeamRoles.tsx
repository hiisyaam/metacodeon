import { IconCheck, IconPlus, IconShieldLock, IconUserPlus } from '@tabler/icons-react';

import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { ListPage } from '@/components/patterns/ListPage';
import { Avatar, Button, Chip, type Column, Icon, Tile } from '@/components/ui';
import { type Role, roles, team, world } from '@/data/demo';
import { SCOPES, scopeLabel } from '@/data/demo/settings-vocab';
import { fmtNumber } from '@/lib/format';
import { toast } from '@/lib/toast';

const COLUMNS: Column<Role>[] = [
  {
    key: 'name',
    header: 'Role',
    kind: 'strong',
    sort: 'name',
    cell: (r) => (
      <span className="min-w-0">
        <span className="block">{r.name}</span>
        <span className="tg-tiny tg-truncate block">{r.description}</span>
      </span>
    ),
  },
  {
    key: 'members',
    header: 'People',
    kind: 'num',
    sort: 'members',
    cell: (r) => {
      const who = team.filter((m) => m.role === r.name);
      return (
        <span className="flex items-center justify-end gap-2">
          {who.map((m) => (
            <Avatar key={m.id} name={m.name} tone={m.tone} size="xs" />
          ))}
          {fmtNumber(r.members)}
        </span>
      );
    },
  },
  {
    key: 'scopes',
    header: 'Can reach',
    cell: (r) => (
      <span className="flex flex-wrap gap-1">
        {r.scopes.slice(0, 4).map((s) => (
          <Chip key={s} tone="neutral" size="sm">
            {scopeLabel(s)}
          </Chip>
        ))}
        {r.scopes.length > 4 && (
          <Chip tone="ink" size="sm">
            {r.scopes.length - 4} more
          </Chip>
        )}
      </span>
    ),
  },
  {
    key: 'count',
    header: 'Areas',
    kind: 'num',
    sort: (r) => r.scopes.length,
    cell: (r) => `${fmtNumber(r.scopes.length)} of ${fmtNumber(SCOPES.length)}`,
  },
];

export default function TeamRoles(): React.JSX.Element {
  return (
    <ListPage<Role>
      title="Team and roles"
      subtitle="A role is a set of areas someone can reach. Change the role, not the person."
      actions={
        <>
          <Button icon={IconUserPlus} to="workspace/team">
            The team
          </Button>
          <Button
            variant="accent"
            icon={IconPlus}
            onClick={() => toast('A new role starts from the closest one.')}
          >
            New role
          </Button>
        </>
      }
      lead={
        <Stagger className="tg-bento">
          <Kpi
            label="Roles"
            value={roles.length}
            tone="butter"
            foot={`${fmtNumber(world.plan.seatsUsed)} people in the shop`}
          />
          <Kpi label="Areas" value={SCOPES.length} foot="Parts of the admin" />
          <Kpi
            label="Owners"
            value={roles.filter((r) => r.scopes.length === SCOPES.length).length}
            foot="Can change the plan"
          />
          <Kpi
            label="Scoped"
            value={roles.filter((r) => r.scopes.length < SCOPES.length).length}
            foot="Cannot reach everything"
          />

          <Tile span={12} title="Who can reach what">
            <div className="tg-tablewrap tg-scroll-x">
              <table className="tg-table">
                <caption className="sr-only">Permissions by role</caption>
                <thead>
                  <tr>
                    <th scope="col">Area</th>
                    {roles.map((r) => (
                      <th key={r.id} scope="col" className="tg-table__num">
                        {r.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SCOPES.map((s) => (
                    <tr key={s.id}>
                      <th scope="row" className="tg-table__strong">
                        <span className="block">{s.label}</span>
                        <span className="tg-tiny">{s.detail}</span>
                      </th>
                      {roles.map((r) => (
                        <td key={r.id} className="tg-table__num">
                          {r.scopes.includes(s.id) ? (
                            <Icon
                              icon={IconCheck}
                              size={16}
                              label={`${r.name} can reach ${s.label}`}
                            />
                          ) : (
                            <span
                              className="tg-tiny"
                              aria-label={`${r.name} cannot reach ${s.label}`}
                            >
                              —
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="tg-tiny">
              The owner keeps every area and cannot be locked out. Everyone else can be narrowed.
            </p>
          </Tile>
        </Stagger>
      }
      columns={COLUMNS}
      rows={roles}
      rowKey={(r) => r.id}
      searchKeys={['name', 'description']}
      searchPlaceholder="Search roles"
      selectable={false}
      bulkActions={[{ label: 'Duplicate', icon: IconShieldLock }]}
      onRowClick={(r) => toast(`${r.name} reaches ${r.scopes.length} of ${SCOPES.length} areas.`)}
      caption="Roles"
    />
  );
}
