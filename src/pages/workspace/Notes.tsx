import { IconPin, IconPlus, IconTrash } from '@tabler/icons-react';
import { useState } from 'react';

import { AppFrame, Pane } from '@/components/patterns/AppFrame';
import { Avatar, Button, Chip, Field, Input, SearchInput, Switch, Textarea } from '@/components/ui';
import { type Note, notebooks, notes, teamById, world } from '@/data/demo';
import { cx } from '@/lib/cx';
import { fmtAgo, fmtDateTime, fmtNumber } from '@/lib/format';
import { toast } from '@/lib/toast';

export default function Notes(): React.JSX.Element {
  const [notebook, setNotebook] = useState('all');
  const [q, setQ] = useState('');
  const [currentId, setCurrentId] = useState(notes[0]?.id ?? '');
  const [title, setTitle] = useState(notes[0]?.title ?? '');
  const [body, setBody] = useState(notes[0]?.body ?? '');
  const [pinned, setPinned] = useState<Set<string>>(
    new Set(notes.filter((n) => n.pinned).map((n) => n.id)),
  );

  const needle = q.trim().toLowerCase();
  const list = notes
    .filter((n) => notebook === 'all' || n.notebook === notebook)
    .filter(
      (n) =>
        !needle || n.title.toLowerCase().includes(needle) || n.body.toLowerCase().includes(needle),
    )
    .sort((a, b) => {
      const pa = pinned.has(a.id) ? 1 : 0;
      const pb = pinned.has(b.id) ? 1 : 0;
      if (pa !== pb) return pb - pa;
      return a.updated < b.updated ? 1 : -1;
    });
  const note = notes.find((n) => n.id === currentId) ?? list[0];
  const who = note ? teamById(note.authorId) : undefined;
  const words = body.trim() ? body.trim().split(/\s+/).length : 0;

  const open = (n: Note): void => {
    setCurrentId(n.id);
    setTitle(n.title);
    setBody(n.body);
  };
  const pin = (id: string): void =>
    setPinned((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <AppFrame
      title="Notes"
      layout="3"
      center={
        <Chip tone="neutral" size="sm">
          {fmtNumber(list.length)} of {fmtNumber(notes.length)}
        </Chip>
      }
      toolbar={
        <Button
          size="sm"
          variant="accent"
          icon={IconPlus}
          onClick={() => {
            setTitle('');
            setBody('');
            toast('A blank note is ready. Give it a title.');
          }}
        >
          New note
        </Button>
      }
    >
      <Pane
        label="Notebooks"
        inset
        head={
          <SearchInput
            placeholder="Search notes"
            aria-label="Search notes"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        }
      >
        <nav className="tg-nav" aria-label="Notebooks">
          <button
            type="button"
            className={cx('tg-nav__item', notebook === 'all' && 'is-active')}
            onClick={() => setNotebook('all')}
            aria-current={notebook === 'all' ? 'true' : undefined}
          >
            <span className="tg-nav__label">Everything</span>
            <span className="tg-nav__count">{notes.length}</span>
          </button>
          {notebooks.map((n) => (
            <button
              key={n.id}
              type="button"
              className={cx('tg-nav__item', notebook === n.id && 'is-active')}
              onClick={() => setNotebook(n.id)}
              aria-current={notebook === n.id ? 'true' : undefined}
            >
              <span className="tg-nav__label">{n.name}</span>
              <span className="tg-nav__count">{n.count}</span>
            </button>
          ))}
        </nav>
        <div className="tg-th">
          <h2>Pinned</h2>
        </div>
        <ul className="tg-list tg-list--lined">
          {notes
            .filter((n) => pinned.has(n.id))
            .map((n) => (
              <li key={n.id}>
                <button type="button" className="tg-grow min-w-0 text-left" onClick={() => open(n)}>
                  <span className="tg-list__name tg-truncate block">{n.title}</span>
                </button>
              </li>
            ))}
          {pinned.size === 0 && <li className="tg-tiny">Nothing pinned.</li>}
        </ul>
      </Pane>

      <Pane label="Notes">
        <ul className="tg-list tg-list--lined tg-list--pickable">
          {list.map((n) => {
            const author = teamById(n.authorId);
            return (
              <li key={n.id} className={cx(n.id === note?.id && 'tg-list__pick')}>
                <button
                  type="button"
                  className="flex min-w-0 grow flex-col items-start gap-1 text-left"
                  onClick={() => open(n)}
                  aria-current={n.id === note?.id ? 'true' : undefined}
                >
                  <span className="flex w-full items-baseline gap-2">
                    <b className="tg-truncate grow">{n.title}</b>
                    <span className="tg-tiny tg-nowrap">{fmtAgo(n.updated, world.now)}</span>
                  </span>
                  <span className="tg-tiny tg-truncate w-full">{n.body.split('\n')[0]}</span>
                  <span className="tg-row" style={{ gap: 6 }}>
                    <Avatar name={author?.name ?? ''} tone={author?.tone} size="xs" />
                    {n.tags.map((t) => (
                      <Chip key={t} tone="neutral" size="sm">
                        {t}
                      </Chip>
                    ))}
                  </span>
                </button>
                <Button
                  size="sm"
                  variant="quiet"
                  iconOnly
                  icon={IconPin}
                  selected={pinned.has(n.id)}
                  onClick={() => pin(n.id)}
                >
                  Pin this note
                </Button>
              </li>
            );
          })}
          {list.length === 0 && <li className="tg-tiny">No notes match that search.</li>}
        </ul>
      </Pane>

      {note && (
        <Pane
          label="The note"
          inset
          foot={
            <div className="tg-row">
              <Button
                variant="accent"
                onClick={() =>
                  toast({ text: `${title.trim() || 'The note'} saved.`, tone: 'good' })
                }
              >
                Save
              </Button>
              <Button
                variant="quiet"
                icon={IconTrash}
                onClick={() => toast({ text: 'Note deleted.', tone: 'bad' })}
              >
                Delete
              </Button>
            </div>
          }
        >
          <Field label="Title" htmlFor="nt-title">
            <Input id="nt-title" value={title} onChange={(e) => setTitle(e.target.value)} />
          </Field>
          <Field label="Note" htmlFor="nt-body">
            <Textarea
              id="nt-body"
              rows={12}
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
          </Field>
          <Switch
            checked={pinned.has(note.id)}
            onChange={() => pin(note.id)}
            label="Pin to the top"
          />
          <div className="tg-row">
            {note.tags.map((t) => (
              <Chip key={t} tone="neutral" size="sm" onRemove={() => toast(`Removed ${t}.`)}>
                {t}
              </Chip>
            ))}
            <Button size="sm" variant="quiet" icon={IconPlus} onClick={() => toast('Add a tag.')}>
              Tag
            </Button>
          </div>
          <p className="tg-tiny">
            {fmtNumber(words)} words · {who?.name} · saved {fmtDateTime(note.updated)}
          </p>
        </Pane>
      )}
    </AppFrame>
  );
}
