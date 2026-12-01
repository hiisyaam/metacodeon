/*
 * A KPI tile: label, a counting numeral, an optional delta pill and a foot
 * line. Every dashboard in the inventory is mostly these plus one chart.
 */
import { CountUp } from '@/components/motion/CountUp';
import { Delta } from '@/components/ui/Chip';
import { Tile, type TileTone } from '@/components/ui/Tile';
import { cx } from '@/lib/cx';

export interface KpiProps {
  label: React.ReactNode;
  value: number;
  format?: (v: number) => string;
  prefix?: string;
  suffix?: string;
  /** Percent change; sign picks the tone unless `invert`. */
  delta?: number;
  deltaLabel?: string;
  deltaUnit?: string;
  deltaDecimals?: number;
  invert?: boolean;
  foot?: React.ReactNode;
  tone?: TileTone;
  span?: number;
  size?: 'kpi' | 'md';
  className?: string;
  children?: React.ReactNode;
}

export function Kpi({
  label,
  value,
  format,
  prefix,
  suffix,
  delta,
  deltaLabel,
  deltaUnit,
  deltaDecimals,
  invert,
  foot,
  tone = 'bone',
  span = 3,
  size = 'kpi',
  className,
  children,
}: KpiProps): React.JSX.Element {
  const onColor = tone === 'butter' || tone === 'mint' || tone === 'coral' || tone === 'green';
  return (
    <Tile
      tone={tone}
      span={span}
      className={cx('tg-kpi', className)}
      title={label}
      actions={
        delta !== undefined && (
          <Delta
            value={delta}
            label={deltaLabel}
            unit={deltaUnit}
            decimals={deltaDecimals}
            invert={invert}
            light={!onColor}
          />
        )
      }
    >
      <div className={cx('tg-num', size === 'kpi' ? 'tg-num--kpi' : 'tg-num--md')}>
        <CountUp value={value} format={format} prefix={prefix} suffix={suffix} />
      </div>
      {children}
      {foot && <div className={cx('tg-tiny tg-kpi__foot', onColor && 'tg-tiny--2')}>{foot}</div>}
    </Tile>
  );
}
