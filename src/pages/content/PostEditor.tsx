import {
  IconBold,
  IconItalic,
  IconLink,
  IconList,
  IconPhoto,
  IconQuote,
} from '@tabler/icons-react';
import { useState } from 'react';

import { FormPage } from '@/components/patterns/FormPage';
import {
  Button,
  Chip,
  Dl,
  Field,
  Fields,
  Input,
  Select,
  Switch,
  Textarea,
  Thumb,
  Tile,
} from '@/components/ui';
import { posts, team, world } from '@/data/demo';
import { CATEGORIES, categoryIcon, categoryTone } from '@/data/demo/catalog';
import { cx } from '@/lib/cx';
import { fmtDate, fmtNumber } from '@/lib/format';
import { toast } from '@/lib/toast';

/* The editor opens on the post still in draft. */
const draft = posts.find((p) => p.status === 'draft') ?? posts[0];
const POST_CATEGORIES = [...new Set(posts.map((p) => p.category))];
const TOOLS = [
  { icon: IconBold, label: 'Bold' },
  { icon: IconItalic, label: 'Italic' },
  { icon: IconLink, label: 'Link' },
  { icon: IconQuote, label: 'Quote' },
  { icon: IconList, label: 'List' },
  { icon: IconPhoto, label: 'Image' },
];

export default function PostEditor(): React.JSX.Element {
  const [title, setTitle] = useState(draft?.title ?? '');
  const [handle, setHandle] = useState(draft?.handle ?? '');
  const [excerpt, setExcerpt] = useState(draft?.excerpt ?? '');
  const [body, setBody] = useState(draft?.body ?? '');
  const [cover, setCover] = useState(draft?.cover ?? CATEGORIES[0] ?? '');
  const [category, setCategory] = useState(draft?.category ?? POST_CATEGORIES[0] ?? '');
  const words = body.trim() ? body.trim().split(/\s+/).length : 0;
  const minutes = Math.max(1, Math.round(words / 200));

  return (
    <FormPage
      title="Post editor"
      subtitle="Write, pick a cover, then publish or schedule it for later."
      cancelTo="content/blog"
      submitLabel="Publish post"
      onSubmit={() => `${title.trim() || 'The post'} is live on the journal.`}
      actions={
        <Button variant="ghost" onClick={() => toast('A preview opens in a new tab.')}>
          Preview
        </Button>
      }
      sections={[
        {
          id: 'write',
          title: 'Write',
          description: 'The title is the page heading and the browser tab.',
          content: (
            <>
              <Field label="Title" htmlFor="pe-title" required>
                <Input
                  id="pe-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Give the post a title"
                />
              </Field>
              <Field label="Address" htmlFor="pe-handle" hint="Keep it short and readable.">
                <Input
                  id="pe-handle"
                  prefix="/journal/"
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                />
              </Field>
              <Field
                label="Standfirst"
                htmlFor="pe-excerpt"
                hint="Shown on the journal index and in search results."
              >
                <Textarea
                  id="pe-excerpt"
                  rows={2}
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                />
              </Field>
              <div className="tg-field">
                <span className="tg-field__label">Body</span>
                <div className="tg-row" role="toolbar" aria-label="Formatting">
                  {TOOLS.map((t) => (
                    <Button
                      key={t.label}
                      size="sm"
                      variant="quiet"
                      iconOnly
                      icon={t.icon}
                      onClick={() => toast(`${t.label} applies to the selection.`)}
                    >
                      {t.label}
                    </Button>
                  ))}
                </div>
                <Textarea
                  rows={14}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  aria-label="Body"
                />
                <span className="tg-field__hint">
                  {fmtNumber(words)} words · about {fmtNumber(minutes)}{' '}
                  {minutes === 1 ? 'minute' : 'minutes'} to read
                </span>
              </div>
            </>
          ),
        },
        {
          id: 'cover',
          title: 'Cover and category',
          content: (
            <>
              <div className="tg-field">
                <span className="tg-field__label">Cover</span>
                <div className="tg-row">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      className={cx(
                        'tg-inset tg-line-slot flex flex-col items-center gap-2 p-3',
                        c === cover && 'tg-line-2',
                      )}
                      onClick={() => setCover(c)}
                      aria-pressed={c === cover}
                    >
                      <Thumb icon={categoryIcon(c)} tone={categoryTone(c)} size="lg" />
                      <span className="tg-tiny">{c}</span>
                    </button>
                  ))}
                </div>
                <span className="tg-field__hint">
                  The cover block sets the color of the post card on the journal index.
                </span>
              </div>
              <Fields cols={2}>
                <Field label="Category" htmlFor="pe-cat">
                  <Select
                    id="pe-cat"
                    value={category}
                    onChange={setCategory}
                    options={POST_CATEGORIES.map((c) => ({ value: c, label: c }))}
                  />
                </Field>
                <Field label="Tags" htmlFor="pe-tags" hint="Comma separated.">
                  <Input id="pe-tags" placeholder="Add a tag" />
                </Field>
              </Fields>
            </>
          ),
        },
        {
          id: 'seo',
          title: 'Search listing',
          content: (
            <>
              <Field label="Page title" htmlFor="pe-seo-t">
                <Input id="pe-seo-t" value={title} onChange={(e) => setTitle(e.target.value)} />
              </Field>
              <Field label="Meta description" htmlFor="pe-seo-d">
                <Textarea
                  id="pe-seo-d"
                  rows={3}
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                />
              </Field>
              <div className="tg-inset p-4">
                <div className="tg-tiny">
                  {world.store.domain} › journal › {handle || 'new-post'}
                </div>
                <b className="text-info">{title.trim() || 'Your title here'}</b>
                <p className="tg-tiny">{excerpt.trim() || 'Your standfirst appears here.'}</p>
              </div>
            </>
          ),
        },
        {
          id: 'publish',
          title: 'Publishing',
          content: (
            <>
              <Fields cols={2}>
                <Field label="Author" htmlFor="pe-author">
                  <Select
                    id="pe-author"
                    defaultValue={draft?.author}
                    options={team.map((m) => ({ value: m.id, label: m.name }))}
                  />
                </Field>
                <Field label="Date" htmlFor="pe-date">
                  <Input id="pe-date" type="date" defaultValue={draft?.published} />
                </Field>
              </Fields>
              <Switch defaultChecked label="Allow comments" description="Held until approved." />
              <Switch label="Feature at the top of the journal" />
              <Switch defaultChecked label="Send to the newsletter when published" />
            </>
          ),
        },
      ]}
      aside={
        <>
          <Tile tone="mint" title="How it will look">
            <Thumb icon={categoryIcon(cover)} tone={categoryTone(cover)} size="xl" />
            <b>{title.trim() || 'Untitled post'}</b>
            <p className="tg-tiny tg-tiny--2">{excerpt.trim() || 'No standfirst yet.'}</p>
            <div className="tg-row">
              <Chip tone="ink" size="sm">
                {category}
              </Chip>
              <span className="tg-tiny tg-tiny--2">{fmtNumber(minutes)} min read</span>
            </div>
          </Tile>
          <Tile title="Before publishing">
            <Dl
              items={[
                { term: 'Words', detail: fmtNumber(words) },
                { term: 'Standfirst', detail: excerpt.trim() ? 'Written' : 'Missing' },
                { term: 'Cover', detail: cover },
                { term: 'Address', detail: handle ? 'Set' : 'Missing' },
                { term: 'Saved', detail: fmtDate(world.today) },
              ]}
            />
            <Button
              size="sm"
              variant="soft"
              onClick={() => toast({ text: 'Draft saved.', tone: 'good' })}
            >
              Save draft
            </Button>
          </Tile>
        </>
      }
    />
  );
}
