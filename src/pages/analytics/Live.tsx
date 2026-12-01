import 'leaflet/dist/leaflet.css';

import { IconRefresh } from '@tabler/icons-react';
import { type CircleMarker, type Map as LeafletMap } from 'leaflet';
import { useEffect, useRef } from 'react';

import { Line } from '@/components/charts';
import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { PageHead } from '@/components/shell/PageHead';
import { Button, Chip, Tile, Track } from '@/components/ui';
import { analytics } from '@/data/demo';
import { fmtMoney, fmtNumber } from '@/lib/format';
import { toast } from '@/lib/toast';

const live = analytics.live;
const TILES = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const ATTRIBUTION = '&copy; OpenStreetMap contributors';

function token(name: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

/** Leaflet is loaded on this page only, after mount, and re-tinted on theme change. */
function SessionMap(): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let alive = true;
    let map: LeafletMap | null = null;
    let layers: CircleMarker[] = [];
    const paint = (): void => {
      const fill = token('--tg-bad');
      const stroke = token('--tg-surface');
      layers.forEach((c) => c.setStyle({ fillColor: fill, color: stroke }));
    };
    void import('leaflet').then((L) => {
      if (!alive) return;
      const m = L.map(el, {
        zoomControl: true,
        attributionControl: true,
        scrollWheelZoom: false,
        worldCopyJump: true,
      }).setView([30, -10], 2);
      map = m;
      L.tileLayer(TILES, { attribution: ATTRIBUTION, maxZoom: 12 }).addTo(m);
      const max = Math.max(...live.sessions.map((s) => s.visitors));
      layers = live.sessions.map((s) =>
        L.circleMarker([s.lat, s.lng], {
          radius: 6 + (s.visitors / max) * 14,
          weight: 3,
          fillOpacity: 0.85,
        })
          .bindTooltip(`${s.city}: ${s.visitors} visitors`)
          .addTo(m),
      );
      paint();
    });
    window.addEventListener('tg:change', paint);
    return () => {
      alive = false;
      window.removeEventListener('tg:change', paint);
      map?.remove();
    };
  }, []);
  /* Not role="img": the map pans, zooms and carries its own controls and an
     attribution link, and an image may not hold focusable content (WCAG 4.1.2).
     A named group is what it is — a region of the page a reader can step into
     and a keyboard can still drive. The figures behind it are in the tiles
     beside it, so nothing here is the only copy of anything. */
  return (
    <div
      ref={ref}
      className="tg-map"
      style={{ height: 440 }}
      role="group"
      aria-label="Sessions right now, by city"
    />
  );
}

export default function LiveView(): React.JSX.Element {
  const maxPage = Math.max(...live.pages.map((p) => p.viewers));
  return (
    <>
      <PageHead
        title="Live view"
        subtitle="Who is on the storefront right now and what they are looking at."
        actions={
          <>
            <Chip tone="good" dot>
              Live
            </Chip>
            <Button icon={IconRefresh} onClick={() => toast('Refreshed.')}>
              Refresh
            </Button>
          </>
        }
      />
      <Stagger className="tg-bento">
        <div className="tg-s3 tg-stack" style={{ gap: 'var(--tg-gutter)' }}>
          <Kpi
            label="Visitors now"
            value={live.visitorsNow}
            tone="butter"
            span={12}
            foot="On the storefront"
          />
          <Kpi
            label="Active carts"
            value={live.carts}
            span={12}
            size="md"
            foot={`${live.checkouts} in checkout`}
          />
          <Kpi
            label="Last hour"
            value={live.ordersLastHour}
            span={12}
            size="md"
            foot={`${fmtMoney(live.revenueLastHour)} in orders`}
          />
        </div>
        <Tile span={9} title="Sessions by city">
          <SessionMap />
        </Tile>
        <Tile span={6} title="Visitors, last 30 minutes">
          <Line
            data={live.minute}
            min={60}
            height={140}
            labels={['30 min ago', '15 min ago', 'Now']}
            label="Visitors per minute, last 30 minutes"
          />
        </Tile>
        <Tile span={6} title="Being viewed">
          <ul className="tg-list">
            {live.pages.map((p) => (
              <li key={p.path}>
                <span className="tg-list__name tg-mono">{p.path}</span>
                <span className="tg-list__bar">
                  <Track
                    value={(p.viewers / maxPage) * 100}
                    size="thin"
                    tone="ink"
                    label={`${p.path}, ${p.viewers} viewers`}
                  />
                </span>
                <span className="tg-list__num">{fmtNumber(p.viewers)}</span>
              </li>
            ))}
          </ul>
        </Tile>
      </Stagger>
    </>
  );
}
