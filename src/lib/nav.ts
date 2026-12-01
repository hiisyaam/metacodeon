/*
 * Navigation state helpers: the active trail for a slug and which group is
 * open in the island. No React, no DOM.
 */
import { findSlug, MANIFEST, type ManifestGroup } from './manifest';

export interface Trail {
  sectionId: string;
  groupId: string;
  slug: string;
}

export function activeTrail(slug: string): Trail | null {
  const entry = findSlug(slug);
  if (!entry) return null;
  return { sectionId: entry.section.id, groupId: entry.group.id, slug };
}

export function isGroupActive(group: ManifestGroup, slug: string): boolean {
  return group.items.some((i) => i.slug === slug);
}

/** Groups that appear in the island, in order, with their section label. */
export function navSections(): { id: string; title?: string; groups: ManifestGroup[] }[] {
  return MANIFEST.sections
    .filter((s) => !s.hidden)
    .map((s) => ({ id: s.id, title: s.title, groups: s.groups }));
}

/** The hidden foundation groups: reached from the avatar menu, the palette and the footer. */
export function foundationGroups(): ManifestGroup[] {
  return MANIFEST.sections.filter((s) => s.hidden).flatMap((s) => s.groups);
}
