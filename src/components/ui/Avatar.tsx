import { cx } from '@/lib/cx';
import { initials, toneFor, type AvatarTone } from '@/lib/format';

export interface AvatarProps {
  name: string;
  tone?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  status?: 'online' | 'away' | 'offline';
  className?: string;
}

/** Initials on a role-colored disc. No raster imagery ships in v1. */
export function Avatar({
  name,
  tone,
  size = 'md',
  status,
  className,
}: AvatarProps): React.JSX.Element {
  const t = (tone as AvatarTone | undefined) ?? toneFor(name);
  return (
    <span
      className={cx(
        'tg-avatar',
        // Butter is the base fill, but the class is still emitted so a butter
        // tile can give the disc a fill that does not vanish into it.
        `tg-avatar--${t}`,
        size !== 'md' && `tg-avatar--${size}`,
        status &&
          `tg-avatar__status tg-avatar__status--${status === 'online' ? 'on' : status === 'away' ? 'away' : 'off'}`,
        className,
      )}
      role="img"
      aria-label={name}
      title={name}
    >
      {initials(name)}
    </span>
  );
}

export function AvatarStack({
  people,
  size = 'md',
  max = 5,
}: {
  people: { name: string; tone?: string }[];
  size?: AvatarProps['size'];
  max?: number;
}): React.JSX.Element {
  const shown = people.slice(0, max);
  const rest = people.length - shown.length;
  return (
    <span className="tg-avatars">
      {shown.map((p) => (
        <Avatar key={p.name} name={p.name} tone={p.tone} size={size} />
      ))}
      {rest > 0 && (
        <span
          className={cx('tg-avatar tg-avatar--bone', size !== 'md' && `tg-avatar--${size}`)}
          aria-label={`${rest} more`}
        >
          +{rest}
        </span>
      )}
    </span>
  );
}
