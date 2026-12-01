import { IconMoon, IconSun, IconSunMoon } from '@tabler/icons-react';

import { KitNote, KitRow, KitTile, Swatch } from '@/components/kit/Kit';
import { Stagger } from '@/components/motion/Stagger';
import { PageHead } from '@/components/shell/PageHead';
import { Button, Segmented, Tile } from '@/components/ui';
import { useAxis } from '@/hooks/useAxis';
import { REGISTRY, set } from '@/lib/theme';

const SCHEMES = [
  { id: 'green', name: 'Green', note: 'The brand. Bone tiles, butter, mint and coral.' },
  { id: 'cocoa', name: 'Cocoa', note: 'Warm brown and cream, with honey and terracotta.' },
  { id: 'navy', name: 'Navy', note: 'Cool blue and paper, with gold, aqua and rose.' },
  { id: 'plum', name: 'Plum', note: 'Purple and lilac, with amber, jade and raspberry.' },
  { id: 'calm', name: 'Calm', note: 'Bone on bone. The canvas rests, green signals.' },
];

const ROLES: { group: string; tokens: { name: string; token: string }[] }[] = [
  {
    group: 'Canvas',
    tokens: [
      { name: 'bg', token: 'bg' },
      { name: 'bg 2', token: 'bg-2' },
      { name: 'on bg', token: 'on-bg' },
      { name: 'on bg 2', token: 'on-bg-2' },
    ],
  },
  {
    group: 'Tiles',
    tokens: [
      { name: 'surface', token: 'surface' },
      { name: 'surface 2', token: 'surface-2' },
      { name: 'inset', token: 'inset' },
      { name: 'line', token: 'line' },
    ],
  },
  {
    group: 'Ink',
    tokens: [
      { name: 'ink', token: 'ink' },
      { name: 'ink 2', token: 'ink-2' },
      { name: 'ink 3', token: 'ink-3' },
      { name: 'focus', token: 'focus' },
    ],
  },
  {
    group: 'Signals',
    tokens: [
      { name: 'primary', token: 'primary' },
      { name: 'accent', token: 'accent' },
      { name: 'good', token: 'good' },
      { name: 'good mark', token: 'good-mark' },
      { name: 'warn', token: 'warn' },
      { name: 'bad', token: 'bad' },
      { name: 'info', token: 'info' },
    ],
  },
  {
    group: 'Charts',
    tokens: [
      { name: 'chart 1', token: 'chart-1' },
      { name: 'chart 2', token: 'chart-2' },
      { name: 'chart 3', token: 'chart-3' },
      { name: 'chart 4', token: 'chart-4' },
      { name: 'chart 5', token: 'chart-5' },
      { name: 'chart 6', token: 'chart-6' },
    ],
  },
];

export default function ColorScheme(): React.JSX.Element {
  const scheme = useAxis('scheme');
  const mode = useAxis('mode');

  return (
    <>
      <PageHead
        title="Color scheme"
        subtitle="Five schemes and two modes, switched by one attribute on the root. A scheme re-colors the whole palette, the colored tiles included."
      />
      <Stagger className="tg-bento">
        <KitTile
          title="Schemes"
          span={8}
          description="Green is the brand and the default. Each scheme is thirteen tones — a deep pair, a light tone, three tints, three shades and four mutes — plus five signals of its own, and every role is built from them, so the canvas, the tiles, the ink, the primary, the charts and the colored tiles all move together. Calm swaps the canvas for bone and keeps green's palette."
        >
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {SCHEMES.map((p) => (
              <button
                key={p.id}
                type="button"
                className="tg-kit__preset"
                data-tg-scheme={p.id}
                aria-pressed={scheme === p.id}
                onClick={() => set('scheme', p.id)}
              >
                <span className="tg-kit__mini" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                <b>{p.name}</b>
                <small>{p.note}</small>
              </button>
            ))}
          </div>
          <KitNote className="mt-4">
            The choice persists under a tg: key and restores before first paint, so there is no
            flash on reload.
          </KitNote>
        </KitTile>

        <KitTile
          title="Mode"
          span={4}
          description="Light keeps the scheme's light tiles on the canvas. Dark keeps the canvas and turns the tiles into the scheme's ink with light text. System follows the OS."
        >
          <Segmented
            block
            label="Mode"
            value={mode}
            onChange={(v) => set('mode', v)}
            options={[
              { value: 'light', label: 'Light', icon: IconSun },
              { value: 'dark', label: 'Dark', icon: IconMoon },
              { value: 'system', label: 'System', icon: IconSunMoon },
            ]}
          />
          <KitRow label="Reset" className="mt-3">
            <Button
              size="sm"
              variant="soft"
              onClick={() => {
                set('scheme', REGISTRY.scheme.def);
                set('mode', REGISTRY.mode.def);
              }}
            >
              Back to defaults
            </Button>
          </KitRow>
        </KitTile>

        <Tile span={4} tone="butter" title="The hero turns">
          <div className="tg-num tg-num--kpi">1</div>
          <p className="tg-tiny tg-tiny--2 mt-1">
            Butter on green, honey on cocoa, gold on navy, amber on plum — one hero tile, the
            brightest block on the page, always in the scheme's own warm.
          </p>
        </Tile>
        <Tile span={4} tone="mint" title="Good turns">
          <div className="tg-num tg-num--kpi">2</div>
          <p className="tg-tiny tg-tiny--2 mt-1">
            Mint, pistachio, aqua, jade. Same lightness, same chroma, so good reads as good at the
            same strength on all five.
          </p>
        </Tile>
        <Tile span={4} tone="coral" title="Urgent turns">
          <div className="tg-num tg-num--kpi">3</div>
          <p className="tg-tiny tg-tiny--2 mt-1">
            Coral, terracotta, rose, raspberry. The hottest color on the page, whichever scheme is
            on.
          </p>
        </Tile>

        <KitTile
          title="Roles"
          span={12}
          description="Components read roles, never primitives, and every role is built from the scheme scale. These are the resolved values right now; switch a scheme or the mode and watch them change."
        >
          {ROLES.map((g) => (
            <KitRow key={g.group} label={g.group}>
              {g.tokens.map((t) => (
                <Swatch key={t.token} name={t.name} token={t.token} />
              ))}
            </KitRow>
          ))}
        </KitTile>
      </Stagger>
    </>
  );
}
