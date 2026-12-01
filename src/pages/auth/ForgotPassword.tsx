import { IconArrowLeft, IconMailForward } from '@tabler/icons-react';
import { useState } from 'react';

import { AuthCard } from '@/components/patterns/AuthCard';
import { Alert, Button, Field, Input, Link } from '@/components/ui';
import { world } from '@/data/demo';
import { toast } from '@/lib/toast';

export default function ForgotPassword(): React.JSX.Element {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <AuthCard
      eyebrow="Password"
      title={sent ? 'Check your inbox.' : 'Forgotten it happens.'}
      onSubmit={() => {
        if (!email.includes('@')) return;
        setSent(true);
        toast({ text: 'A link is on its way.', tone: 'good' });
      }}
    >
      {sent ? (
        <>
          <Alert tone="good" title={`Sent to ${email}`}>
            Nothing in a few minutes? Look in the spam folder, then try again with another address.
          </Alert>
          <div className="tg-row">
            <Button variant="soft" icon={IconArrowLeft} to="auth/sign-in">
              Back to signing in
            </Button>
            <Button variant="line" onClick={() => setSent(false)}>
              Use another address
            </Button>
          </div>
          <p className="tg-tiny">Still stuck? {world.store.email} reaches a person, not a robot.</p>
        </>
      ) : (
        <>
          <Field label="Email" htmlFor="fp-email" required>
            <Input
              id="fp-email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={world.user.email}
            />
          </Field>
          <Button
            type="submit"
            variant="accent"
            icon={IconMailForward}
            block
            disabled={!email.includes('@')}
          >
            Send the link
          </Button>
          <p className="tg-tiny tg-tiny--2 m-0 text-center">
            Remembered it?{' '}
            <Link to="auth/sign-in" className="font-semibold">
              Sign in
            </Link>
          </p>
        </>
      )}
    </AuthCard>
  );
}
