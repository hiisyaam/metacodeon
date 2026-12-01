import { IconBrandApple, IconBrandGoogle, IconLogin } from '@tabler/icons-react';
import { useState } from 'react';

import { AuthCard } from '@/components/patterns/AuthCard';
import { Button, Field, Input, Link, Switch } from '@/components/ui';
import { world } from '@/data/demo';
import { useGo } from '@/hooks/useGo';
import { toast } from '@/lib/toast';

export default function SignIn(): React.JSX.Element {
  const go = useGo();
  const [email, setEmail] = useState(world.user.email);
  const [password, setPassword] = useState('');
  const [tried, setTried] = useState(false);
  const emailError =
    tried && !email.includes('@') ? 'That does not look like an email.' : undefined;

  return (
    <AuthCard
      eyebrow={world.store.name}
      title="Welcome back."
      links={[{ label: 'Forgot your password', to: 'auth/forgot-password' }]}
      centerLinks
      onSubmit={() => {
        setTried(true);
        if (!email.includes('@')) return;
        toast({ text: `Signed in as ${email}.`, tone: 'good' });
        go('home/overview');
      }}
    >
      <Field label="Email" htmlFor="si-email" required error={emailError}>
        <Input
          id="si-email"
          type="email"
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          invalid={!!emailError}
        />
      </Field>
      <Field label="Password" htmlFor="si-password" required>
        <Input
          id="si-password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Anything will do"
        />
      </Field>
      <div className="tg-row">
        <Switch defaultChecked label="Keep me signed in" size="sm" />
      </div>
      <Button type="submit" variant="accent" icon={IconLogin} block>
        Sign in
      </Button>
      <div className="tg-divider" role="separator" />
      <div className="tg-row">
        <Button
          variant="line"
          icon={IconBrandGoogle}
          className="tg-grow"
          onClick={() => toast('A Google window would open here.')}
        >
          Google
        </Button>
        <Button
          variant="line"
          icon={IconBrandApple}
          className="tg-grow"
          onClick={() => toast('An Apple window would open here.')}
        >
          Apple
        </Button>
      </div>
      <p className="tg-tiny tg-tiny--2 m-0 text-center">
        New here?{' '}
        <Link to="auth/sign-up" className="font-semibold">
          Create an account
        </Link>
      </p>
    </AuthCard>
  );
}
