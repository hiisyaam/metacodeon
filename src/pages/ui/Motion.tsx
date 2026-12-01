import { IconRefresh } from '@tabler/icons-react';
import { useState } from 'react';

import { Bars, Line, Ring, Spark } from '@/components/charts';
import { KitNote, KitRow, KitTile } from '@/components/kit/Kit';
import { CountUp } from '@/components/motion/CountUp';
import { Draw } from '@/components/motion/Draw';
import { Stagger } from '@/components/motion/Stagger';
import { PageHead } from '@/components/shell/PageHead';
import { Button, Dl, Segmented, Tile, Track } from '@/components/ui';
import { useAxis } from '@/hooks/useAxis';
import { fmtCompact, fmtMoney } from '@/lib/format';
import { set } from '@/lib/theme';

const TOKENS = [
  { term: 'Stagger', detail: '50ms between tiles, capped at 14 steps' },
  { term: 'Rise', detail: '650ms, 16px up, from scale .98' },
  { term: 'Hover', detail: '350ms on buttons and controls' },
  { term: 'Fill and grow', detail: '900ms with the glide curve' },
  { term: 'Draw', detail: '1.2s along the path' },
  { term: 'Sweep', detail: '1100ms around the ring' },
  { term: 'Count', detail: '1100ms, eased, once on mount' },
  { term: 'Feedback', detail: '120ms for presses, 260ms for menus' },
];

const SERIES = [12, 19, 15, 24, 21, 30, 27, 35, 31, 40];
const BARS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((label, i) => ({
  label,
  value: [40, 55, 48, 70, 64, 90, 82][i] ?? 0,
  current: i === 6,
}));

export default function Motion(): React.JSX.Element {
  const [run, setRun] = useState(0);
  const motion = useAxis('motion');
  const replay = (): void => setRun((r) => r + 1);

  return (
    <>
      <PageHead
        title="Motion"
        subtitle="Tiles rise in with a stagger, bars grow, lines draw, rings sweep and numerals tick up once. All of it sits behind reduced motion; none of it touches sticky chrome."
        actions={
          <Button variant="accent" icon={IconRefresh} onClick={replay}>
            Replay
          </Button>
        }
      />
      <Stagger className="tg-bento">
        <KitTile
          title="Preference"
          span={12}
          description="The product honors the OS setting and offers its own switch. Reduced means every entrance, draw and count completes on the first frame, and hover scale is off."
        >
          <KitRow label="Motion">
            <Segmented
              label="Motion"
              size="sm"
              value={motion}
              onChange={(v) => set('motion', v)}
              options={[
                { value: 'full', label: 'Full' },
                { value: 'reduced', label: 'Reduced' },
              ]}
            />
            <Button size="sm" variant="soft" icon={IconRefresh} onClick={replay}>
              Replay everything
            </Button>
          </KitRow>
        </KitTile>

        <KitTile
          title="Rise"
          span={6}
          description="Every tile on a page rises in order. Index times 50ms is the delay; the fourteenth and later tiles share one delay so long pages do not wait."
        >
          <Stagger key={`rise-${run}`} className="grid grid-cols-3 gap-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <Tile
                key={n}
                tone={n === 1 ? 'butter' : n === 4 ? 'mint' : 'inset'}

                className="min-h-20 p-4"
              >
                <span className="tg-num tg-num--md">{n}</span>
              </Tile>
            ))}
          </Stagger>
        </KitTile>

        <KitTile
          title="Count"
          span={6}
          description="A numeral ticks from zero to its value once, then stays. The format function keeps the currency and the thousands separators while it runs."
        >
          <div key={`count-${run}`} className="flex flex-wrap items-baseline gap-6">
            <span className="tg-num tg-num--hero">
              <CountUp value={128400} format={fmtMoney} />
            </span>
            <span className="tg-num tg-num--kpi">
              <CountUp value={2418} />
            </span>
            <span className="tg-num tg-num--md">
              <CountUp value={84200} format={fmtCompact} />
            </span>
            <span className="tg-num tg-num--md">
              <CountUp value={86} suffix="%" />
            </span>
          </div>
        </KitTile>

        <KitTile
          title="Draw"
          span={6}
          description="A path draws from start to end with a dash offset. Any SVG path can use it; the charts run the same gesture on the library’s own clock."
        >
          <div key={`draw-${run}`} className="flex flex-col gap-4">
            <Line data={SERIES} height={110} label="A line that draws" />
            <svg viewBox="0 0 320 60" className="h-16 w-full" aria-label="A drawn signature path">
              <Draw
                d="M8 46 C 40 6, 70 6, 96 40 S 150 60, 176 30 S 230 -4, 256 30 S 300 56, 312 20"
                className="stroke-primary"
                fill="none"
                strokeWidth={3}
                strokeLinecap="round"
              />
            </svg>
            <div className="flex gap-4">
              <Spark data={SERIES} label="A spark" />
              <Spark data={SERIES} bars label="A bar spark" color={2} />
            </div>
          </div>
        </KitTile>

        <KitTile
          title="Grow, fill and sweep"
          span={6}
          description="Bars grow from the baseline, tracks fill from the start, rings sweep clockwise. All three use the glide curve so they land softly."
        >
          <div key={`grow-${run}`} className="flex flex-col gap-4">
            <Bars data={BARS} height={110} label="Bars that grow" />
            <Track value={72} label="A track that fills" />
            <Track value={45} tone="accent" size="fat" label="A fat track" />
            <div className="flex gap-4">
              <Ring
                value={86}
                label="A ring that sweeps"
                center={<span className="tg-num tg-num--sm">86%</span>}
              />
              <Ring
                value={34}
                tone="bad"
                label="A coral ring"
                center={<span className="tg-num tg-num--sm">34%</span>}
              />
            </div>
          </div>
        </KitTile>

        <KitTile
          title="Hover"
          span={6}
          description="A button lifts 1px and darkens with a 350ms ease. Tiles stay put: they never scale or cast a shadow under the cursor."
        >
          <KitRow label="Buttons">
            <Button variant="primary">Lifts</Button>
            <Button variant="accent">Lifts</Button>
            <Button variant="soft">Lifts</Button>
          </KitRow>
        </KitTile>

        <KitTile
          title="Tokens"
          span={6}
          description="Durations and curves live in one token file, so a change there changes every page."
        >
          <Dl items={TOKENS} />
          <KitNote className="mt-3">
            The island, the page header on mobile, action bars and toasts are chrome: they never get
            an entrance. A check script fails the build if one does.
          </KitNote>
        </KitTile>
      </Stagger>
    </>
  );
}
