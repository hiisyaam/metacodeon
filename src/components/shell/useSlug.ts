import { useEffect } from 'react';
import { useLocation } from 'react-router';

import { pathnameToSlug } from '@/lib/manifest';

export function useSlug(): string {
  const { pathname } = useLocation();
  return pathnameToSlug(pathname);
}

/** Keeps data-tg-route on <html> in sync and scrolls to the top on navigation. */
export function useRouteAttr(slug: string): void {
  useEffect(() => {
    document.documentElement.setAttribute('data-tg-route', slug);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [slug]);
}
