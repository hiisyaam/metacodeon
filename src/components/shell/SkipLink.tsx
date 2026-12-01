/*
 * The first thing in the tab order on every shell: a pill that jumps past the
 * island (or the bare shell's top row) to the page itself. Off-screen until it
 * takes focus, which is the one time it has a job.
 */
export const MAIN_ID = 'tg-main';

export function SkipLink(): React.JSX.Element {
  return (
    <a className="tg-skip" href={`#${MAIN_ID}`}>
      Skip to content
    </a>
  );
}
