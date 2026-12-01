/*
 * Resolves the manifest's icon names (JSON cannot hold components) to Tabler
 * components. Only the icons named here reach the bundle.
 */
import {
  IconAlertTriangle,
  IconBook2,
  IconBriefcase,
  IconChartBar,
  IconCode,
  IconCreditCard,
  IconGitBranch,
  IconHome,
  IconLock,
  IconPackage,
  IconPalette,
  IconPhoto,
  IconPlayerPlay,
  IconSettings,
  IconShoppingBag,
  IconSpeakerphone,
  IconUser,
  IconUsers,
} from '@tabler/icons-react';

import { type IconComponent } from '@/components/ui/Icon';

export const NAV_ICONS: Record<string, IconComponent> = {
  home: IconHome,
  book: IconBook2,
  'git-branch': IconGitBranch,
  'player-play': IconPlayerPlay,
  code: IconCode,
  'shopping-bag': IconShoppingBag,
  package: IconPackage,
  users: IconUsers,
  speakerphone: IconSpeakerphone,
  'chart-bar': IconChartBar,
  'credit-card': IconCreditCard,
  photo: IconPhoto,
  briefcase: IconBriefcase,
  settings: IconSettings,
  palette: IconPalette,
  user: IconUser,
  lock: IconLock,
  'alert-triangle': IconAlertTriangle,
};

export function navIcon(name: string | undefined): IconComponent {
  return name ? (NAV_ICONS[name] ?? IconPackage) : IconPackage;
}
