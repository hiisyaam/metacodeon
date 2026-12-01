import { IconCategory, IconMessage, IconPencil, IconTrash } from '@tabler/icons-react';

import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { ListPage } from '@/components/patterns/ListPage';
import { Avatar, Button, Chip, type Column, Status, Thumb } from '@/components/ui';
import { blogSummary, type BlogPost, posts, teamById } from '@/data/demo';
import { categoryIcon, categoryTone } from '@/data/demo/catalog';
import { useGo } from '@/hooks/useGo';
import { fmtDate, fmtNumber } from '@/lib/format';
import { toast } from '@/lib/toast';

const CATEGORIES = [...new Set(posts.map((p) => p.category))];

const COLUMNS: Column<BlogPost>[] = [
  {
    key: 'title',
    header: 'Post',
    kind: 'strong',
    sort: 'title',
    cell: (p) => (
      <span className="flex items-center gap-3">
        <Thumb icon={categoryIcon(p.cover)} tone={categoryTone(p.cover)} />
        <span className="min-w-0">
          <span className="tg-truncate block">{p.title}</span>
          <span className="tg-tiny tg-truncate block">{p.excerpt}</span>
        </span>
      </span>
    ),
  },
  {
    key: 'category',
    header: 'Category',
    sort: 'category',
    cell: (p) => (
      <Chip tone="neutral" size="sm">
        {p.category}
      </Chip>
    ),
  },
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
  {
    key: 'published',
    header: 'Date',
    sort: 'published',
    cell: (p) => fmtDate(p.published, 'short'),
  },
  {
    key: 'readMins',
    header: 'Read',
    kind: 'num',
    sort: 'readMins',
    cell: (p) => `${fmtNumber(p.readMins)} min`,
  },
  {
    key: 'views',
    header: 'Views',
    kind: 'num',
    sort: 'views',
    cell: (p) => (p.views > 0 ? fmtNumber(p.views) : <span className="tg-tiny">—</span>),
  },
  {
    key: 'comments',
    header: 'Comments',
    kind: 'num',
    sort: 'comments',
    cell: (p) => fmtNumber(p.comments),
  },
  {
    key: 'status',
    header: 'Status',
    sort: 'status',
    cell: (p) => <Status value={p.status} size="sm" />,
  },
];

export default function Blog(): React.JSX.Element {
  const go = useGo();
  return (
    <ListPage<BlogPost>
      title="Journal"
      subtitle="Long-form posts about how things are made and what to do with them."
      actions={
        <>
          <Button
            icon={IconMessage}
            onClick={() => toast(`${blogSummary.commentsWaiting} comments are waiting.`)}
          >
            Comments
          </Button>
          <Button variant="accent" icon={IconPencil} to="content/post-editor">
            Write a post
          </Button>
        </>
      }
      lead={
        <Stagger className="tg-bento">
          <Kpi
            label="Posts"
            value={blogSummary.total}
            tone="butter"
            foot={`${blogSummary.published} published`}
          />
          <Kpi label="Views this month" value={blogSummary.viewsMonth} foot="Journal pages only" />
          <Kpi
            label="Comments waiting"
            value={blogSummary.commentsWaiting}
            tone={blogSummary.commentsWaiting > 0 ? 'coral' : 'bone'}
            foot="Held for approval"
          />
          <Kpi
            label="Queued"
            value={blogSummary.scheduled + blogSummary.drafts}
            foot={`${blogSummary.scheduled} scheduled, ${blogSummary.drafts} ${blogSummary.drafts === 1 ? 'draft' : 'drafts'}`}
          />
        </Stagger>
      }
      columns={COLUMNS}
      rows={posts}
      rowKey={(p) => p.id}
      searchKeys={['title', 'excerpt', 'category']}
      searchPlaceholder="Search posts"
      filters={[
        {
          id: 'category',
          label: 'Category',
          icon: IconCategory,
          options: CATEGORIES.map((c) => ({ value: c, label: c })),
          get: (p) => p.category,
        },
      ]}
      tabs={[
        { id: 'all', label: 'All' },
        { id: 'published', label: 'Published', filter: (p) => p.status === 'published' },
        { id: 'scheduled', label: 'Scheduled', filter: (p) => p.status === 'scheduled' },
        { id: 'draft', label: 'Drafts', filter: (p) => p.status === 'draft' },
      ]}
      bulkActions={[
        { label: 'Publish', icon: IconPencil },
        { label: 'Delete', icon: IconTrash, danger: true },
      ]}
      onRowClick={() => go('content/post-editor')}
      caption="Journal posts"
    />
  );
}
