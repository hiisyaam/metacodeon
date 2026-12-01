import { IconArrowRight } from '@tabler/icons-react';
import { useState } from 'react';

import { AuthCard } from '@/components/patterns/AuthCard';
import { Button, Checkbox, Field, Fields, Input, Link, Track } from '@/components/ui';
import { world } from '@/data/demo';
import { useGo } from '@/hooks/useGo';
import { toast } from '@/lib/toast';

/** A rough score so the meter moves while you type. */
function strength(pw: string): number {
  let score = Math.min(60, pw.length * 6);
  if (/[A-Z]/.test(pw)) score += 12;
  if (/\d/.test(pw)) score += 14;
  if (/[^A-Za-z0-9]/.test(pw)) score += 14;
  return Math.min(100, score);
}

export default function SignUp(): React.JSX.Element {
  const go = useGo();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [tried, setTried] = useState(false);
  const score = strength(password);
  const nameError = tried && !name.trim() ? 'We need something to call you.' : undefined;
  const emailError =
    tried && !email.includes('@') ? 'That does not look like an email.' : undefined;
  const pwError = tried && score < 50 ? 'A little longer, please.' : undefined;

  return (
    <AuthCard
      eyebrow="New shop"
      title="Set up your shop."
      links={[{ label: 'What the plans cost', to: 'settings/plan' }]}
      centerLinks
      onSubmit={() => {
        setTried(true);
        if (!name.trim() || !email.includes('@') || score < 50 || !agreed) return;
        toast({ text: 'That is the account made. Now the shop.', tone: 'good' });
        go('auth/onboarding');
      }}
    >
      <Fields cols={2}>
        <Field label="Your name" htmlFor="su-name" required error={nameError}>
          <Input
            id="su-name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            invalid={!!nameError}
          />
        </Field>
        <Field label="Shop name" htmlFor="su-shop">
          <Input id="su-shop" placeholder="What the shop is called" />
        </Field>
      </Fields>
      <Field label="Email" htmlFor="su-email" required error={emailError}>
        <Input
          id="su-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          invalid={!!emailError}
        />
      </Field>
      <Field
        label="Password"
        htmlFor="su-password"
        required
        error={pwError}
        hint="Three unrelated words beat one clever one."
      >
        <Input
          id="su-password"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          invalid={!!pwError}
        />
      </Field>
      <Track
        value={score}
        size="thin"
        tone={score > 70 ? 'good' : score > 40 ? 'accent' : 'bad'}
        label="Password strength"
      />
      <Checkbox
        checked={agreed}
        onChange={(e) => setAgreed(e.target.checked)}
        label="I agree to the terms and the privacy notice"
        description={`Both are plain English, about a page each, hosted at ${world.store.domain}.`}
      />
      <Button type="submit" variant="accent" iconEnd={IconArrowRight} block disabled={!agreed}>
        Create the shop
      </Button>
      <p className="tg-tiny tg-tiny--2 m-0 text-center">
        Already have an account?{' '}
        <Link to="auth/sign-in" className="font-semibold">
          Sign in
        </Link>
      </p>
    </AuthCard>
  );
}
