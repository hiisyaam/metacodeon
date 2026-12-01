import { IconArrowRight, IconDotsVertical } from '@tabler/icons-react';

import { KitNote, KitRow, KitTile } from '@/components/kit/Kit';
import { Stagger } from '@/components/motion/Stagger';
import { PageHead } from '@/components/shell/PageHead';
import { Button, Segmented, Tile, TileHead } from '@/components/ui';
import { useAxis } from '@/hooks/useAxis';
import { set } from '@/lib/theme';

const RADII = [
  { cls: 'rounded-xl', label: 'xl' },
  { cls: 'rounded-lg', label: 'lg' },
  { cls: 'rounded-md', label: 'md' },
  { cls: 'rounded-sm', label: 'sm' },
  { cls: 'rounded-xs', label: 'xs' },
  { cls: 'rounded-pill', label: 'pill' },
];

export default function Tiles(): React.JSX.Element {
  const density = useAxis('density');

  return (
    <>
      <PageHead
        title="Tiles"
        subtitle="The canvas is the brand; everything else is a tile placed on it. No borders and no shadows: color blocks and 2px ink lines do the separating."
      />
      <Stagger className="tg-bento">
        <Tile span={4} tone="butter" title="Butter">
          <div className="tg-num tg-num--kpi">Hero</div>
          <p className="tg-tiny tg-tiny--2 mt-1">
            One per page. The number the page is about, or the thing that is pending.
          </p>
        </Tile>
        <Tile span={4} tone="mint" title="Mint">
          <div className="tg-num tg-num--kpi">Good</div>
          <p className="tg-tiny tg-tiny--2 mt-1">
            Things going well: top products, goals met, healthy stock.
          </p>
        </Tile>
        <Tile span={4} tone="coral" title="Coral">
          <div className="tg-num tg-num--kpi">Urgent</div>
          <p className="tg-tiny tg-tiny--2 mt-1">
            Needs attention today. Text is always ink on coral, never white.
          </p>
        </Tile>
        <Tile span={4} title="Bone">
          <div className="tg-num tg-num--kpi">Plain</div>
          <p className="tg-tiny mt-1">
            The default tile for information. Bone in light mode, ink in dark mode.
          </p>
        </Tile>
        <Tile span={4} tone="green" title="Green">
          <div className="tg-num tg-num--kpi">Chrome</div>
          <p className="tg-tiny tg-tiny--2 mt-1">
            Canvas 2: quick actions and the plan card. Light text on the deeper canvas.
          </p>
        </Tile>
        <Tile span={4} tone="inset" title="Inset">
          <div className="tg-num tg-num--kpi">Nested</div>
          <p className="tg-tiny mt-1">
            Bone 2 for wells inside a tile: inputs, list rows, code, secondary panels.
          </p>
        </Tile>

        <KitTile
          title="Anatomy"
          span={7}
          description="A tile has a 28px radius and 22px padding. Its head is a title in Bricolage with a 'more' link or an action on the right. Inner cards use the 18px radius."
        >
          <div className="tg-kit__demo">
            <div className="tg-tile">
              <TileHead title="Top products" more={{ label: 'All', to: 'products/catalog' }} />
              <div className="tg-inset p-4">
                <div className="tg-lbl">An inset well</div>
                <p className="tg-tiny">Radius md, bone 2, no line.</p>
              </div>
              <div className="tg-line-2 mt-3 rounded-md p-4">
                <div className="tg-lbl">A lined well</div>
                <p className="tg-tiny">The one weight of line the product has: 2px ink.</p>
              </div>
            </div>
          </div>
          <KitRow label="Head actions" className="mt-2">
            <div className="w-full">
              <TileHead
                title="With a button"
                actions={
                  <Button
                    size="sm"
                    variant="soft"
                    iconOnly
                    icon={IconDotsVertical}
                    aria-label="More"
                  />
                }
              />
            </div>
          </KitRow>
          <KitRow label="Head link">
            <div className="w-full">
              <TileHead title="With a link" more={{ label: 'View all', to: 'orders/all' }} />
            </div>
          </KitRow>
        </KitTile>

        <KitTile
          title="Radius scale"
          span={5}
          description="Six stops. Tiles use xl, inner cards lg or md, chips and inputs sm, tags xs, every control the pill."
        >
          <div className="flex flex-wrap gap-3">
            {RADII.map((r) => (
              <div key={r.label} className={`tg-kit__radius ${r.cls}`}>
                {r.label}
              </div>
            ))}
          </div>
          <KitRow label="Density" className="mt-4">
            <Segmented
              label="Density"
              size="sm"
              value={density}
              onChange={(v) => set('density', v)}
              options={[
                { value: 'comfortable', label: 'Comfortable' },
                { value: 'compact', label: 'Compact' },
              ]}
            />
          </KitRow>
          <KitNote>
            Compact drops the tile radius to 20px, the padding to 18px and table rows to 44px. Try
            it: this page re-flows live.
          </KitNote>
        </KitTile>

        <KitTile
          title="Spans"
          span={12}
          description="The bento is a 12-column grid with a 16px gutter. A tile spans 3, 4, 6, 8, 9 or 12 columns and can take two rows. Below 1180px spans double up; below 760px everything stacks."
        >
          <div className="tg-bento">
            <Tile span={3} tone="inset" className="min-h-20">
              <span className="tg-caps">s3</span>
            </Tile>
            <Tile span={3} tone="inset">
              <span className="tg-caps">s3</span>
            </Tile>
            <Tile span={6} tone="inset">
              <span className="tg-caps">s6</span>
            </Tile>
            <Tile span={4} tall tone="inset">
              <span className="tg-caps">s4, two rows</span>
            </Tile>
            <Tile span={8} tone="inset">
              <span className="tg-caps">s8</span>
            </Tile>
            <Tile span={8} tone="inset">
              <span className="tg-caps">s8</span>
            </Tile>
          </div>
        </KitTile>

        <KitTile title="Shape rules" description="The five rules every screen follows.">
          <ol className="tg-list tg-list--lined">
            <li>
              <span className="tg-list__sq">1</span>
              <span className="tg-list__note">
                Tiles are 28px, inner cards 18 to 20px, every control a full pill.
              </span>
            </li>
            <li>
              <span className="tg-list__sq">2</span>
              <span className="tg-list__note">
                No borders, no shadows, no gradients. Depth is a color block.
              </span>
            </li>
            <li>
              <span className="tg-list__sq">3</span>
              <span className="tg-list__note">
                One hero tile in butter per page; coral only for what is urgent.
              </span>
            </li>
            <li>
              <span className="tg-list__sq">4</span>
              <span className="tg-list__note">
                Text on a colored tile is ink. Text on the canvas is bone.
              </span>
            </li>
            <li>
              <span className="tg-list__sq">5</span>
              <span className="tg-list__note">
                Chrome (the island, action bars) never gets an entrance animation.
              </span>
            </li>
          </ol>
          <Button className="mt-4" variant="quiet" iconEnd={IconArrowRight} to="ui/color-scheme">
            See the color schemes
          </Button>
        </KitTile>
      </Stagger>
    </>
  );
}
