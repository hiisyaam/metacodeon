import { IconRefresh } from '@tabler/icons-react';

import { ErrorPage } from '@/components/patterns/ErrorPage';
import { Button } from '@/components/ui';
import { toast } from '@/lib/toast';

export const SLUG = 'error/500';

export default function Error500(): React.JSX.Element {
  return (
    <ErrorPage
      code="500"
      title="Something broke on our side."
      text="Nothing you did caused this and nothing was lost. The team has been told; trying again in a minute usually works."
      tone="coral"
    >
      <Button
        variant="ink"
        icon={IconRefresh}
        onClick={() => toast('Trying that again would reload the page.')}
      >
        Try again
      </Button>
    </ErrorPage>
  );
}
