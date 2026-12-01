import { Suspense } from 'react';
import { Outlet } from 'react-router';

import { Footer } from './Footer';
import { Island } from './Island';
import { Loader } from './Loader';
import { ShellProvider } from './ShellContext';
import { MAIN_ID, SkipLink } from './SkipLink';
import { useRouteAttr, useSlug } from './useSlug';

/** The main shell: island sidebar on the canvas, page column, footer line. */
export function IslandShell(): React.JSX.Element {
  const slug = useSlug();
  useRouteAttr(slug);
  return (
    <ShellProvider>
      <div className="tg-app">
        <SkipLink />
        <Island />
        <div className="tg-main">
          <main className="tg-page" id={MAIN_ID} tabIndex={-1}>
            <Suspense fallback={<Loader />}>
              <Outlet />
            </Suspense>
          </main>
          <Footer />
        </div>
      </div>
    </ShellProvider>
  );
}
