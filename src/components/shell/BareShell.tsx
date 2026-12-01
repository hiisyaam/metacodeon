import { IconAdjustmentsHorizontal, IconArrowLeft } from '@tabler/icons-react';
import { Suspense } from 'react';
import { Link, Outlet } from 'react-router';

import { Button } from '@/components/ui/Button';
import world from '@/data/demo/world.json';
import { DEFAULT_SLUG, hrefForSlug } from '@/lib/manifest';

import { Brand } from './Brand';
import { Loader } from './Loader';
import { ShellProvider } from './ShellContext';
import { MAIN_ID, SkipLink } from './SkipLink';
import { useShell } from './useShell';
import { useRouteAttr, useSlug } from './useSlug';

function Top(): React.JSX.Element {
  const { openCustomizer } = useShell();
  // A <header> here, not a <div>: it is the banner landmark of an auth or error
  // page, and without it the brand and the two buttons sat outside every
  // landmark on thirteen routes.
  return (
    <header className="tg-bare__top">
      <Brand className="tg-brand tg-on-bg" animated />
      <div className="tg-row">
        <Button variant="ghost" size="sm" icon={IconAdjustmentsHorizontal} onClick={openCustomizer}>
          Customize
        </Button>
        <Button variant="ghost" size="sm" icon={IconArrowLeft} to={DEFAULT_SLUG}>
          Back to the app
        </Button>
      </div>
    </header>
  );
}

/** The standalone shell for auth and error pages: no island, centered card. */
export function BareShell(): React.JSX.Element {
  const slug = useSlug();
  useRouteAttr(slug);
  return (
    <ShellProvider>
      <div className="tg-bare">
        <SkipLink />
        <Top />
        <main className="tg-bare__body" id={MAIN_ID} tabIndex={-1}>
          <Suspense fallback={<Loader />}>
            <Outlet />
          </Suspense>
        </main>
        <footer className="tg-bare__foot">
          <span>© 2026 {world.store.name}</span>
          <span>Tangram by Avagon</span>
          <span className="tg-grow" />
          <Link to={hrefForSlug('auth/sign-in')}>Sign in</Link>
          <Link to={hrefForSlug('auth/sign-up')}>Sign up</Link>
        </footer>
      </div>
    </ShellProvider>
  );
}
