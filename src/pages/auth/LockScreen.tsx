import { IconLockOpen, IconLogout } from '@tabler/icons-react';
import { useState } from 'react';

import { AuthCard } from '@/components/patterns/AuthCard';
import { Avatar, Button, Chip, Field, Input } from '@/components/ui';
import { teamById, world } from '@/data/demo';
import { useGo } from '@/hooks/useGo';
import { fmtTime } from '@/lib/format';
import { toast } from '@/lib/toast';

const me = world.user;
const member = teamById(me.id);

export default function LockScreen(): React.JSX.Element {
  const go = useGo();
  const [password, setPassword] = useState('');

  return (
    <AuthCard
      tone="butter"
      eyebrow="Locked"
      title="Still you?"
      intro={`The screen locked itself at ${fmtTime(world.now)} after a quiet spell. Everything is where you left it.`}
      lead={
        <div className="flex items-center gap-3">
          <Avatar name={me.name} tone={me.tone} size="xl" status={member?.status} />
          <div className="min-w-0">
            <b className="block">{me.name}</b>
            <span className="tg-tiny tg-tiny--2 block">{me.role}</span>
            <Chip tone="ink" size="sm">
              {me.email}
            </Chip>
          </div>
        </div>
      }
      links={[{ label: 'Sign in as somebody else', to: 'auth/sign-in' }]}
      onSubmit={() => {
        if (!password) return;
        toast({ text: 'Unlocked.', tone: 'good' });
        go('home/overview');
      }}
    >
      <Field label="Password" htmlFor="ls-password" required>
        <Input
          id="ls-password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Anything will do"
        />
      </Field>
      <Button type="submit" variant="ink" icon={IconLockOpen} block disabled={!password}>
        Unlock
      </Button>
      <Button
        variant="line"
        icon={IconLogout}
        block
        onClick={() => toast('You would be signed out on this device.')}
      >
        Sign out instead
      </Button>
    </AuthCard>
  );
}
