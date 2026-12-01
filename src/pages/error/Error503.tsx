import { IconClock } from '@tabler/icons-react';

import { ErrorPage } from '@/components/patterns/ErrorPage';
import { Button } from '@/components/ui';

export const SLUG = 'error/503';

export default function Error503(): React.JSX.Element {
  return (
    <ErrorPage
      code="503"
      title="Too many requests at once."
      text="The shop is busy and this request was put to the back of the queue. Wait a moment and it will go through."
      tone="butter"
    >
      <Button variant="ink" icon={IconClock} to="error/maintenance">
        Check the status
      </Button>
    </ErrorPage>
  );
}
