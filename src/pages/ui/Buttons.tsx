import {
  IconArrowRight,
  IconChevronDown,
  IconCopy,
  IconDownload,
  IconDotsVertical,
  IconPencil,
  IconPlus,
  IconSettings,
  IconTrash,
} from '@tabler/icons-react';
import { useState } from 'react';

import { KitNote, KitRow, KitTile, OnCanvas } from '@/components/kit/Kit';
import { Stagger } from '@/components/motion/Stagger';
import { PageHead } from '@/components/shell/PageHead';
import {
  Button,
  type ButtonVariant,
  Dropdown,
  MenuItem,
  MenuSeparator,
  Segmented,
  Tooltip,
} from '@/components/ui';

const VARIANTS: { id: ButtonVariant; label: string }[] = [
  { id: 'surface', label: 'Surface' },
  { id: 'primary', label: 'Primary' },
  { id: 'accent', label: 'Accent' },
  { id: 'danger', label: 'Danger' },
  { id: 'ink', label: 'Ink' },
  { id: 'soft', label: 'Soft' },
  { id: 'line', label: 'Line' },
  { id: 'ghost', label: 'Ghost' },
  { id: 'quiet', label: 'Quiet' },
];

type Range = 'day' | 'week' | 'month';

export default function Buttons(): React.JSX.Element {
  const [loading, setLoading] = useState(false);
  const [range, setRange] = useState<Range>('week');
  const [picked, setPicked] = useState<'grid' | 'list'>('grid');

  const load = (): void => {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 1600);
  };

  return (
    <>
      <PageHead
        title="Buttons and pills"
        subtitle="Every control is a full pill. Nine variants, three sizes, one set of states, all from tokens."
      />
      <Stagger className="tg-bento">
        <KitTile
          title="Variants"
          span={12}
          description="Surface is the default inside a tile. Primary is the canvas green, accent is butter for the one action a page is about, danger is coral. Ink is the strong neutral, soft and line are quieter, quiet sits inside dense rows, and ghost is the outline for the canvas."
        >
          <KitRow label="Fill">
            {/* Ghost reads in bone text, which vanishes on a tile: it is shown on
                the canvas below instead. */}
            {VARIANTS.filter((v) => v.id !== 'ghost').map((v) => (
              <Button key={v.id} variant={v.id}>
                {v.label}
              </Button>
            ))}
          </KitRow>
          <KitRow label="Leading icon">
            <Button variant="primary" icon={IconPlus}>
              Add product
            </Button>
            <Button variant="accent" icon={IconDownload}>
              Export
            </Button>
            <Button icon={IconPencil}>Edit</Button>
            <Button variant="soft" icon={IconCopy}>
              Duplicate
            </Button>
            <Button variant="danger" icon={IconTrash}>
              Delete
            </Button>
          </KitRow>
          <KitRow label="Trailing icon">
            <Button variant="ink" iconEnd={IconArrowRight}>
              Continue
            </Button>
            <Button variant="line" iconEnd={IconChevronDown}>
              This month
            </Button>
            <Button variant="quiet" iconEnd={IconArrowRight}>
              View all
            </Button>
          </KitRow>
        </KitTile>

        <KitTile
          title="Sizes"
          description="Small is 36px for toolbars and rows, medium is 44px, large is 52px for the hero action of a page."
        >
          <KitRow label="Small">
            <Button size="sm" variant="primary">
              Save
            </Button>
            <Button size="sm">Cancel</Button>
            <Button size="sm" variant="soft" icon={IconSettings}>
              Settings
            </Button>
          </KitRow>
          <KitRow label="Medium">
            <Button variant="primary">Save</Button>
            <Button>Cancel</Button>
            <Button variant="soft" icon={IconSettings}>
              Settings
            </Button>
          </KitRow>
          <KitRow label="Large">
            <Button size="lg" variant="accent">
              Publish
            </Button>
            <Button size="lg">Preview</Button>
          </KitRow>
        </KitTile>

        <KitTile
          title="Icon only"
          description="An icon-only button gets an accessible name and a tooltip. Round is for avatars and floating actions."
        >
          <KitRow label="Pill">
            <Tooltip label="Add">
              <Button iconOnly icon={IconPlus} aria-label="Add" variant="primary" />
            </Tooltip>
            <Tooltip label="Edit">
              <Button iconOnly icon={IconPencil} aria-label="Edit" />
            </Tooltip>
            <Tooltip label="More">
              <Button iconOnly icon={IconDotsVertical} aria-label="More" variant="quiet" />
            </Tooltip>
            <Tooltip label="Delete">
              <Button iconOnly icon={IconTrash} aria-label="Delete" variant="danger" />
            </Tooltip>
          </KitRow>
          <KitRow label="Round">
            <Button iconOnly round icon={IconPlus} aria-label="Add" variant="accent" />
            <Button iconOnly round icon={IconSettings} aria-label="Settings" variant="ink" />
            <Button iconOnly round icon={IconCopy} aria-label="Copy" variant="soft" />
          </KitRow>
          <KitRow label="Sizes">
            <Button iconOnly size="sm" icon={IconPlus} aria-label="Add, small" />
            <Button iconOnly icon={IconPlus} aria-label="Add, medium" />
            <Button iconOnly size="lg" icon={IconPlus} aria-label="Add, large" />
          </KitRow>
        </KitTile>

        <KitTile
          title="States"
          description="Hover lifts the pill, active presses it, focus draws the ring from the focus token, disabled fades, loading swaps the label for a spinner and keeps the width."
        >
          <KitRow label="Disabled">
            <Button variant="primary" disabled>
              Save
            </Button>
            <Button disabled>Cancel</Button>
            <Button variant="danger" disabled icon={IconTrash}>
              Delete
            </Button>
          </KitRow>
          <KitRow label="Loading">
            <Button variant="primary" loading={loading} onClick={load}>
              Save changes
            </Button>
            <Button variant="accent" loading>
              Publishing
            </Button>
          </KitRow>
          <KitRow label="Selected">
            <Button selected={picked === 'grid'} onClick={() => setPicked('grid')}>
              Grid
            </Button>
            <Button selected={picked === 'list'} onClick={() => setPicked('list')}>
              List
            </Button>
          </KitRow>
          <KitRow label="With dot">
            <Button dot variant="soft">
              Notifications
            </Button>
            <Button dot variant="line">
              Filters
            </Button>
          </KitRow>
        </KitTile>

        <KitTile
          title="Groups"
          description="A segmented control for one choice among a few, a menu for many actions, a block button for a form's single call to action."
        >
          <KitRow label="Segmented">
            <Segmented<Range>
              label="Range"
              value={range}
              onChange={setRange}
              options={[
                { value: 'day', label: 'Day' },
                { value: 'week', label: 'Week' },
                { value: 'month', label: 'Month' },
              ]}
            />
          </KitRow>
          <KitRow label="Menu">
            <Dropdown
              trigger={
                <Button variant="soft" iconEnd={IconChevronDown}>
                  Actions
                </Button>
              }
            >
              <MenuItem icon={IconPencil} shortcut="E">
                Edit
              </MenuItem>
              <MenuItem icon={IconCopy} shortcut="D">
                Duplicate
              </MenuItem>
              <MenuItem icon={IconDownload}>Export</MenuItem>
              <MenuSeparator />
              <MenuItem icon={IconTrash} danger>
                Delete
              </MenuItem>
            </Dropdown>
          </KitRow>
          <KitRow label="Block">
            <div className="w-full max-w-xs">
              <Button block variant="primary" size="lg">
                Create account
              </Button>
            </div>
          </KitRow>
        </KitTile>

        <KitTile
          title="On the canvas"
          span={12}
          description="Outside a tile the same components sit on the canvas. Surface stays bone, accent stays butter, ghost and quiet read in bone text, and the focus ring turns butter."
        >
          <OnCanvas>
            <Button>Surface</Button>
            <Button variant="accent">Accent</Button>
            <Button variant="primary">Primary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="quiet" iconEnd={IconArrowRight}>
              Quiet
            </Button>
            <Button variant="line">Line</Button>
            <Button iconOnly icon={IconPlus} aria-label="Add" variant="accent" round />
          </OnCanvas>
          <KitNote className="mt-4">
            The page header uses exactly this: a surface pill for the date range and an accent pill
            for the one thing to do.
          </KitNote>
        </KitTile>
      </Stagger>
    </>
  );
}
