import {
  IconBrandInstagram,
  IconCheck,
  IconMessage,
  IconMail,
  IconPlus,
  IconSend,
} from '@tabler/icons-react';
import { useState } from 'react';

import { AppFrame, Pane } from '@/components/patterns/AppFrame';
import {
  Avatar,
  Button,
  Chip,
  Dl,
  type IconComponent,
  SearchInput,
  Segmented,
  Status,
  Textarea,
} from '@/components/ui';
import {
  customerById,
  messageSummary,
  type MessageThread,
  teamById,
  threads,
  world,
} from '@/data/demo';
import { cx } from '@/lib/cx';
import { fmtAgo, fmtDate, fmtMoney, fmtNumber, fmtTime } from '@/lib/format';
import { toast } from '@/lib/toast';

type Message = MessageThread['messages'][number];
type Filter = 'open' | 'waiting' | 'closed' | 'all';

const CHANNEL: Record<MessageThread['channel'], IconComponent> = {
  email: IconMail,
  chat: IconMessage,
  instagram: IconBrandInstagram,
};
const FILTERS: { value: Filter; label: string }[] = [
  { value: 'open', label: 'Open' },
  { value: 'waiting', label: 'Waiting' },
  { value: 'closed', label: 'Closed' },
  { value: 'all', label: 'All' },
];
const SAVED = [
  'Thanks for getting in touch — looking into this now.',
  'Your order is packed and leaves the studio today.',
  'Sorry about that. A replacement is on its way, no charge.',
];

export default function Messages(): React.JSX.Element {
  const [filter, setFilter] = useState<Filter>('open');
  const [q, setQ] = useState('');
  const [currentId, setCurrentId] = useState(threads[0]?.id ?? '');
  const [read, setRead] = useState<Set<string>>(new Set());
  const [sent, setSent] = useState<Record<string, Message[]>>({});
  const [draft, setDraft] = useState('');

  const needle = q.trim().toLowerCase();
  const list = threads.filter((t) => {
    if (filter !== 'all' && t.status !== filter) return false;
    if (!needle) return true;
    return t.customer.toLowerCase().includes(needle) || t.subject.toLowerCase().includes(needle);
  });
  const unread = threads.filter((t) => t.unread && !read.has(t.id)).length;
  const thread = threads.find((t) => t.id === currentId) ?? list[0] ?? threads[0];
  const customer = thread ? customerById(thread.customerId) : undefined;
  const assignee = thread ? teamById(thread.assigneeId) : undefined;
  const messages = thread ? [...thread.messages, ...(sent[thread.id] ?? [])] : [];

  const open = (id: string): void => {
    setCurrentId(id);
    setRead((s) => new Set(s).add(id));
    setDraft('');
  };

  const send = (): void => {
    if (!thread || !draft.trim()) return;
    const mine: Message = {
      id: `${thread.id}-r${messages.length + 1}`,
      from: 'team',
      authorId: world.user.id,
      at: world.now,
      text: draft.trim(),
    };
    setSent((s) => ({ ...s, [thread.id]: [...(s[thread.id] ?? []), mine] }));
    setDraft('');
    toast({ text: `Reply sent to ${thread.customer}.`, tone: 'good' });
  };

  return (
    <AppFrame
      title="Messages"
      layout="3b"
      center={
        <Segmented
          options={FILTERS}
          value={filter}
          onChange={setFilter}
          label="Filter conversations"
          size="sm"
        />
      }
      toolbar={
        <>
          <Chip tone={unread > 0 ? 'bad' : 'neutral'} size="sm">
            {unread > 0 ? `${unread} unread` : 'All read'}
          </Chip>
          <Button
            size="sm"
            variant="soft"
            icon={IconCheck}
            disabled={unread === 0}
            onClick={() => {
              setRead(new Set(threads.map((t) => t.id)));
              toast({ text: 'Every conversation marked read.', tone: 'good' });
            }}
          >
            Mark all read
          </Button>
          <Button
            size="sm"
            variant="accent"
            icon={IconPlus}
            onClick={() => toast('A new conversation opens here.')}
          >
            New message
          </Button>
        </>
      }
    >
      <Pane
        label="Conversations"
        head={
          <>
            <SearchInput
              placeholder="Search conversations"
              aria-label="Search conversations"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <div className="tg-th">
              <h2>{FILTERS.find((f) => f.value === filter)?.label}</h2>
              <span className="tg-tiny">{list.length}</span>
            </div>
          </>
        }
      >
        <ul className="tg-list tg-list--lined tg-list--pickable">
          {list.map((t) => {
            const last = [...t.messages, ...(sent[t.id] ?? [])].at(-1);
            const isUnread = t.unread && !read.has(t.id);
            return (
              <li key={t.id} className={cx(t.id === thread?.id && 'tg-list__pick')}>
                <button
                  type="button"
                  className="flex min-w-0 grow items-start gap-3 text-left"
                  onClick={() => open(t.id)}
                  aria-current={t.id === thread?.id ? 'true' : undefined}
                >
                  <Avatar name={t.customer} tone={t.tone} size="sm" />
                  <span className="min-w-0 grow">
                    <span className="flex items-baseline gap-2">
                      <b className="tg-truncate grow">{t.customer}</b>
                      <span className="tg-tiny tg-nowrap">{fmtAgo(t.lastAt, world.now)}</span>
                    </span>
                    <span className={cx('tg-truncate block', isUnread && 'font-semibold')}>
                      {t.subject}
                    </span>
                    <span className="tg-tiny tg-truncate block">{last?.text}</span>
                  </span>
                  {isUnread && (
                    <Chip tone="bad" size="sm">
                      New
                    </Chip>
                  )}
                </button>
              </li>
            );
          })}
          {list.length === 0 && <li className="tg-tiny">No conversations here.</li>}
        </ul>
      </Pane>

      {thread && (
        <Pane
          label="Conversation"
          head={
            <div className="tg-th">
              <h2 className="tg-truncate">{thread.subject}</h2>
              <Chip tone="neutral" size="sm" icon={CHANNEL[thread.channel]}>
                {thread.channel}
              </Chip>
              <Status value={thread.status} size="sm" />
              <span className="tg-grow" />
              {assignee && (
                <span className="tg-tiny flex items-center gap-2">
                  <Avatar name={assignee.name} tone={assignee.tone} size="xs" />
                  {assignee.name}
                </span>
              )}
              <Button
                size="sm"
                variant="soft"
                icon={IconCheck}
                onClick={() => toast({ text: 'Conversation closed.', tone: 'good' })}
              >
                Close
              </Button>
            </div>
          }
          foot={
            <div className="tg-stack">
              <Textarea
                rows={3}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={`Reply to ${thread.customer}`}
                aria-label="Reply"
              />
              <div className="tg-row">
                <span className="tg-tiny">
                  Replying as {world.user.name} · {thread.channel}
                </span>
                <span className="tg-grow" />
                <Button variant="accent" icon={IconSend} disabled={!draft.trim()} onClick={send}>
                  Send reply
                </Button>
              </div>
            </div>
          }
        >
          <ol className="tg-stack">
            {messages.map((m) => {
              const mine = m.from === 'team';
              const who = mine ? teamById(m.authorId ?? '') : undefined;
              return (
                <li key={m.id} className={cx('flex gap-3', mine && 'flex-row-reverse')}>
                  <Avatar
                    name={mine ? (who?.name ?? world.user.name) : thread.customer}
                    tone={mine ? (who?.tone ?? world.user.tone) : thread.tone}
                    size="sm"
                  />
                  <div
                    className={cx(
                      'max-w-[78%] p-4',
                      mine ? 'tg-on-soft rounded-md bg-accent-soft' : 'tg-inset',
                    )}
                  >
                    <p>{m.text}</p>
                    <span className="tg-tiny">
                      {mine ? (who?.name ?? world.user.name) : thread.customer} ·{' '}
                      {fmtDate(m.at, 'short')} {fmtTime(m.at)}
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        </Pane>
      )}

      <Pane label="Customer" inset>
        {thread && (
          <>
            <div className="flex flex-col items-start gap-2">
              <Avatar name={thread.customer} tone={thread.tone} size="xl" />
              <b>{thread.customer}</b>
              {customer && <span className="tg-tiny">{customer.email}</span>}
              <div className="flex flex-wrap gap-2">
                {customer && (
                  <Chip tone="info" size="sm">
                    {customer.segment}
                  </Chip>
                )}
                <Chip tone="neutral" size="sm" icon={CHANNEL[thread.channel]}>
                  {thread.channel}
                </Chip>
              </div>
            </div>
            {customer && (
              <Dl
                items={[
                  { term: 'Orders', detail: fmtNumber(customer.orders) },
                  { term: 'Lifetime', detail: <b>{fmtMoney(customer.spent)}</b> },
                  { term: 'Last order', detail: fmtDate(customer.lastOrder, 'short') },
                  { term: 'Location', detail: `${customer.city}, ${customer.country}` },
                ]}
              />
            )}
            <Button variant="ink" block to="customers/customer-detail">
              Open profile
            </Button>
            <div className="tg-th">
              <h2>Saved replies</h2>
            </div>
            <ul className="tg-list tg-list--lined">
              {SAVED.map((s) => (
                <li key={s}>
                  <button
                    type="button"
                    className="text-left"
                    onClick={() => setDraft(s)}
                    title="Put this in the reply box"
                  >
                    <span className="tg-list__name">{s}</span>
                  </button>
                </li>
              ))}
            </ul>
            <Dl
              items={[
                { term: 'First reply', detail: `${fmtNumber(messageSummary.firstReplyMins)} min` },
                { term: 'Happy', detail: `${fmtNumber(messageSummary.satisfactionPct)}%` },
                { term: 'Closed', detail: fmtNumber(messageSummary.closedThisWeek) },
              ]}
            />
          </>
        )}
      </Pane>
    </AppFrame>
  );
}
