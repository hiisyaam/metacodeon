/*
 * Fallback for a manifest slug that has no page file yet. The release gate
 * (TECH_SPEC.md §18.2) forbids any reachable Placeholder.
 */
import { PageHead } from '@/components/shell/PageHead';
import { findSlug } from '@/lib/manifest';

export function Placeholder({ slug }: { slug: string }): React.JSX.Element {
  const entry = findSlug(slug);
  return (
    <>
      <PageHead title={entry?.item.title ?? slug} subtitle="This page is not built yet." />
      <section className="tg-tile tg-placeholder">
        <span className="tg-caps">Placeholder</span>
        <p className="tg-muted m-0">
          <code className="tg-mono">{slug}</code>
          {entry
            ? ` · kind: ${entry.item.kind} · shell: ${entry.item.shell}`
            : ' · not in the manifest'}
        </p>
      </section>
    </>
  );
}
