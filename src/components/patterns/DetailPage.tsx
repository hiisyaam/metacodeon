/*
 * The detail archetype: a header with status and meta, then a main column of
 * tiles (or tabs) and an aside column. Records render the same demo record
 * every time; there is no :id.
 */
import { useState } from 'react';

import { Stagger } from '@/components/motion/Stagger';
import { PageHead } from '@/components/shell/PageHead';
import { Tabs } from '@/components/ui/Tabs';

export interface DetailTab {
  id: string;
  label: string;
  count?: number;
  content: React.ReactNode;
}

export interface DetailPageProps {
  title: React.ReactNode;
  docTitle?: string;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  /** Chips and short facts under the title, on the canvas. */
  meta?: React.ReactNode;
  tabs?: DetailTab[];
  /** Main column tiles when there are no tabs. */
  children?: React.ReactNode;
  aside?: React.ReactNode;
  /** Main column span (aside takes the rest of 12). */
  mainSpan?: 7 | 8 | 9;
}

export function DetailPage({
  title,
  docTitle,
  subtitle,
  actions,
  meta,
  tabs,
  children,
  aside,
  mainSpan = 8,
}: DetailPageProps): React.JSX.Element {
  const [tab, setTab] = useState(tabs?.[0]?.id ?? '');
  const current = tabs?.find((t) => t.id === tab);
  return (
    <>
      <PageHead title={title} docTitle={docTitle} subtitle={subtitle} actions={actions} />
      {meta && <div className="tg-row tg-on-bg px-2">{meta}</div>}
      <div className="tg-bento">
        <div className={`tg-s${mainSpan} tg-stack`} style={{ gap: 'var(--tg-gutter)' }}>
          {tabs && (
            <Tabs
              variant="canvas"
              label="Sections"
              value={tab}
              onChange={setTab}
              tabs={tabs.map((t) => ({ id: t.id, label: t.label, count: t.count }))}
            />
          )}
          <Stagger className="tg-stack" style={{ gap: 'var(--tg-gutter)' }} key={tab}>
            {current ? current.content : children}
          </Stagger>
        </div>
        {aside && (
          <Stagger
            className={`tg-s${12 - mainSpan} tg-stack`}
            style={{ gap: 'var(--tg-gutter)' }}
            offset={3}
          >
            {aside}
          </Stagger>
        )}
      </div>
    </>
  );
}
