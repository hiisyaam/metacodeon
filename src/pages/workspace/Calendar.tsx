import { IconChevronLeft, IconChevronRight, IconPlus } from '@tabler/icons-react';
import { useState } from 'react';

import { AppFrame, Pane } from '@/components/patterns/AppFrame';
import { Button, Chip, Dl, Field, Input, MiniCalendar, Select, Segmented } from '@/components/ui';
import { type CalendarEvent, calendarEvents, world } from '@/data/demo';
import { cx } from '@/lib/cx';
import { fmtDate, fmtWeekday } from '@/lib/format';
import { toast } from '@/lib/toast';

const KINDS = [...new Set(calendarEvents.map((e) => e.kind))];
const VIEWS = [
  { value: 'month', label: 'Month' },
  { value: 'agenda', label: 'Agenda' },
];
const DAY_NAMES = ['1', '2', '3', '4', '5', '6', '7'];

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

/** Cells for a month grid, Monday first, with the leading and trailing days. */
function monthCells(month: string): { iso: string; inMonth: boolean }[] {
  const [y, m] = month.split('-').map(Number) as [number, number];
  const first = new Date(y, m - 1, 1);
  const lead = (first.getDay() + 6) % 7;
  const start = new Date(y, m - 1, 1 - lead);
  return Array.from({ length: 42 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return {
      iso: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`,
      inMonth: d.getMonth() === m - 1,
    };
  });
}

function shiftMonth(month: string, by: number): string {
  const [y, m] = month.split('-').map(Number) as [number, number];
  const d = new Date(y, m - 1 + by, 1);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
}

const TONE: Record<CalendarEvent['tone'], 'bad' | 'warn' | 'good' | 'info'> = {
  bad: 'bad',
  warn: 'warn',
  good: 'good',
  primary: 'info',
};

export default function Calendar(): React.JSX.Element {
  const [month, setMonth] = useState(world.today.slice(0, 7));
  const [selected, setSelected] = useState(world.today);
  const [view, setView] = useState('month');
  const [kind, setKind] = useState('');

  const shown = kind ? calendarEvents.filter((e) => e.kind === kind) : calendarEvents;
  const cells = monthCells(month);
  const forDay = (iso: string): CalendarEvent[] => shown.filter((e) => e.date === iso);
  const dayEvents = forDay(selected);
  const upcoming = [...shown]
    .filter((e) => e.date >= world.today)
    .sort((a, b) => (a.date === b.date ? a.time.localeCompare(b.time) : a.date < b.date ? -1 : 1))
    .slice(0, 6);
  const monthLabel = fmtDate(`${month}-01`, 'long').replace(/\d+,?\s*/, '');

  return (
    <AppFrame
      title="Calendar"
      layout="3b"
      center={<Segmented options={VIEWS} value={view} onChange={setView} label="View" size="sm" />}
      toolbar={
        <>
          {/* The two arrows and the month stay one cluster, so a narrow bar
              wraps the whole stepper rather than stranding an arrow. */}
          <div className="tg-row tg-row--tight">
            <Button
              size="sm"
              variant="quiet"
              iconOnly
              icon={IconChevronLeft}
              onClick={() => setMonth((m) => shiftMonth(m, -1))}
            >
              Previous month
            </Button>
            <span className="tg-tiny tg-nowrap">{monthLabel}</span>
            <Button
              size="sm"
              variant="quiet"
              iconOnly
              icon={IconChevronRight}
              onClick={() => setMonth((m) => shiftMonth(m, 1))}
            >
              Next month
            </Button>
          </div>
          <Button
            size="sm"
            variant="soft"
            onClick={() => {
              setMonth(world.today.slice(0, 7));
              setSelected(world.today);
            }}
          >
            Today
          </Button>
          <Button
            size="sm"
            variant="accent"
            icon={IconPlus}
            onClick={() => toast(`A new event on ${fmtDate(selected)} opens here.`)}
          >
            New event
          </Button>
        </>
      }
    >
      <Pane label="Months and filters" inset>
        <MiniCalendar
          month={month}
          today={world.today}
          selected={selected}
          onPick={setSelected}
          onPrev={() => setMonth((m) => shiftMonth(m, -1))}
          onNext={() => setMonth((m) => shiftMonth(m, 1))}
          events={Object.fromEntries(
            shown
              .filter((e) => e.date.startsWith(month))
              .map((e) => [Number(e.date.slice(8)), e.tone === 'bad' ? 'bad' : 'warn'] as const),
          )}
        />
        <Field label="Show" htmlFor="cal-kind">
          <Select
            id="cal-kind"
            value={kind}
            onChange={setKind}
            placeholder="Everything"
            options={KINDS.map((k) => ({ value: k, label: k }))}
          />
        </Field>
        <div className="tg-th">
          <h2>Up next</h2>
        </div>
        <ul className="tg-list tg-list--lined">
          {upcoming.map((e) => (
            <li key={e.id}>
              <button
                type="button"
                className="tg-grow min-w-0 text-left"
                onClick={() => {
                  setSelected(e.date);
                  setMonth(e.date.slice(0, 7));
                }}
              >
                <span className="tg-list__name tg-truncate block">{e.title}</span>
                <span className="tg-tiny">
                  {fmtDate(e.date, 'short')} · {e.time}
                </span>
              </button>
              <Chip tone={TONE[e.tone]} size="sm">
                {e.kind}
              </Chip>
            </li>
          ))}
        </ul>
      </Pane>

      <Pane label={view === 'month' ? 'Month' : 'Agenda'}>
        {view === 'month' ? (
          <>
            <div className="tg-month">
              {DAY_NAMES.map((n, i) => (
                <span key={n} className="tg-tiny text-center" aria-hidden="true">
                  {fmtWeekday(cells[i]?.iso ?? world.today)}
                </span>
              ))}
              {cells.map((c) => {
                const evs = forDay(c.iso);
                const isToday = c.iso === world.today;
                return (
                  <button
                    key={c.iso}
                    type="button"
                    className={cx(
                      'tg-month__day tg-inset tg-line-slot',
                      !c.inMonth && 'is-out',
                      c.iso === selected && 'tg-line-2',
                    )}
                    onClick={() => setSelected(c.iso)}
                    aria-current={isToday ? 'date' : undefined}
                    aria-label={`${fmtDate(c.iso)}, ${evs.length} events`}
                  >
                    <span className={cx('tg-tiny', isToday && 'tg-month__today')}>
                      {Number(c.iso.slice(8))}
                    </span>
                    {evs.slice(0, 2).map((e) => (
                      <Chip key={e.id} tone={TONE[e.tone]} size="sm" className="max-w-full">
                        <span className="tg-truncate">{e.title}</span>
                      </Chip>
                    ))}
                    {evs.length > 2 && (
                      <span className="tg-tiny tg-month__more">{evs.length - 2} more</span>
                    )}
                    {/* The same day in tone bars, for a cell too narrow to hold
                        a title. The count is already in the label above. */}
                    {evs.length > 0 && (
                      <span className="tg-month__marks" aria-hidden="true">
                        {evs.slice(0, 3).map((e) => (
                          <span
                            key={e.id}
                            className={cx('tg-month__mark', `tg-month__mark--${TONE[e.tone]}`)}
                          />
                        ))}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <p className="tg-tiny">
              Click a day to see everything on it. Restocks, campaigns and studio jobs all land
              here.
            </p>
          </>
        ) : (
          <ul className="tg-list tg-list--lined">
            {[...shown]
              .sort((a, b) =>
                a.date === b.date ? a.time.localeCompare(b.time) : a.date < b.date ? -1 : 1,
              )
              .map((e) => (
                <li key={e.id}>
                  <span className="tg-events__t">{fmtDate(e.date, 'short')}</span>
                  <span className="tg-grow min-w-0">
                    <span className="tg-list__name tg-truncate block">{e.title}</span>
                    <span className="tg-tiny">
                      {fmtWeekday(e.date, 'long')} at {e.time}
                    </span>
                  </span>
                  <Chip tone={TONE[e.tone]} size="sm">
                    {e.kind}
                  </Chip>
                </li>
              ))}
          </ul>
        )}
      </Pane>

      <Pane label="The day" inset>
        <div className="tg-th">
          <h2>{fmtDate(selected, 'weekday')}</h2>
        </div>
        {dayEvents.length > 0 ? (
          <ul className="tg-list tg-events">
            {dayEvents.map((e) => (
              <li key={e.id}>
                <span className="tg-events__t">{e.time}</span>
                <span
                  className={cx(
                    'tg-events__k',
                    e.tone === 'warn' && 'tg-events__k--warn',
                    e.tone === 'primary' && 'tg-events__k--primary',
                    e.tone === 'good' && 'tg-events__k--good',
                  )}
                  aria-hidden="true"
                />
                <span>
                  <b>{e.title}</b>
                  <span className="tg-tiny block">{e.kind}</span>
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="tg-tiny">Nothing booked. A good day to make something.</p>
        )}
        <div className="tg-th">
          <h2>Add to this day</h2>
        </div>
        <Field label="What is it" htmlFor="cal-title">
          <Input id="cal-title" placeholder="Name the event" />
        </Field>
        <div className="tg-fields tg-fields--2">
          <Field label="Time" htmlFor="cal-time">
            <Input id="cal-time" type="time" defaultValue="09:00" />
          </Field>
          <Field label="Kind" htmlFor="cal-newkind">
            <Select
              id="cal-newkind"
              defaultValue={KINDS[0]}
              options={KINDS.map((k) => ({ value: k, label: k }))}
            />
          </Field>
        </div>
        <Button
          variant="accent"
          block
          onClick={() => toast({ text: `Added to ${fmtDate(selected)}.`, tone: 'good' })}
        >
          Add event
        </Button>
        <Dl
          items={[
            { term: 'On this day', detail: dayEvents.length },
            { term: 'This month', detail: shown.filter((e) => e.date.startsWith(month)).length },
            { term: 'Everything', detail: calendarEvents.length },
          ]}
        />
        <Button variant="quiet" block onClick={() => toast('Events also show on the overview.')}>
          How this works
        </Button>
      </Pane>
    </AppFrame>
  );
}
