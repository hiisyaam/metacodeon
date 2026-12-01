import { IconEye, IconEyeOff, IconLayoutGrid, IconPlus, IconStar } from '@tabler/icons-react';

import { ListPage } from '@/components/patterns/ListPage';
import { Button, Chip, type Column, Icon, Status, Thumb } from '@/components/ui';
import { type Collection, collections } from '@/data/demo';
import { fmtDate, fmtNumber } from '@/lib/format';
import { toast } from '@/lib/toast';

const COLUMNS: Column<Collection>[] = [
  {
    key: 'name',
    header: 'Collection',
    kind: 'strong',
    sort: 'name',
    cell: (c) => (
      <span className="flex items-center gap-3">
        <Thumb icon={IconLayoutGrid} tone={c.featured ? 'accent' : 'neutral'} />
        <span className="min-w-0">
          <span className="block">{c.name}</span>
          <span className="tg-tiny tg-truncate block">{c.description}</span>
        </span>
      </span>
    ),
  },
  {
    key: 'type',
    header: 'Type',
    sort: 'type',
    cell: (c) => (
      <Chip tone={c.type === 'automatic' ? 'info' : 'neutral'} size="sm">
        {c.type}
      </Chip>
    ),
  },
  {
    key: 'products',
    header: 'Products',
    kind: 'num',
    sort: 'products',
    cell: (c) => fmtNumber(c.products),
  },
  {
    key: 'featured',
    header: 'Featured',
    cell: (c) =>
      c.featured ? (
        <Icon icon={IconStar} size={16} className="text-accent-ink" label="Featured" />
      ) : (
        <span className="tg-tiny">—</span>
      ),
  },
  { key: 'updated', header: 'Updated', sort: 'updated', cell: (c) => fmtDate(c.updated, 'short') },
  {
    key: 'status',
    header: 'Status',
    sort: 'status',
    cell: (c) => <Status value={c.status} size="sm" />,
  },
];

export default function Collections(): React.JSX.Element {
  return (
    <ListPage<Collection>
      title="Collections"
      subtitle="Manual collections are curated by hand; automatic ones fill themselves from tags and categories."
      actions={
        <Button
          variant="accent"
          icon={IconPlus}
          onClick={() => toast('The collection form opens here.')}
        >
          New collection
        </Button>
      }
      columns={COLUMNS}
      rows={collections}
      rowKey={(c) => c.id}
      searchKeys={['name', 'description']}
      searchPlaceholder="Search collections"
      tabs={[
        { id: 'all', label: 'All' },
        { id: 'published', label: 'Published', filter: (c) => c.status === 'published' },
        { id: 'draft', label: 'Draft', filter: (c) => c.status === 'draft' },
        { id: 'hidden', label: 'Hidden', filter: (c) => c.status === 'hidden' },
      ]}
      bulkActions={[
        { label: 'Publish', icon: IconEye },
        { label: 'Hide', icon: IconEyeOff, danger: true },
      ]}
      onRowClick={(c) => toast(`${c.name}: ${c.products} products.`)}
      caption="Collections"
    />
  );
}
