/*
 * Nav badges come from demo data, never from constants in the manifest. The
 * manifest names a badge key; this map resolves it from the demo world.
 */
import world from './world.json';

const stats = world.today_stats;

export const BADGES: Record<string, number> = {
  ordersToday: stats.ordersToday,
  reviewsWaiting: stats.reviewsWaiting,
  unreadMessages: stats.unreadMessages,
  campaignsEnding: stats.campaignsEnding,
  disputesOpen: stats.disputesOpen,
};

export function badgeFor(key: string | undefined): number | undefined {
  if (!key) return undefined;
  const n = BADGES[key];
  return n && n > 0 ? n : undefined;
}
