import { ErrorPage } from '@/components/patterns/ErrorPage';

export const SLUG = 'error/404';

export default function Error404(): React.JSX.Element {
  return (
    <ErrorPage
      code="404"
      title="This page is not on the board."
      text="The address may be wrong, or the page has moved. Try the search: ⌘K opens it from anywhere."
      tone="butter"
    />
  );
}
