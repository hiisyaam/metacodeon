/*
 * Typed access to nav-manifest.json: the flat slug index, breadcrumbs, the
 * shell for a slug and href helpers. §8 of TECH_SPEC.md owns the content;
 * scripts/check-manifest.mjs keeps this file, the registry and the pages in step.
 */
import raw from '@/data/nav-manifest.json';

export type Kind =
  'dashboard' | 'list' | 'detail' | 'form' | 'app' | 'page' | 'kit' | 'auth' | 'error';

export type ShellName = 'island' | 'focus' | 'bare';

export interface ManifestItem {
  slug: string;
  title: string;
  kind: Kind;
  shell: ShellName;
  icon?: string;
  badge?: string;
  keywords?: string[];
  map?: boolean;
}

export interface ManifestGroup {
  id: string;
  title: string;
  icon: string;
  slug?: string;
  badge?: string;
  items: ManifestItem[];
}

export interface ManifestSection {
  id: string;
  title?: string;
  hidden?: boolean;
  groups: ManifestGroup[];
}

export interface Manifest {
  default: string;
  sections: ManifestSection[];
}

export const MANIFEST = raw as unknown as Manifest;
export const DEFAULT_SLUG = MANIFEST.default;

export interface IndexEntry {
  item: ManifestItem;
  group: ManifestGroup;
  section: ManifestSection;
}

const INDEX = new Map<string, IndexEntry>();
for (const section of MANIFEST.sections) {
  for (const group of section.groups) {
    for (const item of group.items) INDEX.set(item.slug, { item, group, section });
  }
}

export function findSlug(slug: string): IndexEntry | undefined {
  return INDEX.get(slug);
}

export function allEntries(): IndexEntry[] {
  return Array.from(INDEX.values());
}

export function allSlugs(): string[] {
  return Array.from(INDEX.keys());
}

export function hrefForSlug(slug: string): string {
  return `/${slug}`;
}

export function shellFor(slug: string): ShellName {
  return INDEX.get(slug)?.item.shell ?? 'bare';
}

export function titleFor(slug: string): string {
  return INDEX.get(slug)?.item.title ?? slug;
}

export interface Crumb {
  title: string;
  slug?: string;
}

/** Breadcrumb trail: the group (linked to its first item) then the page. */
export function breadcrumbs(slug: string): Crumb[] {
  const entry = INDEX.get(slug);
  if (!entry) return [{ title: 'Not found' }];
  const { group, item } = entry;
  const first = group.slug ?? group.items[0]?.slug;
  if (first === item.slug) return [{ title: item.title }];
  return [{ title: group.title, slug: first }, { title: item.title }];
}

/** Normalize a pathname to a manifest slug. */
export function pathnameToSlug(pathname: string): string {
  const slug = pathname.replace(/^\/+|\/+$/g, '');
  if (!slug || slug === 'index' || slug === 'index.html') return DEFAULT_SLUG;
  return slug;
}
