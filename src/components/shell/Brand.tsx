import { Link } from 'react-router';

import { cx } from '@/lib/cx';
import { DEFAULT_SLUG, hrefForSlug } from '@/lib/manifest';

/*
 * Four pieces cut from a tangram square on a 4x4 grid inside a 512 box: the two
 * large triangles, the medium triangle in the corner, and the band between
 * them, one in each tile color. Each is inset for a canvas gutter and rounded
 * at the corners. They are listed in the order they rise. The master drawing is
 * _graphics/logo.html; public/favicon.svg is the same paths with the brand's
 * literal colors.
 */
const PIECES: readonly (readonly [fill: string, d: string])[] = [
  [
    'fill-primary-ink',
    'M148.18 122.73A18 18 0 0 1 160.91 92L351.09 92A18 18 0 0 1 363.82 122.73L268.73 217.82A18 18 0 0 1 243.27 217.82Z',
  ],
  [
    'fill-accent',
    'M92 160.91A18 18 0 0 1 122.73 148.18L217.82 243.27A18 18 0 0 1 217.82 268.73L122.73 363.82A18 18 0 0 1 92 351.09Z',
  ],
  [
    'fill-good',
    'M389.27 148.18A18 18 0 0 1 420 160.91L420 241.09A18 18 0 0 1 414.73 253.82L253.82 414.73A18 18 0 0 1 241.09 420L160.91 420A18 18 0 0 1 148.18 389.27Z',
  ],
  [
    'fill-bad',
    'M389.27 330.18A18 18 0 0 1 420 342.91L420 402A18 18 0 0 1 402 420L342.91 420A18 18 0 0 1 330.18 389.27Z',
  ],
];

/**
 * The Tangram mark: the product in miniature, a canvas tile with four
 * pieces set on it. Every fill is a role, so the mark follows the color scheme.
 * `animated` deals the pieces in with the tile stagger; leave it off inside
 * sticky chrome, which never gets an entrance.
 */
export function BrandMark({
  size = 34,
  animated = false,
}: {
  size?: number;
  animated?: boolean;
}): React.JSX.Element {
  return (
    <svg
      viewBox="0 0 512 512"
      width={size}
      height={size}
      className={cx('tg-mark', animated && 'tg-mark--in')}
      aria-hidden="true"
    >
      <rect width="512" height="512" rx="116" className="tg-mark__canvas" />
      {PIECES.map(([fill, d], i) => (
        <g key={d} className="tg-mark__piece" style={{ ['--i' as string]: i }}>
          <path d={d} className={fill} />
        </g>
      ))}
    </svg>
  );
}

export function Brand({
  className = 'tg-brand',
  animated = false,
}: {
  className?: string;
  animated?: boolean;
}): React.JSX.Element {
  return (
    <Link to={hrefForSlug(DEFAULT_SLUG)} className={className} aria-label="Beranda Metacodeon">
      <BrandMark animated={animated} />
      <b>Metacodeon</b>
    </Link>
  );
}
