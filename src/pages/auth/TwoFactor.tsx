import { IconDeviceMobile, IconShieldCheck } from '@tabler/icons-react';
import { useEffect, useRef, useState } from 'react';

import { AuthCard } from '@/components/patterns/AuthCard';
import { Button, Input } from '@/components/ui';
import { world } from '@/data/demo';
import { useGo } from '@/hooks/useGo';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { toast } from '@/lib/toast';

const LENGTH = 6;
const RESEND_SECONDS = 30;

export default function TwoFactor(): React.JSX.Element {
  const go = useGo();
  const still = useReducedMotion();
  const [digits, setDigits] = useState<string[]>(Array<string>(LENGTH).fill(''));
  const [left, setLeft] = useState(RESEND_SECONDS);
  const boxes = useRef<(HTMLInputElement | null)[]>([]);
  const code = digits.join('');

  useEffect(() => {
    if (still || left === 0) return;
    const id = setInterval(() => setLeft((n) => (n > 0 ? n - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [still, left]);

  const put = (i: number, value: string): void => {
    const chars = value
      .replace(/\D/g, '')
      .slice(0, LENGTH - i)
      .split('');
    if (chars.length === 0) {
      setDigits((d) => d.map((x, j) => (j === i ? '' : x)));
      return;
    }
    setDigits((d) => {
      const next = [...d];
      chars.forEach((c, k) => {
        next[i + k] = c;
      });
      return next;
    });
    boxes.current[Math.min(LENGTH - 1, i + chars.length)]?.focus();
  };

  const back = (i: number, key: string): void => {
    if (key !== 'Backspace' || digits[i]) return;
    boxes.current[Math.max(0, i - 1)]?.focus();
  };

  return (
    <AuthCard
      eyebrow="One more step"
      title="Enter the code."
      intro={`We sent six digits to the phone ending ${world.store.phone.slice(-4)}. It is good for ten minutes.`}
      links={[
        { label: 'Use a backup code', to: 'auth/lock-screen' },
        { label: 'Sign in another way', to: 'auth/sign-in' },
      ]}
      onSubmit={() => {
        if (code.length < LENGTH) return;
        toast({ text: 'Code accepted.', tone: 'good' });
        go('home/overview');
      }}
    >
      <div className="tg-otp" role="group" aria-label="Six digit code">
        {digits.map((d, i) => (
          <Input
            key={i}
            ref={(el) => {
              boxes.current[i] = el;
            }}
            value={d}
            onChange={(e) => put(i, e.target.value)}
            onKeyDown={(e) => back(i, e.key)}
            inputMode="numeric"
            autoComplete={i === 0 ? 'one-time-code' : 'off'}
            aria-label={`Digit ${i + 1}`}
            className="text-center"
            wrapClassName="tg-otp__cell"
          />
        ))}
      </div>
      <Button
        type="submit"
        variant="accent"
        icon={IconShieldCheck}
        block
        disabled={code.length < LENGTH}
      >
        Confirm
      </Button>
      <div className="tg-row">
        <Button
          variant="line"
          icon={IconDeviceMobile}
          disabled={left > 0}
          onClick={() => {
            setLeft(RESEND_SECONDS);
            toast('Another code is on its way.');
          }}
        >
          {left > 0 ? `Send another in ${left}s` : 'Send another code'}
        </Button>
      </div>
      <p className="tg-tiny">
        No phone to hand? A backup code works instead, and each one can be used once.
      </p>
    </AuthCard>
  );
}
