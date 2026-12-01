import { useContext } from 'react';

import { ShellCtx, type ShellState } from './shellStore';

export function useShell(): ShellState {
  const v = useContext(ShellCtx);
  if (!v) throw new Error('useShell must be used inside a shell');
  return v;
}
