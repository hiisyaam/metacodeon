import { Suspense } from 'react';
import { Outlet } from 'react-router';

import { Island } from './Island';
import { Loader } from './Loader';
import { ShellProvider } from './ShellContext';
import { MAIN_ID, SkipLink } from './SkipLink';
import { useRouteAttr, useSlug } from './useSlug';

/** The app shell: the island collapsed to a rail, the page fills the column. */
export function FocusShell(): React.JSX.Element {
  const slug = useSlug();
  useRouteAttr(slug);
  return (
    <ShellProvider>
      <div className="tg-app" data-tg-island="rail">
        <SkipLink />
        <Island rail />
        <main className="tg-main tg-main--fill tg-page" id={MAIN_ID} tabIndex={-1}>
          <Suspense fallback={<Loader />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </ShellProvider>
  );
}
