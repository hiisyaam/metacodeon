import { IconTool } from '@tabler/icons-react';
import { useEffect, useState } from 'react';

import { Stagger } from '@/components/motion/Stagger';
import { Button, Chip, Dl, Icon, Tile, Track } from '@/components/ui';
import { world } from '@/data/demo';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { fmtDateTime, fmtTime } from '@/lib/format';

/* The window the shop said it would be back in, counted from the demo's now. */
const WINDOW_MINUTES = 45;
const back = new Date(new Date(world.now).getTime() + WINDOW_MINUTES * 60000).toISOString();

function clock(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function Maintenance(): React.JSX.Element {
  const still = useReducedMotion();
  const [left, setLeft] = useState(WINDOW_MINUTES * 60);

  useEffect(() => {
    document.title = 'Back soon · Tangram';
  }, []);
  useEffect(() => {
    if (still) return;
    const id = setInterval(() => setLeft((n) => (n > 0 ? n - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [still]);

  const done = ((WINDOW_MINUTES * 60 - left) / (WINDOW_MINUTES * 60)) * 100;

  return (
    <Stagger className="tg-bare__card tg-stack">
      <Tile tone="mint" style={{ alignItems: 'flex-start' }}>
        <span className="tg-caps">Maintenance</span>
        <div className="tg-num tg-num--hero" aria-label={`${clock(left)} left`}>
          {clock(left)}
        </div>
        <h1 className="tg-title tg-title--2xl m-0">We are moving some furniture.</h1>
        <p className="m-0 font-medium">
          The shop is closed for a scheduled update. Orders placed before it started are safe and
          will ship as usual.
        </p>
        <Track value={done} tone="ink" label="Progress through the maintenance window" />
        <Chip tone="ink" icon={IconTool}>
          Back by {fmtTime(back)}
        </Chip>
      </Tile>
      <Tile>
        <Dl
          items={[
            { term: 'Started', detail: fmtDateTime(world.now) },
            { term: 'Expected back', detail: fmtDateTime(back) },
            { term: 'What is affected', detail: 'The storefront and the checkout' },
            { term: 'Still working', detail: 'Email, and this admin' },
          ]}
        />
        <p className="tg-tiny">
          <Icon icon={IconTool} size={14} /> Updates are posted on the status page every fifteen
          minutes.
        </p>
        <div className="tg-row">
          <Button variant="soft" to="home/overview">
            Open the admin
          </Button>
          <Button variant="line" to="settings/general">
            Maintenance settings
          </Button>
        </div>
      </Tile>
    </Stagger>
  );
}
