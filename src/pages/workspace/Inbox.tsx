import {
  IconArchive,
  IconCornerUpLeft,
  IconPaperclip,
  IconPencil,
  IconStar,
  IconTrash,
} from '@tabler/icons-react';
import { useState } from 'react';

import { AppFrame, Pane } from '@/components/patterns/AppFrame';
import {
  Avatar,
  Button,
  Chip,
  Dl,
  SearchInput,
  Segmented,
  Textarea,
  Tooltip,
} from '@/components/ui';
import { mail, mailFolders, mailSummary, type MailMessage, world } from '@/data/demo';
import { cx } from '@/lib/cx';
import { fmtAgo, fmtDateTime, fmtNumber } from '@/lib/format';
import { toast } from '@/lib/toast';

const SORTS = [
  { value: 'new', label: 'Newest' },
  { value: 'unread', label: 'Unread' },
];

export default function Inbox(): React.JSX.Element {
  const [folder, setFolder] = useState('inbox');
  const [sort, setSort] = useState('new');
  const [q, setQ] = useState('');
  const [currentId, setCurrentId] = useState(mail[0]?.id ?? '');
  const [read, setRead] = useState<Set<string>>(new Set());
  const [starred, setStarred] = useState<Set<string>>(
    new Set(mail.filter((m) => m.starred).map((m) => m.id)),
  );
  const [reply, setReply] = useState('');

  const isUnread = (m: MailMessage): boolean => m.unread && !read.has(m.id);
  const needle = q.trim().toLowerCase();
  const list = mail
    .filter((m) => (folder === 'starred' ? starred.has(m.id) : m.folder === folder))
    .filter(
      (m) =>
        !needle ||
        m.subject.toLowerCase().includes(needle) ||
        m.from.toLowerCase().includes(needle),
    )
    .filter((m) => sort !== 'unread' || isUnread(m));
  const letter = mail.find((m) => m.id === currentId) ?? list[0];
  const unread = mail.filter(isUnread).length;

  const open = (m: MailMessage): void => {
    setCurrentId(m.id);
    setRead((s) => new Set(s).add(m.id));
    setReply('');
  };
  const star = (id: string): void =>
    setStarred((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  return (
    <AppFrame
      title="Inbox"
      layout="3b"
      center={<Segmented options={SORTS} value={sort} onChange={setSort} label="Sort" size="sm" />}
      toolbar={
        <>
          <Chip tone={unread > 0 ? 'bad' : 'neutral'} size="sm">
            {unread > 0 ? `${unread} unread` : 'All read'}
          </Chip>
          <Button
            size="sm"
            variant="soft"
            icon={IconArchive}
            onClick={() => toast({ text: 'Read mail archived.', tone: 'good' })}
          >
            Archive read
          </Button>
          <Button
            size="sm"
            variant="accent"
            icon={IconPencil}
            onClick={() => toast('A blank message opens here.')}
          >
            Write
          </Button>
        </>
      }
    >
      <Pane
        label="Folders"
        inset
        head={
          <SearchInput
            placeholder="Search mail"
            aria-label="Search mail"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        }
      >
        <nav className="tg-nav" aria-label="Mail folders">
          {mailFolders.map((f) => (
            <button
              key={f.id}
              type="button"
              className={cx('tg-nav__item', folder === f.id && 'is-active')}
              onClick={() => setFolder(f.id)}
              aria-current={folder === f.id ? 'true' : undefined}
            >
              <span className="tg-nav__label">{f.name}</span>
              <span className="tg-nav__count">{f.id === 'starred' ? starred.size : f.count}</span>
            </button>
          ))}
        </nav>
        <div className="tg-th">
          <h2>This week</h2>
        </div>
        <Dl
          items={[
            { term: 'Unread', detail: fmtNumber(unread) },
            { term: 'Sent', detail: fmtNumber(mailSummary.sentWeek) },
            { term: 'Archived', detail: fmtNumber(mailSummary.archived) },
          ]}
        />
        <p className="tg-tiny">
          Customer conversations live in Messages. This is the studio's own mail.
        </p>
      </Pane>

      <Pane label="Messages">
        <ul className="tg-list tg-list--lined tg-list--pickable">
          {list.map((m) => (
            <li key={m.id} className={cx(m.id === letter?.id && 'tg-list__pick')}>
              <button
                type="button"
                className="flex min-w-0 grow items-start gap-3 text-left"
                onClick={() => open(m)}
                aria-current={m.id === letter?.id ? 'true' : undefined}
              >
                <Avatar name={m.from} tone={m.tone} size="sm" />
                <span className="min-w-0 grow">
                  <span className="flex items-baseline gap-2">
                    <b className="tg-truncate grow">{m.from}</b>
                    <span className="tg-tiny tg-nowrap">{fmtAgo(m.at, world.now)}</span>
                  </span>
                  <span className={cx('tg-truncate block', isUnread(m) && 'font-semibold')}>
                    {m.subject}
                  </span>
                  <span className="tg-tiny tg-truncate block">{m.preview}</span>
                </span>
              </button>
              <span className="flex flex-col items-center gap-1">
                {m.attachment && (
                  <Tooltip label={m.attachment}>
                    <span className="tg-tiny">
                      <IconPaperclip size={14} stroke={2.1} aria-label="Has an attachment" />
                    </span>
                  </Tooltip>
                )}
                {isUnread(m) && (
                  <Chip tone="bad" size="sm">
                    New
                  </Chip>
                )}
              </span>
            </li>
          ))}
          {list.length === 0 && <li className="tg-tiny">Nothing in this folder.</li>}
        </ul>
      </Pane>

      {letter && (
        <Pane
          label="Message"
          inset
          head={
            <div className="tg-th">
              <h2 className="tg-truncate">{letter.subject}</h2>
              <Button
                size="sm"
                variant="quiet"
                iconOnly
                icon={IconStar}
                selected={starred.has(letter.id)}
                onClick={() => star(letter.id)}
              >
                Star this message
              </Button>
            </div>
          }
          foot={
            <div className="tg-stack">
              <Textarea
                rows={3}
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder={`Reply to ${letter.from}`}
                aria-label="Reply"
              />
              <div className="tg-row">
                <Button
                  variant="accent"
                  icon={IconCornerUpLeft}
                  disabled={!reply.trim()}
                  onClick={() => {
                    setReply('');
                    toast({ text: `Reply sent to ${letter.from}.`, tone: 'good' });
                  }}
                >
                  Send
                </Button>
                <Button
                  variant="quiet"
                  icon={IconTrash}
                  onClick={() => toast({ text: 'Moved to the bin.', tone: 'bad' })}
                >
                  Delete
                </Button>
              </div>
            </div>
          }
        >
          <div className="flex items-center gap-3">
            <Avatar name={letter.from} tone={letter.tone} size="lg" />
            <div className="min-w-0">
              <b className="block">{letter.from}</b>
              <span className="tg-tiny tg-truncate block">{letter.email}</span>
              <span className="tg-tiny block">{fmtDateTime(letter.at)}</span>
            </div>
          </div>
          {letter.body.split('\n\n').map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          {letter.attachment && (
            <Chip tone="neutral" icon={IconPaperclip}>
              {letter.attachment}
            </Chip>
          )}
        </Pane>
      )}
    </AppFrame>
  );
}
