/*
 * Auto page registry. Globs every page module under ./ (each default-exports a
 * component) and maps its manifest slug to a lazy component, so the router
 * mounts any of the 84 routes without hand-written <Route> entries.
 *
 * File name → slug: ./orders/OrderDetail.tsx → orders/order-detail. A file that
 * cannot kebab to its slug (TSX names cannot start with a digit) is pinned in
 * SLUG_OVERRIDES and also exports SLUG.
 */
import { lazy, type ComponentType } from 'react';

type Loader = () => Promise<{ default: ComponentType }>;

const modules = import.meta.glob<{ default: ComponentType }>(['./**/*.tsx', '!./Placeholder.tsx'], {
  eager: false,
}) as Record<string, Loader>;

export const SLUG_OVERRIDES: Record<string, string> = {
  'error/Error401.tsx': 'error/401',
  'error/Error403.tsx': 'error/403',
  'error/Error404.tsx': 'error/404',
  'error/Error500.tsx': 'error/500',
  'error/Error503.tsx': 'error/503',
};

export function kebab(s: string): string {
  return s
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .toLowerCase();
}

export function slugFromPath(path: string): string | null {
  const rel = path.replace(/^\.\//, '');
  if (SLUG_OVERRIDES[rel]) return SLUG_OVERRIDES[rel];
  const cleaned = rel.replace(/\.tsx$/, '');
  const slash = cleaned.lastIndexOf('/');
  if (slash < 0) return null;
  return `${cleaned.slice(0, slash)}/${kebab(cleaned.slice(slash + 1))}`;
}

export const pageBySlug = new Map<string, ComponentType>();

for (const [path, loader] of Object.entries(modules)) {
  const slug = slugFromPath(path);
  if (!slug) continue;
  pageBySlug.set(
    slug,
    lazy(() => loader().then((m) => ({ default: m.default }))),
  );
}
