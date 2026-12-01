export function Loader(): React.JSX.Element {
  return (
    <div className="tg-loader" role="status" aria-live="polite">
      <div className="tg-loader__ring" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
