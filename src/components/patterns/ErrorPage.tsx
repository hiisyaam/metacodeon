/*
 * Shared body for the six error pages: a giant numeral on a bone tile, the
 * message, and two ways out. Rendered inside BareShell.
 */
import { IconArrowLeft, IconHome } from '@tabler/icons-react';
import { useEffect } from 'react';

import { CountUp } from '@/components/motion/CountUp';
import { Stagger } from '@/components/motion/Stagger';
import { Button } from '@/components/ui/Button';
import { DEFAULT_SLUG } from '@/lib/manifest';

export interface ErrorPageProps {
  code: string;
  title: string;
  text: string;
  tone?: 'coral' | 'butter' | 'mint';
  children?: React.ReactNode;
}

export function ErrorPage({
  code,
  title,
  text,
  tone = 'coral',
  children,
}: ErrorPageProps): React.JSX.Element {
  useEffect(() => {
    document.title = `${code} ${title} · Tangram`;
  }, [code, title]);
  const numeric = /^\d+$/.test(code);
  return (
    <Stagger className="tg-bare__card tg-stack">
      <section className={`tg-tile tg-tile--${tone}`} style={{ alignItems: 'flex-start' }}>
        <span className="tg-caps">Error</span>
        <div className="tg-num tg-num--hero" aria-label={code}>
          {numeric ? <CountUp value={Number(code)} /> : code}
        </div>
        <h1 className="tg-title tg-title--2xl m-0">{title}</h1>
        <p className="m-0 font-medium">{text}</p>
        {children}
      </section>
      <div className="tg-row">
        <Button variant="surface" icon={IconHome} to={DEFAULT_SLUG}>
          Back home
        </Button>
        <Button variant="ghost" icon={IconArrowLeft} onClick={() => window.history.back()}>
          Go back
        </Button>
      </div>
    </Stagger>
  );
}
