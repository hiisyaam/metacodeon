import { createContext } from 'react';

export interface ShellState {
  paletteOpen: boolean;
  customizerOpen: boolean;
  islandOpen: boolean;
  openPalette: () => void;
  closePalette: () => void;
  openCustomizer: () => void;
  closeCustomizer: () => void;
  toggleIsland: (open?: boolean) => void;
}

export const ShellCtx = createContext<ShellState | null>(null);
