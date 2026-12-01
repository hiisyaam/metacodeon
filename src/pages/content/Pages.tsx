import { IconExternalLink, IconLayout, IconPlus, IconTrash } from '@tabler/icons-react';

import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { ListPage } from '@/components/patterns/ListPage';
import { Avatar, Button, Chip, type Column, Status } from '@/components/ui';
import { type ContentPage, contentPages, pageSummary, teamById } from '@/data/demo';
import { fmtDate, fmtNumber } from '@/lib/format';
import { toast } from '@/lib/toast';

const TEMPLATES: Record<ContentPage['template'], string> = {
  page: 'Standard',
  policy: 'Policy',
  contact: 'Contact form',
  faq: 'Questions',
};

const COLUMNS: Column<ContentPage>[] = [
  {
    key: 'title',
    header: 'Page',
    kind: 'strong',
    sort: 'title',
    cell: (p) => (
      <span className="min-w-0">
        <span className="tg-truncate block">{p.title}</span>
        <span className="tg-tiny tg-mono tg-truncate block">/{p.handle}</span>
      </span>
    ),
  },
  {
    key: 'template',
    header: 'Template',
    sort: 'template',
    cell: (p) => (
      <Chip tone="neutral" size="sm">
        {TEMPLATES[p.template]}
      </Chip>
    ),
  },
  {
    key: 'views',
    header: 'Views',
    kind: 'num',
    sort: 'views',
    cell: (p) => (p.views > 0 ? fmtNumber(p.views) : <span className="tg-tiny">—</span>),
  },
  { key: 'words', header: 'Words', kind: 'num', sort: 'words', cell: (p) => fmtNumber(p.words) },
  {
    key: 'author',
    header: 'Written by',
    sort: 'author',
    cell: (p) => {
      const who = teamById(p.author);
      return (
        <span className="tg-table__who">
          <Avatar name={who?.name ?? ''} tone={who?.tone} size="sm" />
          {who?.name.split(' ')[0]}
        </span>
      );
    },
  },
  { key: 'updated', header: 'Edited', sort: 'updated', cell: (p) => fmtDate(p.updated, 'short') },
  {
    key: 'status',
    header: 'Status',
    sort: 'status',
    cell: (p) => <Status value={p.status} size="sm" />,
  },
];

export default function Pages(): React.JSX.Element {
  return (
    <ListPage<ContentPage>
      title="Pages"
      subtitle="The storefront pages that are not products: the story, the policies, the contact form."
      actions={
        <>
          <Button
            icon={IconExternalLink}
            onClick={() => toast('The storefront opens in a new tab.')}
          >
            View the shop
          </Button>
          <Button
            variant="accent"
            icon={IconPlus}
            onClick={() => toast('A blank page opens in the editor.')}
          >
            New page
          </Button>
        </>
      }
      lead={
        <Stagger className="tg-bento">
          <Kpi
            label="Pages"
            value={pageSummary.total}
            tone="butter"
            foot={`${pageSummary.published} on the storefront`}
          />
          <Kpi
            label="Views this month"
            value={pageSummary.viewsMonth}
            foot="Pages only, not products"
          />
          <Kpi label="Drafts" value={pageSummary.drafts} foot="Not published yet" />
          <Kpi label="Hidden" value={pageSummary.hidden} foot="Live but unlisted" />
        </Stagger>
      }
      columns={COLUMNS}
      rows={contentPages}
      rowKey={(p) => p.id}
      searchKeys={['title', 'handle']}
      searchPlaceholder="Search pages"
      filters={[
        {
          id: 'template',
          label: 'Template',
          icon: IconLayout,
          options: (Object.keys(TEMPLATES) as ContentPage['template'][]).map((t) => ({
            value: t,
            label: TEMPLATES[t],
          })),
          get: (p) => p.template,
        },
      ]}
      tabs={[
        { id: 'all', label: 'All' },
        { id: 'published', label: 'Published', filter: (p) => p.status === 'published' },
        { id: 'draft', label: 'Drafts', filter: (p) => p.status === 'draft' },
        { id: 'hidden', label: 'Hidden', filter: (p) => p.status === 'hidden' },
      ]}
      bulkActions={[
        { label: 'Publish', icon: IconExternalLink },
        { label: 'Delete', icon: IconTrash, danger: true },
      ]}
      onRowClick={(p) => toast(`${p.title} opens in the editor.`)}
      caption="Storefront pages"
    />
  );
}
