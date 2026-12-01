export interface DlItem {
  term: React.ReactNode;
  detail: React.ReactNode;
}

/** A two-column description list with uppercase terms. */
export function Dl({
  items,
  className,
}: {
  items: DlItem[];
  className?: string;
}): React.JSX.Element {
  return (
    <dl className={['tg-dl', className].filter(Boolean).join(' ')}>
      {items.map((it, i) => (
        <div key={i} className="contents">
          <dt>{it.term}</dt>
          <dd>{it.detail}</dd>
        </div>
      ))}
    </dl>
  );
}
