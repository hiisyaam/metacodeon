import {
  IconAlertTriangle,
  IconCircleCheck,
  IconInbox,
  IconInfoCircle,
  IconPackage,
  IconPlus,
  IconSparkles,
} from '@tabler/icons-react';
import { useState } from 'react';

import { KitNote, KitRow, KitTile, OnCanvas } from '@/components/kit/Kit';
import { Stagger } from '@/components/motion/Stagger';
import { Loader } from '@/components/shell/Loader';
import { PageHead } from '@/components/shell/PageHead';
import {
  Alert,
  Button,
  Dialog,
  Drawer,
  EmptyState,
  Field,
  Input,
  Skeleton,
  SkeletonRows,
  Tooltip,
} from '@/components/ui';
import { toast } from '@/lib/toast';

export default function Feedback(): React.JSX.Element {
  const [dialog, setDialog] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [drawer, setDrawer] = useState<'end' | 'start' | null>(null);
  const [dismissed, setDismissed] = useState(false);

  return (
    <>
      <PageHead
        title="Feedback"
        subtitle="Toasts, alerts, dialogs, drawers, tooltips, empty states and skeletons. Each one is a tile or a pill; none of them casts a shadow."
      />
      <Stagger className="tg-bento">
        <KitTile
          title="Toasts"
          description="Ink pills in the bottom corner. Neutral by default, mint for done, coral for failed. They stack, pause on hover and can carry one action."
        >
          <KitRow label="Tones">
            <Button onClick={() => toast('Product saved.')}>Neutral</Button>
            <Button
              variant="soft"
              onClick={() =>
                toast({
                  text: 'Discount code created. It is live on the storefront.',
                  tone: 'good',
                })
              }
            >
              Good
            </Button>
            <Button
              variant="danger"
              onClick={() =>
                toast({ text: 'Payout failed. The bank rejected the transfer.', tone: 'bad' })
              }
            >
              Bad
            </Button>
          </KitRow>
          <KitRow label="With action">
            <Button
              variant="primary"
              onClick={() =>
                toast({
                  title: 'Order archived',
                  text: 'It is out of the list but still searchable.',
                  action: {
                    label: 'Undo',
                    onClick: () => toast({ text: 'Order restored.', tone: 'good' }),
                  },
                })
              }
            >
              Archive with undo
            </Button>
          </KitRow>
          <KitRow label="Long">
            <Button
              variant="line"
              onClick={() =>
                toast({
                  text: 'Export started. Twelve thousand rows take about a minute; we will email you a link when it is ready.',
                  duration: 9000,
                })
              }
            >
              Nine seconds
            </Button>
          </KitRow>
        </KitTile>

        <KitTile
          title="Alerts"
          description="Inline and tied to what they sit above. The icon and the title carry the meaning; the tone repeats it."
        >
          <div className="flex flex-col gap-3">
            <Alert
              tone="bad"
              title="3 items are out of stock"
              actions={
                <>
                  <Button size="sm" variant="ink">
                    Restock
                  </Button>
                  <Button size="sm" variant="line">
                    Hide them
                  </Button>
                </>
              }
            >
              Customers are waiting on backorders. Restock or hide the items from the storefront.
            </Alert>
            <Alert tone="warn" icon={IconAlertTriangle} title="Your domain renews in 9 days">
              Renewal is automatic if a card is on file.
            </Alert>
            <Alert tone="good" icon={IconCircleCheck} title="Payout on its way">
              It usually lands the next business day.
            </Alert>
            <Alert tone="info" icon={IconInfoCircle} title="New in this release">
              Canvas presets and a calm mode. Open the customizer to try them.
            </Alert>
            {!dismissed && (
              <Alert
                tone="neutral"
                title="A neutral note"
                actions={
                  <Button size="sm" variant="line" onClick={() => setDismissed(true)}>
                    Dismiss
                  </Button>
                }
              >
                For reminders that are not good or bad.
              </Alert>
            )}
          </div>
        </KitTile>

        <KitTile
          title="Dialogs and drawers"
          description="A dialog asks one question or edits one thing. A drawer holds a longer form or a record's detail. Both trap focus, close on Escape and return focus to the opener."
        >
          <KitRow label="Dialog">
            <Button variant="primary" onClick={() => setDialog(true)}>
              Edit price
            </Button>
            <Button variant="danger" onClick={() => setConfirm(true)}>
              Delete product
            </Button>
          </KitRow>
          <KitRow label="Drawer">
            <Button onClick={() => setDrawer('end')}>From the end</Button>
            <Button onClick={() => setDrawer('start')}>From the start</Button>
          </KitRow>
          <Dialog
            open={dialog}
            onClose={() => setDialog(false)}
            title="Edit price"
            footer={
              <>
                <Button variant="line" onClick={() => setDialog(false)}>
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  onClick={() => {
                    setDialog(false);
                    toast({ text: 'Price updated.', tone: 'good' });
                  }}
                >
                  Save
                </Button>
              </>
            }
          >
            <Field label="Price" htmlFor="k-dlg-price" hint="Tax is added at checkout.">
              <Input id="k-dlg-price" prefix="$" defaultValue="48.00" inputMode="decimal" />
            </Field>
          </Dialog>
          <Dialog
            open={confirm}
            onClose={() => setConfirm(false)}
            title="Delete this product?"
            footer={
              <>
                <Button variant="line" onClick={() => setConfirm(false)}>
                  Keep it
                </Button>
                <Button
                  variant="danger"
                  onClick={() => {
                    setConfirm(false);
                    toast({ text: 'Product deleted.', tone: 'bad' });
                  }}
                >
                  Delete
                </Button>
              </>
            }
          >
            <p className="tg-muted">
              It comes off the storefront right away. Orders that include it are kept.
            </p>
          </Dialog>
          <Drawer
            open={drawer !== null}
            side={drawer ?? 'end'}
            onClose={() => setDrawer(null)}
            title="Filters"
            footer={
              <>
                <Button variant="line" onClick={() => setDrawer(null)}>
                  Clear
                </Button>
                <Button variant="primary" onClick={() => setDrawer(null)}>
                  Apply
                </Button>
              </>
            }
          >
            <div className="flex flex-col gap-4">
              <Field label="Customer" htmlFor="k-drw-c">
                <Input id="k-drw-c" placeholder="Name or email" />
              </Field>
              <Field label="Minimum total" htmlFor="k-drw-t">
                <Input id="k-drw-t" prefix="$" inputMode="decimal" />
              </Field>
              <p className="tg-tiny">
                A drawer is the right place for a filter set that would crowd the toolbar.
              </p>
            </div>
          </Drawer>
        </KitTile>

        <KitTile
          title="Tooltips"
          description="Ink pills with bone text, 300ms delay, flip to stay on screen. They name icon-only controls and never hold anything you must read."
        >
          <KitRow label="Placements">
            <Tooltip label="Top" placement="top">
              <Button size="sm">Top</Button>
            </Tooltip>
            <Tooltip label="Bottom" placement="bottom">
              <Button size="sm">Bottom</Button>
            </Tooltip>
            <Tooltip label="Start" placement="left">
              <Button size="sm">Start</Button>
            </Tooltip>
            <Tooltip label="End" placement="right">
              <Button size="sm">End</Button>
            </Tooltip>
          </KitRow>
          <KitRow label="Multiline">
            <Tooltip
              multiline
              label="Fulfilled means paid, packed and handed to the carrier. It does not mean delivered."
            >
              <Button size="sm" variant="soft" icon={IconInfoCircle}>
                What counts as fulfilled?
              </Button>
            </Tooltip>
          </KitRow>
        </KitTile>

        <KitTile
          title="Empty states"
          description="An icon in a pill, one sentence, one action. Used in tables with no rows, inboxes with no mail and lists that filtered to nothing."
        >
          <EmptyState
            icon={IconInbox}
            title="No messages yet"
            text="When a customer writes in, the thread shows up here."
            action={
              <Button variant="primary" icon={IconPlus}>
                New message
              </Button>
            }
          />
          <div className="mt-4">
            <EmptyState
              icon={IconPackage}
              title="Nothing matches"
              text="Try fewer filters."
              action={
                <Button size="sm" variant="soft">
                  Clear filters
                </Button>
              }
            />
          </div>
        </KitTile>

        <KitTile
          title="Loading"
          description="Skeletons are bone 2 blocks that shimmer, shaped like the content they stand in for. The route loader is a single ring on the canvas."
        >
          <KitRow label="Blocks" stack>
            <Skeleton width="40%" height={22} />
            <Skeleton />
            <Skeleton width="80%" />
          </KitRow>
          <KitRow label="Shapes">
            <Skeleton circle width={44} height={44} />
            <Skeleton block width={120} height={64} />
            <Skeleton width={160} height={44} className="rounded-pill" />
          </KitRow>
          <KitRow label="Rows" stack>
            <SkeletonRows rows={3} />
          </KitRow>
          <KitRow label="Ring">
            {/* The route loader is drawn for the canvas, so it is shown on it. */}
            <OnCanvas className="h-24 w-full max-w-xs justify-center">
              <Loader />
            </OnCanvas>
          </KitRow>
          <KitNote>
            <IconSparkles
              size={14}
              stroke={2.1}
              aria-hidden="true"
              className="mr-1 inline-block align-text-bottom"
            />
            Under reduced motion the shimmer and the ring stop; the shapes stay.
          </KitNote>
        </KitTile>
      </Stagger>
    </>
  );
}
