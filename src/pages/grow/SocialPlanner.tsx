import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandPinterest,
  IconChevronLeft,
  IconChevronRight,
  IconCopy,
  IconPlus,
  IconTrash,
} from '@tabler/icons-react';
import { useState } from 'react';

import { AppFrame, Pane } from '@/components/patterns/AppFrame';
import {
  Button,
  Chip,
  Delta,
  Dl,
  Field,
  type IconComponent,
  Input,
  Segmented,
  Select,
  Status,
  Textarea,
  Thumb,
  Track,
} from '@/components/ui';
import { socialAccounts, socialPosts, socialSummary, world, type SocialPost } from '@/data/demo';
import { categoryIcon, categoryTone } from '@/data/demo/catalog';
import { cx } from '@/lib/cx';
import { fmtDate, fmtNumber, fmtPercent, fmtWeekday } from '@/lib/format';
import { toast } from '@/lib/toast';

const ICONS: Record<string, IconComponent> = {
  ig: IconBrandInstagram,
  pin: IconBrandPinterest,
  fb: IconBrandFacebook,
};
const KINDS: Record<SocialPost['kind'], string> = {
  photo: 'Photo',
  carousel: 'Carousel',
  reel: 'Reel',
  story: 'Story',
};
const STATUSES: { id: string; label: string }[] = [
  { id: 'all', label: 'Everything' },
  { id: 'published', label: 'Published' },
  { id: 'scheduled', label: 'Scheduled' },
  { id: 'draft', label: 'Drafts' },
];

function isoOf(d: Date): string {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${String(d.getDate()).padStart(2, '0')}`;
}

/** The seven days of the week, Monday first, `offset` weeks from the demo's today. */
function weekDays(offset: number): string[] {
  const start = new Date(`${world.today}T12:00:00`);
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7) + offset * 7);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return isoOf(d);
  });
}

/** The fields the composer edits, taken from a post when one is picked. */
interface Draft {
  caption: string;
  channel: string;
  date: string;
  time: string;
}

function draftOf(p: SocialPost | undefined): Draft {
  return {
    caption: p?.caption ?? '',
    channel: p?.channel ?? '',
    date: p?.date ?? '',
    time: p?.time ?? '',
  };
}

export default function SocialPlanner(): React.JSX.Element {
  const [week, setWeek] = useState(0);
  const [channel, setChannel] = useState('all');
  const [status, setStatus] = useState('all');
  const [currentId, setCurrentId] = useState(socialPosts[0]?.id ?? '');
  /* Every composer field is driven from here. They were uncontrolled, on
     defaultValue, which React only reads at mount: picking a second post left
     the date, time and account showing the first one's. */
  const [draft, setDraft] = useState<Draft>(() => draftOf(socialPosts[0]));

  const days = weekDays(week);
  const visible = socialPosts.filter(
    (p) =>
      (channel === 'all' || p.channel === channel) && (status === 'all' || p.status === status),
  );
  const post = socialPosts.find((p) => p.id === currentId);
  const account = socialAccounts.find((a) => a.id === draft.channel);
  const engagement = post ? post.likes + post.comments + post.saves : 0;

  const select = (p: SocialPost): void => {
    setCurrentId(p.id);
    setDraft(draftOf(p));
  };
  const edit = (patch: Partial<Draft>): void => setDraft((d) => ({ ...d, ...patch }));

  return (
    <AppFrame
      title="Social planner"
      layout="3"
      center={
        <Segmented
          options={[
            { value: 'all', label: 'All' },
            ...socialAccounts.map((a) => ({ value: a.id, label: a.name, icon: ICONS[a.id] })),
          ]}
          value={channel}
          onChange={setChannel}
          label="Filter by account"
          size="sm"
        />
      }
      toolbar={
        <>
          {/* Arrows and the range stay one cluster so a narrow bar never
              strands an arrow on its own line. */}
          <div className="tg-row tg-row--tight">
            <Button
              size="sm"
              variant="quiet"
              iconOnly
              icon={IconChevronLeft}
              onClick={() => setWeek((w) => w - 1)}
            >
              Previous week
            </Button>
            <span className="tg-tiny tg-nowrap">
              {fmtDate(days[0] ?? '', 'short')} to {fmtDate(days[6] ?? '', 'short')}
            </span>
            <Button
              size="sm"
              variant="quiet"
              iconOnly
              icon={IconChevronRight}
              onClick={() => setWeek((w) => w + 1)}
            >
              Next week
            </Button>
          </div>
          {week !== 0 && (
            <Button size="sm" variant="soft" onClick={() => setWeek(0)}>
              This week
            </Button>
          )}
          <Button
            size="sm"
            variant="accent"
            icon={IconPlus}
            onClick={() => toast('A new post opens in the composer.')}
          >
            New post
          </Button>
        </>
      }
    >
      <Pane label="Accounts" inset>
        <div className="tg-th">
          <h2>Accounts</h2>
        </div>
        <ul className="tg-list tg-list--lined">
          {socialAccounts.map((a) => (
            <li key={a.id}>
              <Thumb icon={ICONS[a.id] ?? IconBrandInstagram} tone="primary" />
              {/* The follower count takes a line under the handle rather than a
                  column beside it: sharing this 220px pane with them cut every
                  handle to about ten characters. */}
              <span className="tg-grow min-w-0">
                <span className="tg-list__name block">{a.name}</span>
                <span className="tg-tiny tg-truncate block">{a.handle}</span>
                <span className="tg-account__stat">
                  <span className="tg-num tg-num--sm">{fmtNumber(a.followers)}</span>
                  <Delta value={a.deltaPct} decimals={1} />
                </span>
              </span>
            </li>
          ))}
        </ul>
        <nav className="tg-nav" aria-label="Post status">
          {STATUSES.map((s) => (
            <button
              key={s.id}
              type="button"
              className={cx('tg-nav__item', status === s.id && 'is-active')}
              onClick={() => setStatus(s.id)}
              aria-current={status === s.id ? 'true' : undefined}
            >
              <span className="tg-nav__label">{s.label}</span>
              <span className="tg-nav__count">
                {s.id === 'all'
                  ? socialPosts.length
                  : socialPosts.filter((p) => p.status === s.id).length}
              </span>
            </button>
          ))}
        </nav>
        <div className="tg-th">
          <h2>This month</h2>
        </div>
        <Dl
          items={[
            { term: 'Reach', detail: fmtNumber(socialSummary.reach) },
            { term: 'Engaged', detail: fmtPercent(socialSummary.engagementPct) },
            { term: 'Queued', detail: fmtNumber(socialSummary.scheduled) },
          ]}
        />
        {/* The bar read as a stray mark under the list while it was on its own:
            it needs to say what it measures and how far along it is. */}
        <div className="tg-stack" style={{ gap: 8 }}>
          <div className="flex justify-between font-bold">
            <span>Against the target</span>
            <span>{fmtPercent(socialSummary.engagementPct)} of 10%</span>
          </div>
          <Track
            value={socialSummary.engagementPct * 10}
            size="thin"
            tone="good"
            label="Engagement against the ten percent target"
          />
        </div>
      </Pane>

      <Pane label="The week">
        <ul className="tg-stack">
          {days.map((day) => {
            const posts = visible.filter((p) => p.date === day);
            const isToday = day === world.today;
            return (
              <li key={day} className="tg-stack" style={{ gap: 8 }}>
                {/* The count sits beside the day it counts. A spacer pushed it
                    to the far edge of the board, where it read as a stray digit
                    hundreds of pixels from its own heading. */}
                <div className="tg-th tg-th--pack">
                  <h2>
                    {fmtWeekday(day)} · {fmtDate(day, 'short')}
                  </h2>
                  {posts.length > 0 && (
                    <span className="tg-tiny">
                      {posts.length} {posts.length === 1 ? 'post' : 'posts'}
                    </span>
                  )}
                  {isToday && (
                    <Chip tone="info" size="sm">
                      Today
                    </Chip>
                  )}
                </div>
                <div className={posts.length > 0 ? 'tg-postgrid' : 'tg-row'}>
                  {posts.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className={cx(
                        'tg-post tg-inset tg-line-slot flex flex-col items-start gap-2 p-3 text-left',
                        p.id === currentId && 'tg-line-2',
                      )}
                      onClick={() => select(p)}
                      aria-current={p.id === currentId ? 'true' : undefined}
                    >
                      <span className="tg-row" style={{ gap: 6 }}>
                        <Thumb
                          icon={categoryIcon(p.asset)}
                          tone={categoryTone(p.asset)}
                          size="md"
                        />
                        <span className="tg-tiny">
                          {p.time} · {KINDS[p.kind]}
                        </span>
                      </span>
                      {/* Two lines, not one cut off: a caption is the only
                          thing on the card that says what the post is. */}
                      <span className="tg-post__caption">{p.caption}</span>
                      <span className="tg-row" style={{ gap: 6 }}>
                        <Chip tone="neutral" size="sm" icon={ICONS[p.channel]}>
                          {socialAccounts.find((a) => a.id === p.channel)?.name}
                        </Chip>
                        <Status value={p.status} size="sm" />
                      </span>
                    </button>
                  ))}
                  {posts.length === 0 && (
                    <Button
                      size="sm"
                      variant="quiet"
                      icon={IconPlus}
                      onClick={() => toast(`A post for ${fmtDate(day)} opens in the composer.`)}
                    >
                      Nothing planned
                    </Button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </Pane>

      <Pane label="Post" inset>
        {post && (
          <>
            <div className="tg-th">
              <h2>{KINDS[post.kind]}</h2>
              <Status value={post.status} size="sm" />
            </div>
            {/* The xl thumb is a full-width 4:3 media block; the account sits
                under it so neither is squeezed on a narrow pane. */}
            <Thumb icon={categoryIcon(post.asset)} tone={categoryTone(post.asset)} size="xl" />
            <div className="min-w-0">
              <b className="tg-truncate block">{account?.name}</b>
              <span className="tg-tiny tg-truncate block">{account?.handle}</span>
            </div>
            <Field label="Caption" htmlFor="sp-caption">
              <Textarea
                id="sp-caption"
                rows={4}
                value={draft.caption}
                onChange={(e) => edit({ caption: e.target.value })}
              />
            </Field>
            <Field label="Account" htmlFor="sp-account">
              <Select
                id="sp-account"
                value={draft.channel}
                onChange={(v) => edit({ channel: v })}
                options={socialAccounts.map((a) => ({ value: a.id, label: a.name }))}
              />
            </Field>
            <div className="tg-fields tg-fields--2">
              <Field label="Date" htmlFor="sp-date">
                <Input
                  id="sp-date"
                  type="date"
                  value={draft.date}
                  onChange={(e) => edit({ date: e.target.value })}
                />
              </Field>
              <Field label="Time" htmlFor="sp-time">
                <Input
                  id="sp-time"
                  type="time"
                  value={draft.time}
                  onChange={(e) => edit({ time: e.target.value })}
                />
              </Field>
            </div>
            {post.status === 'published' ? (
              <>
                <div className="tg-th">
                  <h2>How it did</h2>
                </div>
                <Dl
                  items={[
                    { term: 'Likes', detail: fmtNumber(post.likes) },
                    { term: 'Comments', detail: fmtNumber(post.comments) },
                    { term: 'Saves', detail: fmtNumber(post.saves) },
                    { term: 'Together', detail: <b>{fmtNumber(engagement)}</b> },
                  ]}
                />
              </>
            ) : (
              <p className="tg-tiny">
                Nothing to measure yet. It posts on {fmtDate(draft.date)} at {draft.time}.
              </p>
            )}
            <div className="tg-row">
              <Button
                variant="accent"
                block
                onClick={() =>
                  toast({
                    text:
                      post.status === 'published'
                        ? 'Caption updated.'
                        : `Scheduled for ${fmtDate(draft.date)}.`,
                    tone: 'good',
                  })
                }
              >
                {post.status === 'published' ? 'Save changes' : 'Schedule post'}
              </Button>
            </div>
            <div className="tg-row">
              <Button
                size="sm"
                variant="soft"
                icon={IconCopy}
                onClick={() => toast('Duplicated as a draft.')}
              >
                Duplicate
              </Button>
              <Button
                size="sm"
                variant="quiet"
                icon={IconTrash}
                onClick={() => toast({ text: 'Post deleted.', tone: 'bad' })}
              >
                Delete
              </Button>
            </div>
          </>
        )}
      </Pane>
    </AppFrame>
  );
}
