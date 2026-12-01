/*
 * Router and shell chooser. Manifest-driven: every page under src/pages/ is
 * auto-registered (pageRegistry.ts). One layout route picks the shell from the
 * slug's manifest entry; index and * both render <Page/>, which looks the slug
 * up in the registry and falls back to the 404 page or <Placeholder/>.
 */
import { createElement } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';

import { BareShell } from '@/components/shell/BareShell';
import { FocusShell } from '@/components/shell/FocusShell';
import { IslandShell } from '@/components/shell/IslandShell';
import { useSlug } from '@/components/shell/useSlug';
import { CustomizerProvider } from '@/context/CustomizerContext';
import { findSlug, shellFor } from '@/lib/manifest';
import { pageBySlug } from '@/pages/pageRegistry';
import { Placeholder } from '@/pages/Placeholder';

function Page(): React.JSX.Element {
  const slug = useSlug();
  const known = findSlug(slug);
  const comp = pageBySlug.get(known ? slug : 'error/404');
  if (!comp) return <Placeholder slug={slug} />;
  // The registry hands back a stable lazy component; createElement keeps the
  // static-components rule from reading the lookup as a component made in render.
  return createElement(comp, { key: slug });
}

function Shell(): React.JSX.Element {
  const slug = useSlug();
  const shell = findSlug(slug) ? shellFor(slug) : 'bare';
  if (shell === 'bare') return <BareShell />;
  if (shell === 'focus') return <FocusShell />;
  return <IslandShell />;
}

export function App(): React.JSX.Element {
  // basename comes from Vite's base with the trailing slash removed, so a build
  // made with --base=/admin/ routes under that prefix with no other change.
  const basename = import.meta.env.BASE_URL.replace(/\/+$/, '') || '/';
  return (
    <CustomizerProvider>
      <BrowserRouter basename={basename}>
        <Routes>
          <Route element={<Shell />}>
            <Route index element={<Page />} />
            <Route path="*" element={<Page />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CustomizerProvider>
  );
}
