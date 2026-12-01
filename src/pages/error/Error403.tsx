import { IconShieldLock } from '@tabler/icons-react';

import { ErrorPage } from '@/components/patterns/ErrorPage';
import { Button } from '@/components/ui';

export const SLUG = 'error/403';

export default function Error403(): React.JSX.Element {
  return (
    <ErrorPage
      code="403"
      title="This part is not yours to open."
      text="Your role does not reach this area. Whoever owns the shop can widen it, or open the page for you."
      tone="butter"
    >
      <Button variant="ink" icon={IconShieldLock} to="settings/team-roles">
        See the roles
      </Button>
    </ErrorPage>
  );
}
