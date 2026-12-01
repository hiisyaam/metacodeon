import { createContext } from 'react';

import { type Axis, type Snapshot } from '@/lib/theme';

export interface CustomizerValue {
  state: Snapshot;
  set: (axis: Axis, value: string) => void;
  reset: () => void;
}

export const CustomizerCtx = createContext<CustomizerValue | null>(null);
