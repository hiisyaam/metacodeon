import { IconCamera, IconKey, IconLogout, IconShieldCheck } from '@tabler/icons-react';
import { useState } from 'react';

import { Stagger } from '@/components/motion/Stagger';
import { PageHead } from '@/components/shell/PageHead';
import {
  Alert,
  Avatar,
  Button,
  Chip,
  Dl,
  Field,
  Fields,
  Input,
  Select,
  Switch,
  Tile,
  Track,
} from '@/components/ui';
import { activity, teamById, world } from '@/data/demo';
import { fmtAgo, fmtDate, fmtDateTime } from '@/lib/format';
import { toast } from '@/lib/toast';

const me = world.user;
const member = teamById(me.id);
const mine = activity.filter((a) => a.userId === me.id).slice(0, 6);
const LANGUAGES = [
  { value: 'en', label: 'English (US)' },
  { value: 'en-GB', label: 'English (UK)' },
  { value: 'de', label: 'Deutsch' },
  { value: 'fr', label: 'Français' },
];
const TIMEZONES = [
  { value: 'America/Los_Angeles', label: 'Pacific time' },
  { value: 'America/New_York', label: 'Eastern time' },
  { value: 'Europe/London', label: 'London' },
];

/** A rough strength score, so the meter moves as you type. */
function strength(pw: string): number {
  let score = Math.min(60, pw.length * 6);
  if (/[A-Z]/.test(pw)) score += 12;
  if (/\d/.test(pw)) score += 14;
  if (/[^A-Za-z0-9]/.test(pw)) score += 14;
  return Math.min(100, score);
}

export default function Profile(): React.JSX.Element {
  const [name, setName] = useState(me.name);
  const [password, setPassword] = useState('');
  const [twoFactor, setTwoFactor] = useState(true);
  const score = strength(password);

  return (
    <>
      <PageHead
        title="Profile"
        subtitle="Your own details, how you sign in, and what you have been doing."
        actions={
          <>
            <Button
              variant="ghost"
              icon={IconLogout}
              onClick={() => toast('You would be signed out of this device.')}
            >
              Sign out
            </Button>
            <Button
              variant="accent"
              onClick={() => toast({ text: 'Profile saved.', tone: 'good' })}
            >
              Save
            </Button>
          </>
        }
      />
      <Stagger className="tg-bento">
        <Tile span={4} tone="butter" title="You">
          <div className="flex items-center gap-4">
            <Avatar name={me.name} tone={me.tone} size="xl" status={member?.status} />
            <div className="min-w-0">
              <b className="block">{name.trim() || me.name}</b>
              <span className="tg-tiny tg-tiny--2 block">{me.role}</span>
              <span className="tg-tiny tg-tiny--2 tg-truncate block">{me.email}</span>
            </div>
          </div>
          <Button
            size="sm"
            variant="ink"
            icon={IconCamera}
            onClick={() => toast('Pick a picture, or keep the initials.')}
          >
            Change picture
          </Button>
          <Dl
            items={[
              { term: 'Joined', detail: fmtDate(member?.joined ?? world.today) },
              { term: 'Signed in', detail: fmtDateTime(world.now) },
            ]}
          />
        </Tile>

        <Tile span={8} title="Your details">
          <Fields cols={2}>
            <Field label="Name" htmlFor="pr-name" required>
              <Input id="pr-name" value={name} onChange={(e) => setName(e.target.value)} />
            </Field>
            <Field label="Email" htmlFor="pr-email" required hint="Used to sign in.">
              <Input id="pr-email" type="email" defaultValue={me.email} />
            </Field>
          </Fields>
          <Fields cols={2}>
            <Field label="Phone" htmlFor="pr-phone" hint="For urgent text messages only.">
              <Input id="pr-phone" type="tel" defaultValue={world.store.phone} />
            </Field>
            <Field label="Role" htmlFor="pr-role" hint="Only an owner can change this.">
              <Input id="pr-role" defaultValue={me.role} readOnly />
            </Field>
          </Fields>
          <Fields cols={2}>
            <Field label="Language" htmlFor="pr-lang">
              <Select id="pr-lang" defaultValue="en" options={LANGUAGES} />
            </Field>
            <Field label="Time zone" htmlFor="pr-tz">
              <Select id="pr-tz" defaultValue={world.store.timezone} options={TIMEZONES} />
            </Field>
          </Fields>
          <p className="tg-tiny">
            The look of the admin lives in the customizer, next to the palette, and is remembered
            per browser.
          </p>
        </Tile>

        <Tile span={4} title="Password">
          <Field label="Current password" htmlFor="pr-old">
            <Input id="pr-old" type="password" autoComplete="current-password" />
          </Field>
          <Field label="New password" htmlFor="pr-new" hint="At least twelve characters.">
            <Input
              id="pr-new"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Field>
          <Track
            value={score}
            tone={score > 70 ? 'good' : score > 40 ? 'accent' : 'bad'}
            label="Password strength"
          />
          <span className="tg-tiny">
            {password.length === 0
              ? 'A passphrase of three unrelated words is plenty.'
              : score > 70
                ? 'Strong enough.'
                : 'Longer is better than stranger.'}
          </span>
          <Button
            size="sm"
            variant="ink"
            icon={IconKey}
            disabled={score < 50}
            onClick={() => {
              setPassword('');
              toast({ text: 'Password changed.', tone: 'good' });
            }}
          >
            Change it
          </Button>
        </Tile>

        <Tile span={4} title="Signing in">
          <Switch
            checked={twoFactor}
            onChange={(e) => setTwoFactor(e.target.checked)}
            label="Ask for a code as well"
            description="A six digit code from your phone, every new device."
          />
          {twoFactor ? (
            <Dl
              items={[
                { term: 'Method', detail: 'An app on your phone' },
                {
                  term: 'Backup codes',
                  detail: (
                    <Chip tone="good" size="sm">
                      Eight left
                    </Chip>
                  ),
                },
              ]}
            />
          ) : (
            <Alert tone="warn" title="Only a password stands between the shop and the internet.">
              Turning this on takes about a minute.
            </Alert>
          )}
          <Button size="sm" variant="soft" icon={IconShieldCheck} to="auth/two-factor">
            See the code screen
          </Button>
          <Button
            size="sm"
            variant="quiet"
            onClick={() => toast({ text: 'Signed out everywhere else.', tone: 'good' })}
          >
            Sign out other devices
          </Button>
        </Tile>

        <Tile span={4} title="What reaches you">
          <p className="tg-tiny">
            Notifications are set per person. Yours are the ones you set in settings.
          </p>
          <Dl
            items={[
              { term: 'Digest', detail: 'Every morning at eight' },
              { term: 'Urgent', detail: 'Straight away, any hour' },
              { term: 'Quiet hours', detail: 'From seven in the evening' },
            ]}
          />
          <Button size="sm" variant="soft" to="settings/notifications">
            Change notifications
          </Button>
        </Tile>

        <Tile
          span={8}
          title="What you did lately"
          more={{ label: 'All activity', to: 'workspace/activity' }}
        >
          <ul className="tg-list tg-feed">
            {mine.map((a) => (
              <li key={a.id}>
                <Avatar name={me.name} tone={me.tone} size="sm" />
                <p>
                  <b>You</b> {a.text}
                </p>
                <span className="tg-feed__t">{fmtAgo(a.at, world.now)}</span>
              </li>
            ))}
            {mine.length === 0 && <li className="tg-tiny">Nothing yet today.</li>}
          </ul>
        </Tile>

        <Tile span={4} tone="coral" title="Leaving">
          <p className="tg-tiny tg-tiny--2">
            An owner cannot remove themselves while they are the only one. Hand the shop over first,
            then leave.
          </p>
          <Button
            size="sm"
            variant="ink"
            onClick={() => toast('Pick somebody to hand the shop to first.')}
          >
            Hand over the shop
          </Button>
          <Button
            size="sm"
            variant="quiet"
            onClick={() => toast({ text: 'That would need a second owner first.', tone: 'bad' })}
          >
            Close my account
          </Button>
        </Tile>
      </Stagger>
    </>
  );
}
