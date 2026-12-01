import {
  IconArchive,
  IconChartBar,
  IconChevronDown,
  IconChevronRight,
  IconCopy,
  IconDownload,
  IconLayoutSidebar,
  IconListCheck,
  IconPencil,
  IconSettings,
  IconTrash,
  IconTruck,
} from '@tabler/icons-react';
import { useState } from 'react';

import { KitNote, KitRow, KitTile, OnCanvas } from '@/components/kit/Kit';
import { Stagger } from '@/components/motion/Stagger';
import { PageHead } from '@/components/shell/PageHead';
import {
  Button,
  Dropdown,
  Icon,
  Kbd,
  Link,
  MenuItem,
  MenuLabel,
  MenuSeparator,
  Pagination,
  Segmented,
  Steps,
  TabPanel,
  Tabs,
} from '@/components/ui';
import { useAxis } from '@/hooks/useAxis';
import { MOD_KEY } from '@/lib/platform';
import { set } from '@/lib/theme';

type Tab = 'summary' | 'items' | 'shipping' | 'notes';

const TABS = [
  { id: 'summary' as const, label: 'Summary' },
  { id: 'items' as const, label: 'Items', count: 6 },
  { id: 'shipping' as const, label: 'Shipping', icon: IconTruck },
  { id: 'notes' as const, label: 'Notes', count: 2, disabled: false },
];

const STEPS = ['Details', 'Pricing', 'Inventory', 'Review'];

export default function Navigation(): React.JSX.Element {
  const [tab, setTab] = useState<Tab>('summary');
  const [bare, setBare] = useState<Tab>('items');
  const [canvas, setCanvas] = useState<Tab>('summary');
  const [page, setPage] = useState(3);
  const [step, setStep] = useState(1);
  const [sortKey, setSortKey] = useState('newest');
  const island = useAxis('island');

  return (
    <>
      <PageHead
        title="Navigation"
        subtitle="The island, tabs, breadcrumbs, menus, steps and pagination. Every one of them is a pill or a row of pills."
      />
      <Stagger className="tg-bento">
        <KitTile
          title="Tabs"
          span={12}
          description="Inset tabs live inside a tile; bare tabs sit on a line; canvas tabs go on the canvas under a page header. Arrow keys move, Home and End jump."
        >
          <KitRow label="Inset" stack>
            <Tabs<Tab>
              tabs={TABS}
              value={tab}
              onChange={setTab}
              label="Order sections"
              panelId="k-tabs"
            />
            <TabPanel id="k-tabs" tab={tab} active className="tg-inset p-4">
              <span className="tg-lbl">{TABS.find((t) => t.id === tab)?.label}</span>
              <p className="tg-tiny">
                The panel is labeled by its tab and only the active one is in the DOM.
              </p>
            </TabPanel>
          </KitRow>
          <KitRow label="Bare" stack>
            <Tabs<Tab>
              tabs={TABS}
              value={bare}
              onChange={setBare}
              label="Bare tabs"
              variant="bare"
            />
          </KitRow>
          <KitRow label="Canvas" stack>
            <OnCanvas>
              <Tabs<Tab>
                tabs={TABS}
                value={canvas}
                onChange={setCanvas}
                label="Canvas tabs"
                variant="canvas"
              />
            </OnCanvas>
          </KitRow>
        </KitTile>

        <KitTile
          title="The island"
          span={6}
          description="The sidebar is a bone tile that floats on the canvas. It is sticky, it never animates in, and it collapses to a 72px rail with flyout menus."
        >
          <KitRow label="Width">
            <Segmented
              label="Island"
              size="sm"
              value={island}
              onChange={(v) => set('island', v)}
              options={[
                { value: 'expanded', label: 'Expanded', icon: IconLayoutSidebar },
                { value: 'rail', label: 'Rail' },
              ]}
            />
          </KitRow>
          <KitRow label="Sections">
            <span className="tg-tiny">
              Home, Orders, Products, Customers, then Grow. Badges come from the demo data, not from
              the manifest.
            </span>
          </KitRow>
          <KitRow label="Palette">
            <span className="flex items-center gap-2">
              <Kbd>{MOD_KEY}</Kbd>
              <Kbd>K</Kbd>
              <span className="tg-tiny">
                opens the command palette: every page, plus theme actions.
              </span>
            </span>
          </KitRow>
          <KitRow label="Below 760px">
            <span className="tg-tiny">
              The island becomes a drawer behind a menu pill in the page header.
            </span>
          </KitRow>
        </KitTile>

        <KitTile
          title="Breadcrumbs"
          description="Derived from the manifest, never typed by hand. The current page is plain text; the ancestors are links to the group's first page."
        >
          <nav className="tg-crumbs" aria-label="Breadcrumb, example">
            <Link to="home/overview">Home</Link>
            <Icon icon={IconChevronRight} size={14} />
            <Link to="orders/all">Orders</Link>
            <Icon icon={IconChevronRight} size={14} />
            <span aria-current="page">Order detail</span>
          </nav>
          <KitNote className="mt-3">The live version is above this page's title.</KitNote>
          <KitRow label="Links" className="mt-2">
            <Link to="home/overview">Back to the overview</Link>
            <Link to="ui/buttons" className="tg-muted">
              A muted link
            </Link>
          </KitRow>
        </KitTile>

        <KitTile
          title="Menus"
          description="Menus open below their trigger and flip when there is no room. Items take an icon, a shortcut, a checkmark or the danger tone. Arrow keys move, Escape closes."
        >
          <KitRow label="Actions">
            <Dropdown
              trigger={
                <Button iconEnd={IconChevronDown} variant="soft">
                  Order actions
                </Button>
              }
            >
              <MenuLabel>Order</MenuLabel>
              <MenuItem icon={IconPencil} shortcut="E">
                Edit
              </MenuItem>
              <MenuItem icon={IconCopy} shortcut="D">
                Duplicate
              </MenuItem>
              <MenuItem icon={IconDownload}>Download invoice</MenuItem>
              <MenuSeparator />
              <MenuItem icon={IconArchive}>Archive</MenuItem>
              <MenuItem icon={IconTrash} danger>
                Cancel order
              </MenuItem>
            </Dropdown>
          </KitRow>
          <KitRow label="Choice">
            <Dropdown
              label="Sort"
              trigger={
                <Button iconEnd={IconChevronDown} variant="line">
                  Sort: {sortKey}
                </Button>
              }
            >
              {['newest', 'oldest', 'highest total', 'customer'].map((k) => (
                <MenuItem key={k} checked={sortKey === k} onSelect={() => setSortKey(k)}>
                  {k}
                </MenuItem>
              ))}
            </Dropdown>
            <Dropdown
              placement="bottom-start"
              trigger={
                <Button iconOnly icon={IconSettings} aria-label="View settings" variant="line" />
              }
            >
              <MenuItem icon={IconListCheck} keepOpen checked>
                Show totals
              </MenuItem>
              <MenuItem icon={IconChartBar} keepOpen>
                Show sparklines
              </MenuItem>
            </Dropdown>
          </KitRow>
        </KitTile>

        <KitTile
          title="Steps"
          description="A wizard shows where you are. Finished steps are clickable, the current one is ink, the rest wait."
        >
          <Steps steps={STEPS} current={step} onSelect={setStep} />
          <div className="mt-4 flex gap-2">
            <Button
              size="sm"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
            >
              Back
            </Button>
            <Button
              size="sm"
              variant="primary"
              disabled={step === STEPS.length - 1}
              onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
            >
              Next
            </Button>
          </div>
        </KitTile>

        <KitTile
          title="Pagination"
          span={12}
          description="Page pills with the count on the left. Ten rows a page by default; the list archetype owns the page size."
        >
          <Pagination page={page} pageCount={12} onChange={setPage} total={118} pageSize={10} />
          <div className="mt-4">
            <Pagination
              page={1}
              pageCount={1}
              onChange={() => undefined}
              total={6}
              pageSize={10}
              label="Single page"
            />
          </div>
        </KitTile>
      </Stagger>
    </>
  );
}
