import { IconCalendar, IconDownload } from '@tabler/icons-react';

import { Chart } from '@/components/charts';
import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { PageHead } from '@/components/shell/PageHead';
import { Button, type Column, Table, Tile, Track } from '@/components/ui';
import { analytics } from '@/data/demo';
import { fmtCompact, fmtNumber, fmtPercent } from '@/lib/format';
import { toast } from '@/lib/toast';

const t = analytics.traffic;
type Landing = (typeof t.landing)[number];

const LANDING_COLUMNS: Column<Landing>[] = [
  {
    key: 'path',
    header: 'Landing page',
    kind: 'strong',
    cell: (l) => <span className="tg-mono">{l.path}</span>,
  },
  { key: 'sessions', header: 'Sessions', kind: 'num', cell: (l) => fmtNumber(l.sessions) },
  { key: 'bouncePct', header: 'Bounce', kind: 'num', cell: (l) => fmtPercent(l.bouncePct, 0) },
  {
    key: 'conversionPct',
    header: 'Conversion',
    kind: 'num',
    cell: (l) => fmtPercent(l.conversionPct),
  },
];

function minutes(sec: number): string {
  return `${Math.floor(sec / 60)}m ${String(sec % 60).padStart(2, '0')}s`;
}

export default function Traffic(): React.JSX.Element {
  const days = t.daily.map((_, i) => `D${i + 1}`);
  return (
    <>
      <PageHead
        title="Traffic"
        subtitle="Sessions, where they come from and where they land, over the last 30 days."
        actions={
          <>
            <Button variant="ghost" icon={IconCalendar}>
              Last 30 days
            </Button>
            <Button
              icon={IconDownload}
              onClick={() => toast({ text: 'Traffic export started.', tone: 'good' })}
            >
              Export
            </Button>
          </>
        }
      />
      <Stagger className="tg-bento">
        <Kpi
          label="Sessions"
          value={t.sessions}
          format={fmtCompact}
          delta={t.deltaPct}
          tone="butter"
          foot="Last 30 days"
        />
        <Kpi label="Bounce rate" value={t.bounceRatePct} suffix="%" foot="Lower is better" />
        <Kpi label="Session length" value={t.avgSessionSec} format={minutes} foot="Average" />
        <Kpi label="Pages a session" value={t.pagesPerSession} foot="Average" />

        <Tile span={8} title="Sessions by day">
          <Chart
            type="area"
            series={[{ name: 'Sessions', data: t.daily }]}
            categories={days}
            height={260}
            label="Sessions by day, last 30 days"
          />
        </Tile>
        <Tile span={4} title="Sources">
          <ul className="tg-list">
            {t.sources.map((s) => (
              <li key={s.name}>
                <span className="tg-list__name">{s.name}</span>
                <span className="tg-list__bar">
                  <Track
                    value={s.pct}
                    size="thin"
                    tone="ink"
                    label={`${s.name}, ${s.pct}% of sessions`}
                  />
                </span>
                <span className="tg-list__num">{s.pct}%</span>
              </li>
            ))}
          </ul>
        </Tile>

        <Tile span={6} title="Landing pages">
          <Table<Landing>
            columns={LANDING_COLUMNS}
            rows={t.landing}
            rowKey={(l) => l.path}
            caption="Top landing pages"
          />
        </Tile>
        <Tile span={3} title="Devices">
          <Chart
            type="donut"
            series={t.devices.map((d) => d.pct)}
            labels={t.devices.map((d) => d.name)}
            height={220}
            legend
            label="Sessions by device"
          />
        </Tile>
        <Tile span={3} title="Countries">
          <ul className="tg-list tg-list--lined">
            {t.countries.map((c) => (
              <li key={c.name}>
                <span className="tg-list__name">{c.name}</span>
                <span className="tg-list__num">{c.pct}%</span>
              </li>
            ))}
          </ul>
        </Tile>
      </Stagger>
    </>
  );
}
