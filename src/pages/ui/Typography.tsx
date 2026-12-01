import { KitNote, KitRow, KitTile } from '@/components/kit/Kit';
import { CountUp } from '@/components/motion/CountUp';
import { Stagger } from '@/components/motion/Stagger';
import { PageHead } from '@/components/shell/PageHead';
import { fmtMoney, fmtNumber } from '@/lib/format';

const NUMERALS = [
  { cls: 'tg-num tg-num--hero', label: 'Hero numeral', size: '76 / 800' },
  { cls: 'tg-num tg-num--kpi', label: 'KPI numeral', size: '44 / 800' },
  { cls: 'tg-num tg-num--md', label: 'Tile numeral', size: '28 / 800' },
  { cls: 'tg-num tg-num--sm', label: 'Row numeral', size: '22 / 800' },
];

const TITLES = [
  {
    cls: 'tg-disp tg-title tg-title--2xl',
    label: 'Page title',
    size: '28 / 800',
    text: 'Your week at a glance.',
  },
  {
    cls: 'tg-disp tg-title tg-title--xl',
    label: 'Section title',
    size: '22 / 800',
    text: 'Revenue this month',
  },
  { cls: 'tg-title', label: 'Tile title', size: '18 / 700', text: 'Top products' },
];

const BODY = [
  {
    cls: 'text-base',
    label: 'Body',
    size: '14 / 400',
    text: 'Figtree does the reading: labels, table cells, body copy at 14px, 600 for anything you can click.',
  },
  {
    cls: 'text-base font-semibold',
    label: 'Body, strong',
    size: '14 / 600',
    text: 'Anything you can click is 600.',
  },
  { cls: 'tg-lbl', label: 'Label', size: '13 / 600', text: 'Field labels and list names' },
  {
    cls: 'tg-tiny',
    label: 'Tiny',
    size: '12 / 500',
    text: 'Meta text under a number, timestamps, hints',
  },
  { cls: 'tg-caps', label: 'Caps', size: '11 / 700', text: 'Column headers and eyebrows' },
  {
    cls: 'tg-mono text-sm',
    label: 'Mono',
    size: '13 / 500',
    text: 'SKU-0421 · #90210 · sk_live_4f2',
  },
];

const COLUMNS = [1284.5, 96, 12840.25, 7.5, 188.5];

export default function Typography(): React.JSX.Element {
  return (
    <>
      <PageHead
        title="Typography"
        subtitle="Bricolage Grotesque carries the numbers and the titles. Figtree does the reading at 14px. Numerals are tabular everywhere a column can form."
      />
      <Stagger className="tg-bento">
        <KitTile
          title="Numerals"
          span={7}
          description="Bricolage Grotesque at 800 with optical sizing on and a tight track. Big numbers are the product's picture; they tick up once on mount."
        >
          {NUMERALS.map((n) => (
            <div key={n.label} className="tg-kit__type">
              <span>{n.label}</span>
              <span className={`tg-kit__specimen ${n.cls}`}>
                <CountUp value={128400} format={fmtMoney} />
              </span>
              <span>{n.size}</span>
            </div>
          ))}
        </KitTile>

        <KitTile
          title="Pairing"
          span={5}
          description="Two families, loaded once from Google Fonts with the weights the product uses and nothing else."
        >
          <KitRow label="Display" stack>
            <span className="tg-disp text-3xl font-extrabold">Bricolage Grotesque</span>
            <span className="tg-tiny">
              700 and 800, optical sizes 12 to 96, letter-spacing to -0.045em on numerals.
            </span>
          </KitRow>
          <KitRow label="Body" stack>
            <span className="text-xl font-medium">Figtree</span>
            <span className="tg-tiny">
              400, 500, 600 and 700 at 14px. Line height 1.5 for copy, 1.25 for labels.
            </span>
          </KitRow>
          <KitRow label="Weights">
            <span className="font-normal">400</span>
            <span className="font-medium">500</span>
            <span className="font-semibold">600</span>
            <span className="font-bold">700</span>
            <span className="tg-disp font-extrabold">800</span>
          </KitRow>
        </KitTile>

        <KitTile
          title="Titles"
          span={7}
          description="Titles use the display face too, one step tighter than the body, balanced across two lines at most."
        >
          {TITLES.map((t) => (
            <div key={t.label} className="tg-kit__type">
              <span>{t.label}</span>
              <span className={`tg-kit__specimen ${t.cls}`}>{t.text}</span>
              <span>{t.size}</span>
            </div>
          ))}
        </KitTile>

        <KitTile
          title="Tabular figures"
          span={5}
          description="Every numeral column lines up because the figures are tabular. Currency keeps two decimals; counts keep none."
        >
          <div className="tg-inset p-4">
            <table className="w-full">
              <tbody>
                {COLUMNS.map((n) => (
                  <tr key={n}>
                    <td className="tg-tabular py-1 text-right">{fmtMoney(n)}</td>
                    <td className="tg-tabular py-1 text-right">{fmtNumber(Math.round(n * 10))}</td>
                    <td className="tg-mono py-1 text-right">{n.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </KitTile>

        <KitTile
          title="Body and small text"
          span={12}
          description="Five sizes below the titles. Tiny and caps are for meta text; they never carry the main message of a tile."
        >
          {BODY.map((b) => (
            <div key={b.label} className="tg-kit__type">
              <span>{b.label}</span>
              <span className={`tg-kit__specimen ${b.cls}`}>{b.text}</span>
              <span>{b.size}</span>
            </div>
          ))}
          <KitNote className="mt-4">
            Compact density keeps 14px body text. It tightens spacing and radii, not the type. The
            user rejected 13px.
          </KitNote>
        </KitTile>
      </Stagger>
    </>
  );
}
