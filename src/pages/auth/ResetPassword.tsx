import { IconCheck, IconLock } from '@tabler/icons-react';
import { useState } from 'react';

import { AuthCard } from '@/components/patterns/AuthCard';
import { Button, Field, Icon, Input, Track } from '@/components/ui';
import { world } from '@/data/demo';
import { useGo } from '@/hooks/useGo';
import { toast } from '@/lib/toast';

const RULES = [
  { id: 'long', label: 'Twelve characters or more', test: (p: string) => p.length >= 12 },
  { id: 'case', label: 'A capital letter somewhere', test: (p: string) => /[A-Z]/.test(p) },
  { id: 'digit', label: 'A number somewhere', test: (p: string) => /\d/.test(p) },
  { id: 'old', label: 'Not one you have used before', test: (p: string) => p.length > 0 },
];

export default function ResetPassword(): React.JSX.Element {
  const go = useGo();
  const [password, setPassword] = useState('');
  const [again, setAgain] = useState('');
  const passed = RULES.filter((r) => r.test(password));
  const match = password.length > 0 && password === again;
  const ready = passed.length === RULES.length && match;

  return (
    <AuthCard
      eyebrow="Password"
      title="Set a new password."
      intro={`This link was sent to ${world.user.email} and can be used once.`}
      links={[{ label: 'Back to signing in', to: 'auth/sign-in' }]}
      onSubmit={() => {
        if (!ready) return;
        toast({ text: 'Password changed. Signing you in.', tone: 'good' });
        go('home/overview');
      }}
    >
      <Field label="New password" htmlFor="rp-password" required>
        <Input
          id="rp-password"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </Field>
      <Field
        label="Again, to be sure"
        htmlFor="rp-again"
        required
        error={again.length > 0 && !match ? 'The two do not match yet.' : undefined}
      >
        <Input
          id="rp-again"
          type="password"
          autoComplete="new-password"
          value={again}
          onChange={(e) => setAgain(e.target.value)}
          invalid={again.length > 0 && !match}
        />
      </Field>
      <Track
        value={(passed.length / RULES.length) * 100}
        size="thin"
        tone={passed.length === RULES.length ? 'good' : 'accent'}
        label="How many rules the password meets"
      />
      <ul className="tg-list tg-list--lined">
        {RULES.map((r) => {
          const ok = r.test(password);
          return (
            <li key={r.id}>
              {ok ? (
                <Icon icon={IconCheck} size={16} label="Met" />
              ) : (
                <span className="tg-tiny" aria-label="Not met yet">
                  —
                </span>
              )}
              <span className="tg-list__name">{r.label}</span>
            </li>
          );
        })}
      </ul>
      <Button type="submit" variant="accent" icon={IconLock} block disabled={!ready}>
        Save and sign in
      </Button>
    </AuthCard>
  );
}
