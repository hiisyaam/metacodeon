import { IconHash, IconPlus, IconSend, IconUsers } from '@tabler/icons-react';
import { useState } from 'react';

import { AppFrame, Pane } from '@/components/patterns/AppFrame';
import { Avatar, Button, Chip, Count, Dl, Textarea, Thumb } from '@/components/ui';
import { chatChannels, chatMessages, type ChatMessage, team, teamById, world } from '@/data/demo';
import { cx } from '@/lib/cx';
import { fmtAgo, fmtDate, fmtTime } from '@/lib/format';
import { toast } from '@/lib/toast';

const channels = chatChannels.filter((c) => c.kind === 'channel');
const directs = chatChannels.filter((c) => c.kind === 'direct');

export default function Chat(): React.JSX.Element {
  const [currentId, setCurrentId] = useState(chatChannels[0]?.id ?? '');
  const [draft, setDraft] = useState('');
  const [sent, setSent] = useState<ChatMessage[]>([]);

  const channel = chatChannels.find((c) => c.id === currentId) ?? chatChannels[0];
  const all = [...chatMessages, ...sent].filter((m) => m.channelId === channel?.id);
  const members = channel ? team.filter((m) => channel.memberIds.includes(m.id)) : [];
  const last = all.at(-1);

  const send = (): void => {
    if (!channel || !draft.trim()) return;
    setSent((s) => [
      ...s,
      {
        id: `cm-new-${s.length + 1}`,
        channelId: channel.id,
        authorId: world.user.id,
        at: world.now,
        text: draft.trim(),
      },
    ]);
    setDraft('');
  };

  return (
    <AppFrame
      title="Chat"
      layout="3"
      center={
        channel && (
          <Chip tone="neutral" icon={channel.kind === 'channel' ? IconHash : undefined}>
            {channel.kind === 'channel' ? channel.name : channel.name.split(' ')[0]}
          </Chip>
        )
      }
      toolbar={
        <>
          <Button
            size="sm"
            variant="soft"
            icon={IconUsers}
            onClick={() => toast(`${members.length} people are in this conversation.`)}
          >
            Members
          </Button>
          <Button
            size="sm"
            variant="accent"
            icon={IconPlus}
            onClick={() => toast('A new channel opens here.')}
          >
            New channel
          </Button>
        </>
      }
    >
      <Pane label="Channels" inset>
        <div className="tg-th">
          <h2>Channels</h2>
        </div>
        <nav className="tg-nav" aria-label="Channels">
          {channels.map((c) => (
            <button
              key={c.id}
              type="button"
              className={cx('tg-nav__item', c.id === channel?.id && 'is-active')}
              onClick={() => setCurrentId(c.id)}
              aria-current={c.id === channel?.id ? 'true' : undefined}
            >
              <span className="tg-nav__label">
                <IconHash size={14} stroke={2.1} aria-hidden="true" /> {c.name}
              </span>
              {c.unread > 0 && <Count value={c.unread} />}
            </button>
          ))}
        </nav>
        <div className="tg-th">
          <h2>Direct</h2>
        </div>
        <ul className="tg-list tg-list--lined tg-list--pickable">
          {directs.map((c) => {
            const who = teamById(c.memberIds[0] ?? '');
            return (
              <li key={c.id} className={cx(c.id === channel?.id && 'tg-list__pick')}>
                <button
                  type="button"
                  className="flex min-w-0 grow items-center gap-3 text-left"
                  onClick={() => setCurrentId(c.id)}
                  aria-current={c.id === channel?.id ? 'true' : undefined}
                >
                  <Avatar
                    name={who?.name ?? c.name}
                    tone={who?.tone}
                    size="sm"
                    status={who?.status}
                  />
                  <span className="min-w-0">
                    <span className="tg-truncate block font-semibold">{c.name}</span>
                    <span className="tg-tiny">{who?.role}</span>
                  </span>
                </button>
                {c.unread > 0 && <Count value={c.unread} />}
              </li>
            );
          })}
        </ul>
      </Pane>

      {channel && (
        <Pane
          label="Conversation"
          head={
            <div className="tg-th">
              <h2>{channel.kind === 'channel' ? `#${channel.name}` : channel.name}</h2>
              <span className="tg-tiny tg-truncate">{channel.topic}</span>
              <span className="tg-grow" />
              {last && <span className="tg-tiny">{fmtAgo(last.at, world.now)}</span>}
            </div>
          }
          foot={
            <div className="tg-stack">
              <Textarea
                rows={2}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={
                  channel.kind === 'channel'
                    ? `Message #${channel.name}`
                    : `Message ${channel.name.split(' ')[0] ?? ''}`
                }
                aria-label="Message"
              />
              <div className="tg-row">
                <span className="tg-tiny">
                  {world.user.name} · {members.length} in the room
                </span>
                <span className="tg-grow" />
                <Button variant="accent" icon={IconSend} disabled={!draft.trim()} onClick={send}>
                  Send
                </Button>
              </div>
            </div>
          }
        >
          <ol className="tg-stack">
            {all.map((m, i) => {
              const who = teamById(m.authorId);
              const prev = all[i - 1];
              const sameDay = prev ? prev.at.slice(0, 10) === m.at.slice(0, 10) : false;
              return (
                <li key={m.id} className="tg-stack" style={{ gap: 6 }}>
                  {!sameDay && (
                    <span className="tg-tiny text-center">{fmtDate(m.at, 'weekday')}</span>
                  )}
                  <div className="flex items-start gap-3">
                    <Avatar name={who?.name ?? ''} tone={who?.tone} size="sm" />
                    <div className="min-w-0">
                      <span className="tg-row" style={{ gap: 8 }}>
                        <b>{who?.name}</b>
                        <span className="tg-tiny">{fmtTime(m.at)}</span>
                      </span>
                      <p>{m.text}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </Pane>
      )}

      <Pane label="People" inset>
        {channel && (
          <>
            <div className="tg-th">
              <h2>In the room</h2>
              <span className="tg-tiny">{members.length}</span>
            </div>
            <ul className="tg-list tg-list--lined">
              {members.map((m) => (
                <li key={m.id}>
                  <Avatar name={m.name} tone={m.tone} size="sm" status={m.status} />
                  <span className="tg-grow min-w-0">
                    <span className="tg-list__name tg-truncate block">{m.name}</span>
                    <span className="tg-tiny">{m.role}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="tg-th">
              <h2>About</h2>
            </div>
            <Dl
              items={[
                {
                  term: 'Kind',
                  detail: channel.kind === 'channel' ? 'Open channel' : 'Just you two',
                },
                { term: 'Messages', detail: all.length },
                { term: 'People', detail: members.length },
              ]}
            />
            {channel.topic && <p className="tg-tiny">{channel.topic}</p>}
            <div className="tg-th">
              <h2>Pinned</h2>
            </div>
            <div className="flex items-center gap-3">
              <Thumb icon={IconHash} tone="primary" />
              <span className="tg-tiny">
                The rota, the pricing rules and the winter checklist live in Notes.
              </span>
            </div>
            <Button variant="soft" block to="workspace/notes">
              Open notes
            </Button>
          </>
        )}
      </Pane>
    </AppFrame>
  );
}
