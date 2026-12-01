/*
 * Shared body for the seven auth screens: one bone tile on the canvas with a
 * heading, a form, and a line of links underneath. Rendered inside BareShell,
 * which already supplies the brand, the customizer and the footer.
 */
import { useEffect } from 'react';

import { Stagger } from '@/components/motion/Stagger';
import { Link } from '@/components/ui/Link';
import { Tile, type TileTone } from '@/components/ui/Tile';
import { cx } from '@/lib/cx';

export interface AuthCardProps {
  title: string;
  /** Browser tab title; defaults to the heading. */
  docTitle?: string;
  intro?: React.ReactNode;
  /** Small line above the heading. */
  eyebrow?: React.ReactNode;
  tone?: TileTone;
  /** Wider card for the setup wizard. */
  wide?: boolean;
  /** Rendered between the heading and the form, outside the fields. */
  lead?: React.ReactNode;
  children: React.ReactNode;
  /** Links under the card: sign in, sign up, get help. */
  links?: { label: string; to: string }[];
  /** Center the link row instead of running it from the start edge. */
  centerLinks?: boolean;
  foot?: React.ReactNode;
  onSubmit?: () => void;
}

export function AuthCard({
  title,
  docTitle,
  intro,
  eyebrow,
  tone = 'bone',
  wide,
  lead,
  children,
  links = [],
  centerLinks,
  foot,
  onSubmit,
}: AuthCardProps): React.JSX.Element {
  useEffect(() => {
    document.title = `${docTitle ?? title} · Tangram`;
  }, [docTitle, title]);
  return (
    <Stagger className={cx('tg-bare__card tg-stack', wide && 'tg-bare__card--wide')}>
      <Tile tone={tone}>
        {eyebrow && <span className="tg-caps">{eyebrow}</span>}
        <h1 className="tg-title tg-title--xl m-0">{title}</h1>
        {intro && <p className="m-0 font-medium">{intro}</p>}
        {lead}
        <form
          className="tg-stack"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit?.();
          }}
        >
          {children}
        </form>
      </Tile>
      {(links.length > 0 || foot) && (
        <div className={cx('tg-row tg-on-bg px-2', centerLinks && 'justify-center')}>
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="tg-on-bg font-semibold">
              {l.label}
            </Link>
          ))}
          {foot}
        </div>
      )}
    </Stagger>
  );
}
