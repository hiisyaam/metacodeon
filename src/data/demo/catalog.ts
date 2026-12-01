/*
 * Product categories map to a Tabler glyph and a pill tone, so a product row
 * has a picture without a raster image.
 */
import {
  IconCandle,
  IconDroplet,
  IconHanger,
  IconLamp,
  IconMug,
  IconNotebook,
  IconPlant,
  IconShoppingBag,
} from '@tabler/icons-react';

import { type IconComponent } from '@/components/ui/Icon';

export type ThumbTone = 'good' | 'accent' | 'bad' | 'primary' | 'ink' | 'neutral';

const ICONS: Record<string, IconComponent> = {
  Bags: IconShoppingBag,
  Kitchen: IconMug,
  Stationery: IconNotebook,
  Home: IconCandle,
  Textiles: IconHanger,
  Bath: IconDroplet,
  Garden: IconPlant,
  Lighting: IconLamp,
};

const TONES: Record<string, ThumbTone> = {
  Bags: 'accent',
  Kitchen: 'good',
  Stationery: 'neutral',
  Home: 'bad',
  Textiles: 'primary',
  Bath: 'good',
  Garden: 'good',
  Lighting: 'accent',
};

export function categoryIcon(category: string): IconComponent {
  return ICONS[category] ?? IconShoppingBag;
}

export function categoryTone(category: string): ThumbTone {
  return TONES[category] ?? 'neutral';
}

export const CATEGORIES = Object.keys(ICONS);
