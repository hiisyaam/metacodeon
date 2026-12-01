import { type ComponentType } from 'react';

export type IconComponent = ComponentType<{
  size?: number | string;
  stroke?: number | string;
  className?: string;
  'aria-hidden'?: boolean | 'true' | 'false';
  'aria-label'?: string;
  role?: string;
}>;

export interface IconProps {
  icon: IconComponent;
  /** 16, 18, 20 or 24 on the product scale. */
  size?: number;
  className?: string;
  /** Give the icon meaning. Without it the icon is decorative and aria-hidden. */
  label?: string;
}

/** Tabler outline icon at the product's 2.1 stroke. Decorative by default. */
export function Icon({ icon: Glyph, size = 18, className, label }: IconProps): React.JSX.Element {
  return (
    <Glyph
      size={size}
      stroke={2.1}
      className={className}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
    />
  );
}
