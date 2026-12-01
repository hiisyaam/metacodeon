/*
 * Slug-addressed navigation for pages: `go('orders/order-detail')`. Pages never
 * import the router; this hook and the Link/Button `to` props are the only
 * doors, so a route change stays a manifest concern.
 */
import { useCallback } from 'react';
import { useNavigate } from 'react-router';

import { hrefForSlug } from '@/lib/manifest';

export function useGo(): (slug: string) => void {
  const navigate = useNavigate();
  return useCallback((slug: string) => void navigate(hrefForSlug(slug)), [navigate]);
}
