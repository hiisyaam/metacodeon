import { IconAlertTriangle, IconCircleCheck, IconInfoCircle } from '@tabler/icons-react';

import { cx } from '@/lib/cx';

import { Icon, type IconComponent } from './Icon';

export interface AlertProps {
  tone?: 'bad' | 'warn' | 'good' | 'info' | 'neutral';
  title?: React.ReactNode;
  icon?: IconComponent;
  actions?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

const ICONS: Record<NonNullable<AlertProps['tone']>, IconComponent> = {
  bad: IconAlertTriangle,
  warn: IconAlertTriangle,
  good: IconCircleCheck,
  info: IconInfoCircle,
  neutral: IconInfoCircle,
};

/*
 * A colored block with a display-weight title. Coral is the default: alerts are
 * urgent.
 *
 * The three signal tones paint themselves in a tile color, so they carry
 * `tg-on-color`, which is what re-points the text, line and focus roles for a
 * surface that stays light in both themes. Without it an outline button in the
 * actions took `--tg-ink` — cream on terracotta at 2.80:1 in the dark theme.
 * `info` and `neutral` are not tile colors (the deep canvas and the second
 * surface), and they set their own pair.
 */
export function Alert({
  tone = 'bad',
  title,
  icon,
  actions,
  children,
  className,
}: AlertProps): React.JSX.Element {
  return (
    <div
      className={cx(
        'tg-alert',
        tone !== 'bad' && `tg-alert--${tone}`,
        tone !== 'info' && tone !== 'neutral' && 'tg-on-color',
        className,
      )}
      role={tone === 'bad' ? 'alert' : 'status'}
    >
      <Icon icon={icon ?? ICONS[tone]} size={22} />
      <div className="tg-alert__body">
        {title && <b>{title}</b>}
        {children}
      </div>
      {actions && <div className="tg-alert__actions">{actions}</div>}
    </div>
  );
}
