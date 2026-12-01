import {
  IconAdjustments,
  IconAlertTriangle,
  IconArchive,
  IconArrowRight,
  IconArrowUpRight,
  IconBell,
  IconBolt,
  IconBookmark,
  IconBuildingStore,
  IconCalendar,
  IconCamera,
  IconCash,
  IconChartBar,
  IconChartLine,
  IconChartPie,
  IconCheck,
  IconChevronDown,
  IconChevronRight,
  IconCircleCheck,
  IconClock,
  IconCoins,
  IconCommand,
  IconCopy,
  IconCreditCard,
  IconDots,
  IconDownload,
  IconExternalLink,
  IconEye,
  IconFile,
  IconFilter,
  IconFlame,
  IconFolder,
  IconGift,
  IconHeart,
  IconHelp,
  IconHome,
  IconInbox,
  IconInfoCircle,
  IconKey,
  IconLeaf,
  IconLink,
  IconLock,
  IconLogout,
  IconMail,
  IconMapPin,
  IconMessage,
  IconMoon,
  IconPackage,
  IconPencil,
  IconPhoto,
  IconPlus,
  IconPrinter,
  IconReceipt,
  IconRefresh,
  IconRocket,
  IconSearch,
  IconSend,
  IconSettings,
  IconShare,
  IconShield,
  IconShoppingBag,
  IconSparkles,
  IconSpeakerphone,
  IconStar,
  IconSun,
  IconTag,
  IconTrash,
  IconTrendingUp,
  IconTruck,
  IconUpload,
  IconUser,
  IconUsers,
  IconWallet,
  IconWorld,
  IconX,
} from '@tabler/icons-react';
import { useState } from 'react';

import { KitNote, KitRow, KitTile } from '@/components/kit/Kit';
import { Stagger } from '@/components/motion/Stagger';
import { PageHead } from '@/components/shell/PageHead';
import { Button, Icon, type IconComponent, SearchInput, Thumb } from '@/components/ui';
import { toast } from '@/lib/toast';

const GLYPHS: [string, IconComponent][] = [
  ['adjustments', IconAdjustments],
  ['alert-triangle', IconAlertTriangle],
  ['archive', IconArchive],
  ['arrow-right', IconArrowRight],
  ['arrow-up-right', IconArrowUpRight],
  ['bell', IconBell],
  ['bolt', IconBolt],
  ['bookmark', IconBookmark],
  ['building-store', IconBuildingStore],
  ['calendar', IconCalendar],
  ['camera', IconCamera],
  ['cash', IconCash],
  ['chart-bar', IconChartBar],
  ['chart-line', IconChartLine],
  ['chart-pie', IconChartPie],
  ['check', IconCheck],
  ['chevron-down', IconChevronDown],
  ['chevron-right', IconChevronRight],
  ['circle-check', IconCircleCheck],
  ['clock', IconClock],
  ['coins', IconCoins],
  ['command', IconCommand],
  ['copy', IconCopy],
  ['credit-card', IconCreditCard],
  ['dots', IconDots],
  ['download', IconDownload],
  ['external-link', IconExternalLink],
  ['eye', IconEye],
  ['file', IconFile],
  ['filter', IconFilter],
  ['flame', IconFlame],
  ['folder', IconFolder],
  ['gift', IconGift],
  ['heart', IconHeart],
  ['help', IconHelp],
  ['home', IconHome],
  ['inbox', IconInbox],
  ['info-circle', IconInfoCircle],
  ['key', IconKey],
  ['leaf', IconLeaf],
  ['link', IconLink],
  ['lock', IconLock],
  ['logout', IconLogout],
  ['mail', IconMail],
  ['map-pin', IconMapPin],
  ['message', IconMessage],
  ['moon', IconMoon],
  ['package', IconPackage],
  ['pencil', IconPencil],
  ['photo', IconPhoto],
  ['plus', IconPlus],
  ['printer', IconPrinter],
  ['receipt', IconReceipt],
  ['refresh', IconRefresh],
  ['rocket', IconRocket],
  ['search', IconSearch],
  ['send', IconSend],
  ['settings', IconSettings],
  ['share', IconShare],
  ['shield', IconShield],
  ['shopping-bag', IconShoppingBag],
  ['sparkles', IconSparkles],
  ['speakerphone', IconSpeakerphone],
  ['star', IconStar],
  ['sun', IconSun],
  ['tag', IconTag],
  ['trash', IconTrash],
  ['trending-up', IconTrendingUp],
  ['truck', IconTruck],
  ['upload', IconUpload],
  ['user', IconUser],
  ['users', IconUsers],
  ['wallet', IconWallet],
  ['world', IconWorld],
  ['x', IconX],
];

function copyName(name: string): void {
  const text = `Icon${name
    .split('-')
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join('')}`;
  try {
    void navigator.clipboard.writeText(text);
  } catch {
    /* clipboard is optional */
  }
  toast({ text: `Copied ${text}.`, tone: 'good' });
}

export default function Icons(): React.JSX.Element {
  const [q, setQ] = useState('');
  const shown = GLYPHS.filter(([name]) => name.includes(q.trim().toLowerCase()));

  return (
    <>
      <PageHead
        title="Icons"
        subtitle="Tabler outline at a 2.1 stroke, always inside a pill. Icons are imported one by one, so the bundle only carries the ones a page uses."
      />
      <Stagger className="tg-bento">
        <KitTile
          title="In a pill"
          span={7}
          description="An icon never floats on its own. It sits in a Thumb (a colored pill), in a button, or next to a label at 16 to 18px."
        >
          <KitRow label="Thumb">
            <Thumb icon={IconPackage} tone="good" />
            <Thumb icon={IconPackage} tone="accent" />
            <Thumb icon={IconPackage} tone="bad" />
            <Thumb icon={IconPackage} tone="primary" />
            <Thumb icon={IconPackage} tone="ink" />
            <Thumb icon={IconPackage} tone="neutral" />
          </KitRow>
          <KitRow label="Sizes">
            <Thumb icon={IconTruck} size="md" />
            <Thumb icon={IconTruck} size="lg" tone="accent" />
            {/* xl fills its column at a 4:3 ratio, so the specimen needs a box
                to fill rather than the whole row. */}
            <div className="w-40">
              <Thumb icon={IconTruck} size="xl" tone="primary" />
            </div>
          </KitRow>
          <KitRow label="In a button">
            <Button icon={IconPlus} variant="primary">
              Add
            </Button>
            <Button iconOnly icon={IconSettings} aria-label="Settings" />
            <Button iconOnly round icon={IconBell} aria-label="Notifications" variant="accent" />
          </KitRow>
          <KitRow label="Inline">
            <span className="flex items-center gap-1.5">
              <Icon icon={IconTrendingUp} size={16} />
              Up 18% this month
            </span>
            <span className="tg-tiny flex items-center gap-1.5">
              <Icon icon={IconClock} size={14} />
              12 min ago
            </span>
          </KitRow>
        </KitTile>

        <KitTile title="Rules" span={5}>
          <ul className="tg-list tg-list--lined">
            <li>
              <span className="tg-list__note">
                Outline style only. Filled glyphs are for nothing.
              </span>
            </li>
            <li>
              <span className="tg-list__note">
                Stroke 2.1 at 18px, so lines match the 2px ink line.
              </span>
            </li>
            <li>
              <span className="tg-list__note">
                Decorative icons are aria-hidden; an icon-only button gets an aria-label and a
                tooltip.
              </span>
            </li>
            <li>
              <span className="tg-list__note">
                Pass the component, not a name: the bundle stays small and the type checker sees
                typos.
              </span>
            </li>
          </ul>
        </KitTile>

        <KitTile
          title="Glyphs used in this template"
          span={12}
          description="A sample of the set. Click a glyph to copy its import name."
        >
          <div className="mb-4 max-w-sm">
            <SearchInput
              placeholder="Search glyphs"
              aria-label="Search glyphs"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <div className="tg-kit__grid">
            {shown.map(([name, glyph]) => (
              <button
                key={name}
                type="button"
                className="tg-kit__glyph"
                onClick={() => copyName(name)}
              >
                <Thumb icon={glyph} tone="neutral" />
                <span>{name}</span>
              </button>
            ))}
          </div>
          {shown.length === 0 && (
            <KitNote>No glyph by that name here. The full set has over five thousand.</KitNote>
          )}
        </KitTile>
      </Stagger>
    </>
  );
}
