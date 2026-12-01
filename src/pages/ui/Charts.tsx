import { Bars, Chart, Line, Ring, Spark } from '@/components/charts';
import { KitNote, KitRow, KitTile } from '@/components/kit/Kit';
import { Stagger } from '@/components/motion/Stagger';
import { PageHead } from '@/components/shell/PageHead';
import { fmtCompact } from '@/lib/format';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];
const VISITORS = [
  1820, 2140, 1980, 2460, 2210, 2890, 3120, 2740, 3010, 3350, 2980, 3620, 3410, 3890,
];
const LAST = [1640, 1720, 1810, 1990, 2050, 2210, 2380, 2300, 2450, 2620, 2580, 2810, 2900, 3050];
const SPARK = [12, 18, 14, 22, 19, 27, 24, 31, 28, 36];
const REVENUE = MONTHS.map((label, i) => ({
  label,
  value: [64, 71, 78, 84, 92, 88, 101, 109, 128][i] ?? 0,
  current: i === MONTHS.length - 1,
}));

const HEAT = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((name, r) => ({
  name,
  data: ['9', '11', '13', '15', '17', '19'].map((x, c) => ({ x, y: ((r * 7 + c * 5) % 13) + 2 })),
}));

const CANDLES = [
  { x: 'Mon', y: [42, 46, 40, 44] },
  { x: 'Tue', y: [44, 49, 43, 48] },
  { x: 'Wed', y: [48, 50, 45, 46] },
  { x: 'Thu', y: [46, 52, 46, 51] },
  { x: 'Fri', y: [51, 55, 50, 54] },
];

const SCATTER = [
  {
    name: 'Orders',
    data: [
      [10, 42],
      [22, 48],
      [31, 40],
      [45, 61],
      [52, 58],
      [64, 72],
      [71, 69],
      [83, 80],
    ],
  },
  {
    name: 'Returns',
    data: [
      [12, 8],
      [28, 11],
      [40, 9],
      [55, 14],
      [68, 12],
      [80, 17],
    ],
  },
];

export default function Charts(): React.JSX.Element {
  return (
    <>
      <PageHead
        title="Charts"
        subtitle="One engine, one palette. The signature set on the left is ApexCharts dressed as Tangram; the catalog below is the same library through one wrapper. Every chart re-themes live and reads its values on hover."
      />
      <Stagger className="tg-bento">
        <KitTile
          title="Line"
          span={6}
          description="The signature line: a 3px stroke that draws in, a soft area under it, a dot on the last point. Compare adds a second, dashed series; hover reads the figures."
        >
          <Line
            data={VISITORS}
            compare={LAST}
            labels={['Aug 23', 'Aug 30', 'Sep 5']}
            height={140}
            label="Visitors, two weeks against the two before"
          />
        </KitTile>

        <KitTile
          title="Bars"
          span={6}
          description="Bars grow from the baseline with the stagger. The latest period is the accent, a past one mixes into the tile, and a marker line splits the two."
        >
          <Bars
            data={REVENUE}
            height={140}
            marker={{ before: 8, leftLabel: 'Actual', rightLabel: 'Sep' }}
            format={(v) => fmtCompact(v * 1000)}
            label="Revenue by month"
          />
        </KitTile>

        <KitTile
          title="Rings and sparks"
          span={12}
          description="Rings sweep once; the center holds the number, as markup, so it can be a styled numeral. Sparks are 96 by 28 pixel lines or bars for a table cell or a KPI corner."
        >
          <KitRow label="Rings">
            <Ring
              value={86}
              label="Fulfilled"
              center={<span className="tg-num tg-num--sm">86%</span>}
            />
            <Ring
              value={62}
              tone="accent"
              label="Goal"
              center={<span className="tg-num tg-num--sm">62%</span>}
            />
            <Ring
              value={31}
              tone="good"
              label="Storage"
              center={<span className="tg-num tg-num--sm">31</span>}
            />
            <Ring
              value={9}
              tone="bad"
              label="Returns"
              center={<span className="tg-num tg-num--sm">9%</span>}
            />
            <Ring value={74} tone="ink" size={64} stroke={9} label="Small ring" />
          </KitRow>
          <KitRow label="Sparks">
            <Spark data={SPARK} label="Orders, ten days" />
            <Spark data={SPARK} color={2} label="Orders, ten days, chart 2" />
            <Spark data={[...SPARK].reverse()} color={4} label="Returns, ten days" />
            <Spark data={SPARK} bars label="Orders as bars" />
            <Spark data={SPARK} bars color={3} width={140} height={36} label="Wider bars" />
          </KitRow>
        </KitTile>

        <KitTile
          title="Area"
          span={6}
          description="Apex area with the product's curve and the grid in bone 3."
        >
          <Chart
            type="area"
            series={[
              { name: 'Sessions', data: VISITORS },
              { name: 'Last period', data: LAST },
            ]}
            height={220}
            legend
            label="Sessions by day"
          />
        </KitTile>
        <KitTile title="Line" span={6} description="Two series, straight segments, no area.">
          <Chart
            type="line"
            curve="straight"
            series={[
              { name: 'Orders', data: SPARK },
              { name: 'Refunds', data: SPARK.map((v) => Math.round(v / 4)) },
            ]}
            height={220}
            legend
            label="Orders and refunds"
          />
        </KitTile>

        <KitTile
          title="Column"
          span={4}
          description="Stacked columns for parts of a whole per period."
        >
          <Chart
            type="column"
            stacked
            series={[
              { name: 'Online', data: [42, 51, 47, 58, 62, 71, 66] },
              { name: 'Instagram', data: [12, 14, 19, 17, 22, 26, 24] },
              { name: 'Studio', data: [6, 8, 5, 9, 7, 11, 9] },
            ]}
            categories={DAYS}
            height={220}
            legend
            label="Orders by channel"
          />
        </KitTile>
        <KitTile title="Bar" span={4} description="Horizontal bars with a value label at the end.">
          <Chart
            type="bar"
            horizontal
            values
            series={[{ name: 'Units', data: [412, 388, 301, 256, 168] }]}
            categories={['Tote', 'Mug set', 'Notebook', 'Candles', 'Throw']}
            height={220}
            label="Top products by units"
          />
        </KitTile>
        <KitTile title="Donut" span={4} description="A donut with the total in the center.">
          <Chart
            type="donut"
            series={[54, 22, 14, 10]}
            labels={['Online', 'Instagram', 'Studio', 'Wholesale']}
            height={220}
            centerLabel="Orders"
            centerValue="2.4k"
            legend
            label="Orders by channel, share"
          />
        </KitTile>

        <KitTile
          title="Pie"
          span={4}
          description="A pie when the parts matter more than the total."
        >
          <Chart
            type="pie"
            series={[38, 27, 19, 16]}
            labels={['US', 'Canada', 'EU', 'Other']}
            height={220}
            legend
            label="Customers by region"
          />
        </KitTile>
        <KitTile
          title="Radial bar"
          span={4}
          description="Several goals at once, each ring a series."
        >
          <Chart
            type="radialBar"
            series={[86, 62, 31]}
            labels={['Fulfilled', 'Goal', 'Storage']}
            height={220}
            track
            label="Three goals"
          />
        </KitTile>
        <KitTile title="Polar area" span={4} description="Categories as wedges by radius.">
          <Chart
            type="polarArea"
            series={[14, 23, 21, 17, 15, 10]}
            labels={['Bags', 'Kitchen', 'Stationery', 'Home', 'Textiles', 'Bath']}
            height={220}
            legend
            label="Revenue by category"
          />
        </KitTile>

        <KitTile
          title="Heatmap"
          span={6}
          description="Busiest hours: five weekdays by six hours. The scale runs from bone 2 to the primary."
        >
          <Chart type="heatmap" series={HEAT} height={220} label="Orders by weekday and hour" />
        </KitTile>
        <KitTile title="Radar" span={6} description="Score profiles, one series per campaign.">
          <Chart
            type="radar"
            series={[
              { name: 'Autumn', data: [80, 65, 72, 90, 58] },
              { name: 'Referral', data: [55, 78, 60, 62, 84] },
            ]}
            categories={['Reach', 'Clicks', 'Orders', 'Revenue', 'Repeat']}
            height={220}
            legend
            label="Campaign profiles"
          />
        </KitTile>

        <KitTile title="Treemap" span={4} description="Share of revenue by category.">
          <Chart
            type="treemap"
            series={[
              {
                data: [
                  { x: 'Kitchen', y: 38 },
                  { x: 'Textiles', y: 24 },
                  { x: 'Bags', y: 17 },
                  { x: 'Home', y: 12 },
                  { x: 'Stationery', y: 6 },
                  { x: 'Bath', y: 3 },
                ],
              },
            ]}
            height={220}
            label="Revenue share by category"
          />
        </KitTile>
        <KitTile
          title="Candlestick"
          span={4}
          description="Open, high, low and close for a price series."
        >
          <Chart
            type="candlestick"
            series={[{ data: CANDLES }]}
            height={220}
            label="Average order value, one week"
          />
        </KitTile>
        <KitTile title="Scatter" span={4} description="Two measures, one dot per row.">
          <Chart
            type="scatter"
            series={SCATTER}
            height={220}
            legend
            label="Orders against returns"
          />
        </KitTile>

        <KitTile title="Rules" span={12}>
          <ul className="tg-list tg-list--lined">
            <li>
              <span className="tg-list__note">
                Colors are chart 1 to 6, read from computed style at mount and again on every theme
                change.
              </span>
            </li>
            <li>
              <span className="tg-list__note">
                The lead series is a 3px stroke. Fonts are the body face with tabular figures, and
                the hover chip is the same flat ink card as a toast.
              </span>
            </li>
            <li>
              <span className="tg-list__note">
                The library loads lazily on the first chart a route draws, so the initial bundle
                never carries it. A chart that cannot draw says so in the console.
              </span>
            </li>
            <li>
              <span className="tg-list__note">
                Every chart has an accessible label. Under reduced motion nothing draws, grows or
                sweeps.
              </span>
            </li>
          </ul>
          <KitNote className="mt-3">
            The dashboards use the signature set; the reports and analytics pages use the wrapper.
            The signature four draw on a bare plot and lay their axis labels out as markup, which is
            what keeps a 150-pixel tile all data.
          </KitNote>
        </KitTile>
      </Stagger>
    </>
  );
}
