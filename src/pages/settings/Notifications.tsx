import { IconBell, IconDeviceMobile, IconMail, IconMessage } from '@tabler/icons-react';
import { useState } from 'react';

import { FormPage } from '@/components/patterns/FormPage';
import { Button, Dl, Field, Fields, Icon, Select, Switch, Tile } from '@/components/ui';
import { world } from '@/data/demo';
import {
  NOTIFICATION_GROUPS,
  NOTIFICATIONS,
  type NotificationRow,
} from '@/data/demo/settings-vocab';
import { fmtNumber } from '@/lib/format';
import { toast } from '@/lib/toast';

type Channel = 'email' | 'push' | 'sms';
type Matrix = Record<string, Record<Channel, boolean>>;

const initial: Matrix = Object.fromEntries(
  NOTIFICATIONS.map((n) => [n.id, { email: n.email, push: n.push, sms: n.sms }]),
);
const CHANNELS: { id: Channel; label: string; icon: typeof IconMail }[] = [
  { id: 'email', label: 'Email', icon: IconMail },
  { id: 'push', label: 'In the app', icon: IconBell },
  { id: 'sms', label: 'Text', icon: IconDeviceMobile },
];
const QUIET = [
  { value: 'off', label: 'Never hold anything back' },
  { value: 'night', label: 'Hold from seven in the evening' },
  { value: 'weekend', label: 'Hold at the weekend' },
];

export default function Notifications(): React.JSX.Element {
  const [matrix, setMatrix] = useState<Matrix>(initial);
  const count = (c: Channel): number => NOTIFICATIONS.filter((n) => matrix[n.id]?.[c]).length;

  const toggle = (row: NotificationRow, c: Channel): void =>
    setMatrix((m) => ({
      ...m,
      [row.id]: {
        ...(m[row.id] ?? { email: false, push: false, sms: false }),
        [c]: !m[row.id]?.[c],
      },
    }));

  return (
    <FormPage
      title="Notifications"
      subtitle="What the shop tells you about, and how it reaches you."
      submitLabel="Save notifications"
      cancelTo="settings/general"
      onSubmit={() => 'Notification settings saved.'}
      mainSpan={8}
      sections={[
        ...NOTIFICATION_GROUPS.map((group) => ({
          id: `nf-${group}`,
          title: group,
          content: (
            <ul className="tg-stack">
              {NOTIFICATIONS.filter((n) => n.group === group).map((n) => (
                <li key={n.id} className="tg-inset tg-stack p-4" style={{ gap: 10 }}>
                  <div className="min-w-0">
                    <b className="block">{n.label}</b>
                    <span className="tg-tiny">{n.detail}</span>
                  </div>
                  <div className="tg-row">
                    {CHANNELS.map((c) => (
                      <Switch
                        key={c.id}
                        size="sm"
                        checked={!!matrix[n.id]?.[c.id]}
                        onChange={() => toggle(n, c.id)}
                        label={c.label}
                      />
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          ),
        })),
        {
          id: 'when',
          title: 'When to hold them',
          description: 'Anything held arrives in the next digest instead.',
          content: (
            <>
              <Field label="Quiet hours" htmlFor="nf-quiet">
                <Select id="nf-quiet" defaultValue="night" options={QUIET} />
              </Field>
              <Fields cols={2}>
                <Field label="Digest arrives at" htmlFor="nf-digest">
                  <Select
                    id="nf-digest"
                    defaultValue="08:00"
                    options={[
                      { value: '07:00', label: 'Seven' },
                      { value: '08:00', label: 'Eight' },
                      { value: '09:00', label: 'Nine' },
                    ]}
                  />
                </Field>
                <Field label="Send to" htmlFor="nf-address">
                  <Select
                    id="nf-address"
                    defaultValue={world.user.email}
                    options={[
                      { value: world.user.email, label: world.user.email },
                      { value: world.store.email, label: world.store.email },
                    ]}
                  />
                </Field>
              </Fields>
              <Switch defaultChecked label="Always send the urgent ones straight away" />
            </>
          ),
        },
      ]}
      aside={
        <>
          <Tile tone="butter" title="Where they go">
            <Dl
              items={CHANNELS.map((c) => ({
                term: (
                  <span className="flex items-center gap-2">
                    <Icon icon={c.icon} size={14} />
                    {c.label}
                  </span>
                ),
                detail: `${fmtNumber(count(c.id))} of ${fmtNumber(NOTIFICATIONS.length)}`,
              }))}
            />
            <span className="tg-tiny tg-tiny--2">
              Text messages are only sent for the urgent ones.
            </span>
          </Tile>
          <Tile title="Everyone else">
            <p className="tg-tiny">
              These are your own settings. Each person on the team has their own, and the shop's
              customer emails are separate again.
            </p>
            <Button size="sm" variant="soft" to="grow/email-templates">
              Customer emails
            </Button>
            <Button
              size="sm"
              variant="quiet"
              icon={IconMessage}
              onClick={() => toast('A test notification is on its way.')}
            >
              Send me a test
            </Button>
          </Tile>
        </>
      }
    />
  );
}
