import { IconEye, IconEyeOff, IconMessage, IconStar } from '@tabler/icons-react';
import { useState } from 'react';

import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { ListPage } from '@/components/patterns/ListPage';
import {
  Avatar,
  Button,
  type Column,
  Drawer,
  Field,
  Stars,
  Status,
  Textarea,
} from '@/components/ui';
import { type Review, reviews, reviewSummary, world } from '@/data/demo';
import { fmtAgo, fmtDate } from '@/lib/format';
import { toast } from '@/lib/toast';

const COLUMNS: Column<Review>[] = [
  {
    key: 'customer',
    header: 'Customer',
    kind: 'strong',
    sort: 'customer',
    cell: (r) => (
      <span className="tg-table__who">
        <Avatar name={r.customer} size="sm" />
        {r.customer}
      </span>
    ),
  },
  { key: 'rating', header: 'Rating', sort: 'rating', cell: (r) => <Stars value={r.rating} /> },
  {
    key: 'title',
    header: 'Review',
    sort: 'title',
    cell: (r) => (
      <span className="block max-w-md min-w-0">
        <b className="block">{r.title}</b>
        <span className="tg-tiny tg-truncate block">{r.text}</span>
      </span>
    ),
  },
  { key: 'product', header: 'Product', sort: 'product' },
  { key: 'at', header: 'When', sort: 'at', cell: (r) => `${fmtAgo(r.at, world.now)} ago` },
  {
    key: 'reply',
    header: 'Reply',
    cell: (r) =>
      r.reply ? <Status value="replied" size="sm" /> : <span className="tg-tiny">—</span>,
  },
  {
    key: 'status',
    header: 'Status',
    sort: 'status',
    cell: (r) => <Status value={r.status === 'pending' ? 'needs review' : r.status} size="sm" />,
  },
];

export default function Reviews(): React.JSX.Element {
  const [open, setOpen] = useState<Review | null>(null);
  const [reply, setReply] = useState('');
  return (
    <>
      <ListPage<Review>
        title="Reviews"
        subtitle="Moderation queue. New reviews wait here until someone publishes them; replies show on the storefront."
        lead={
          <Stagger className="tg-bento">
            <Kpi
              label="Average rating"
              value={reviewSummary.average}
              format={(v) => v.toFixed(1)}
              tone="butter"
              span={4}
              foot="Across published reviews"
            />
            <Kpi label="This month" value={reviewSummary.month} span={4} foot="Reviews received" />
            <Kpi
              label="Waiting"
              value={reviewSummary.waiting}
              tone={reviewSummary.waiting > 0 ? 'coral' : 'bone'}
              span={4}
              foot="Need a decision"
            />
          </Stagger>
        }
        columns={COLUMNS}
        rows={reviews}
        rowKey={(r) => r.id}
        searchKeys={['customer', 'product', 'title', 'text']}
        searchPlaceholder="Search reviews"
        filters={[
          {
            id: 'rating',
            label: 'Rating',
            icon: IconStar,
            options: [5, 4, 3, 2, 1].map((n) => ({ value: String(n), label: `${n} stars` })),
            get: (r) => String(r.rating),
          },
        ]}
        tabs={[
          { id: 'all', label: 'All' },
          { id: 'pending', label: 'Needs review', filter: (r) => r.status === 'pending' },
          { id: 'published', label: 'Published', filter: (r) => r.status === 'published' },
          { id: 'hidden', label: 'Hidden', filter: (r) => r.status === 'hidden' },
        ]}
        bulkActions={[
          { label: 'Publish', icon: IconEye },
          { label: 'Hide', icon: IconEyeOff, danger: true },
        ]}
        onRowClick={(r) => {
          setReply(r.reply);
          setOpen(r);
        }}
        caption="Reviews"
      />
      <Drawer
        open={open !== null}
        onClose={() => setOpen(null)}
        title={open ? `${open.customer} on ${open.product}` : 'Review'}
        footer={
          <>
            <Button
              variant="line"
              icon={IconEyeOff}
              onClick={() => {
                toast('Review hidden.');
                setOpen(null);
              }}
            >
              Hide
            </Button>
            <Button
              variant="primary"
              icon={IconMessage}
              onClick={() => {
                toast({
                  text: reply.trim() ? 'Reply published.' : 'Review published.',
                  tone: 'good',
                });
                setOpen(null);
              }}
            >
              {reply.trim() ? 'Publish reply' : 'Publish'}
            </Button>
          </>
        }
      >
        {open && (
          <div className="tg-stack" style={{ gap: 14 }}>
            <div className="flex items-center gap-3">
              <Stars value={open.rating} size={16} />
              <span className="tg-tiny">{fmtDate(open.at)}</span>
              <Status value={open.status === 'pending' ? 'needs review' : open.status} size="sm" />
            </div>
            <div className="tg-inset p-4">
              <b>{open.title}</b>
              <p className="m-0">{open.text}</p>
            </div>
            <Field
              label="Reply as the store"
              htmlFor="rv-reply"
              hint="Shown under the review on the product page."
            >
              <Textarea
                id="rv-reply"
                rows={4}
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder="Write a reply…"
              />
            </Field>
          </div>
        )}
      </Drawer>
    </>
  );
}
