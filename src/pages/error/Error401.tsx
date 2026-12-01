import { IconLogin } from '@tabler/icons-react';

import { ErrorPage } from '@/components/patterns/ErrorPage';
import { Button } from '@/components/ui';

export const SLUG = 'error/401';

export default function Error401(): React.JSX.Element {
  return (
    <ErrorPage
      code="401"
      title="You need to sign in first."
      text="Your session ended, which happens after a long quiet spell. Signing in again brings you back to the same place."
      tone="coral"
    >
      <Button variant="ink" icon={IconLogin} to="auth/sign-in">
        Sign in again
      </Button>
    </ErrorPage>
  );
}
