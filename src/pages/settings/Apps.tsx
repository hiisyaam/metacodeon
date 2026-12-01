import { IconCategory, IconPlug, IconPlus, IconTrash } from '@tabler/icons-react';

import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { ListPage } from '@/components/patterns/ListPage';
import { Button, Chip, type Column, Status, Thumb } from '@/components/ui';
import { apps, type StoreApp } from '@/data/demo';
import { scopeLabel } from '@/data/demo/settings-vocab';
import { fmtDate, fmtMoney, fmtNumber } from '@/lib/format';
import { toast } from '@/lib/toast';

const CATEGORIES = [...new Set(apps.map((a) => a.category))];
const CATEGORY_LABEL: Record<string, string> = {
  email: 'Email',
  finance: 'Money',
  shipping: 'Shipping',
  marketing: 'Marketing',
  operations: 'Operations',
  support: 'Support',
};
const monthly = apps
  .filter((a) => a.status !== 'inactive')
  .reduce((total, a) => total + a.monthly, 0);

const COLUMNS: Column<StoreApp>[] = [
  {
    key: 'name',
    header: 'App',
    kind: 'strong',
    sort: 'name',
    cell: (a) => (
      <span className="flex items-center gap-3">
        <Thumb icon={IconPlug} tone={a.status === 'connected' ? 'good' : 'neutral'} />
        <span className="min-w-0">
          <span className="tg-truncate block">{a.name}</span>
          <span className="tg-tiny tg-truncate block">{a.developer}</span>
        </span>
      </span>
    ),
  },
  {
    key: 'category',
    header: 'What it does',
    sort: 'category',
    cell: (a) => (
      <Chip tone="neutral" size="sm">
        {CATEGORY_LABEL[a.category] ?? a.category}
      </Chip>
    ),
  },
  {
    key: 'scopes',
    header: 'Can reach',
    cell: (a) => (
      <span className="flex flex-wrap gap-1">
        {a.scopes.map((s) => (
          <Chip key={s} tone="line" size="sm">
            {scopeLabel(s)}
          </Chip>
        ))}
      </span>
    ),
  },
  {
    key: 'monthly',
    header: 'A month',
    kind: 'num',
    sort: 'monthly',
    cell: (a) => (a.monthly > 0 ? fmtMoney(a.monthly) : <span className="tg-tiny">Free</span>),
  },
  {
    key: 'installed',
    header: 'Added',
    sort: 'installed',
    cell: (a) => fmtDate(a.installed, 'short'),
  },
  {
    key: 'status',
    header: 'Status',
    sort: 'status',
    cell: (a) => <Status value={a.status} size="sm" />,
  },
];

export default function Apps(): React.JSX.Element {
  return (
    <ListPage<StoreApp>
      title="Apps"
      subtitle="Everything plugged into the shop, what it can reach and what it costs."
      actions={
        <Button
          variant="accent"
          icon={IconPlus}
          onClick={() => toast('The app directory opens in a new tab.')}
        >
          Find an app
        </Button>
      }
      lead={
        <Stagger className="tg-bento">
          <Kpi
            label="Connected"
            value={apps.filter((a) => a.status === 'connected').length}
            tone="butter"
            foot={`${apps.length} installed in total`}
          />
          <Kpi label="A month" value={monthly} format={fmtMoney} foot="On top of the plan" />
          <Kpi
            label="On trial"
            value={apps.filter((a) => a.status === 'trial').length}
            tone="mint"
            foot="Charged when the trial ends"
          />
          <Kpi
            label="Switched off"
            value={apps.filter((a) => a.status === 'inactive').length}
            foot="Installed but not running"
          />
        </Stagger>
      }
      columns={COLUMNS}
      rows={apps}
      rowKey={(a) => a.id}
      searchKeys={['name', 'developer', 'category']}
      searchPlaceholder="Search apps"
      filters={[
        {
          id: 'category',
          label: 'Kind',
          icon: IconCategory,
          options: CATEGORIES.map((c) => ({ value: c, label: CATEGORY_LABEL[c] ?? c })),
          get: (a) => a.category,
        },
      ]}
      tabs={[
        { id: 'all', label: 'All' },
        { id: 'connected', label: 'Connected', filter: (a) => a.status === 'connected' },
        { id: 'trial', label: 'On trial', filter: (a) => a.status === 'trial' },
        { id: 'inactive', label: 'Off', filter: (a) => a.status === 'inactive' },
      ]}
      bulkActions={[{ label: 'Remove', icon: IconTrash, danger: true }]}
      onRowClick={(a) =>
        toast(
          a.monthly > 0
            ? `${a.name} costs ${fmtMoney(a.monthly)} a month and reaches ${fmtNumber(a.scopes.length)} areas.`
            : `${a.name} is free and reaches ${fmtNumber(a.scopes.length)} areas.`,
        )
      }
      caption="Installed apps"
    />
  );
}
