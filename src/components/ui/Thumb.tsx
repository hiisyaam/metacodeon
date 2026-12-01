import { cx } from '@/lib/cx';

import { Icon, type IconComponent } from './Icon';

export interface ThumbProps {
  icon: IconComponent;
  tone?: 'good' | 'accent' | 'bad' | 'primary' | 'ink' | 'neutral';
  size?: 'md' | 'lg' | 'xl';
  label?: string;
  className?: string;
}

/** A color block with an icon: the product and file thumbnail. No raster images ship. */
export function Thumb({
  icon,
  tone = 'good',
  size = 'md',
  label,
  className,
}: ThumbProps): React.JSX.Element {
  return (
    <span
      className={cx(
        'tg-thumb',
        tone !== 'good' && `tg-thumb--${tone}`,
        size !== 'md' && `tg-thumb--${size}`,
        className,
      )}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <Icon icon={icon} size={size === 'xl' ? 36 : size === 'lg' ? 26 : 20} />
    </span>
  );
}
