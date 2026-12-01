/*
 * Shell-level UI state: the command palette, the customizer drawer and the
 * mobile island. Provided once per shell; the chrome (palette, customizer,
 * toast region) is rendered here so every shell gets it.
 */
import { lazy, Suspense, useCallback, useMemo, useState } from 'react';

import { useHotkey } from '@/hooks/useHotkey';
import { usePresence } from '@/hooks/usePresence';

import { CommandPalette } from './CommandPalette';
import { ShellCtx, type ShellState } from './shellStore';
import { ToastRegion } from './ToastRegion';

const Customizer = lazy(() => import('./Customizer').then((m) => ({ default: m.Customizer })));

export function ShellProvider({ children }: { children: React.ReactNode }): React.JSX.Element {
  const [paletteOpen, setPalette] = useState(false);
  const [islandOpen, setIsland] = useState(false);

  // The customizer is held in the tree while it slides back off the canvas:
  // closing it only starts the exit, and the drawer itself says when it is over.
  const customizer = usePresence();

  const openPalette = useCallback(() => setPalette(true), []);
  const closePalette = useCallback(() => setPalette(false), []);
  const toggleIsland = useCallback((open?: boolean) => setIsland((v) => open ?? !v), []);

  const customizerOpen = customizer.open;
  const openCustomizer = customizer.show;
  const closeCustomizer = customizer.hide;

  useHotkey(
    'mod+k',
    useCallback((e: KeyboardEvent) => {
      e.preventDefault();
      setPalette((v) => !v);
    }, []),
    true,
  );

  const value = useMemo<ShellState>(
    () => ({
      paletteOpen,
      customizerOpen,
      islandOpen,
      openPalette,
      closePalette,
      openCustomizer,
      closeCustomizer,
      toggleIsland,
    }),
    [
      paletteOpen,
      customizerOpen,
      islandOpen,
      openPalette,
      closePalette,
      openCustomizer,
      closeCustomizer,
      toggleIsland,
    ],
  );

  return (
    <ShellCtx.Provider value={value}>
      {children}
      {paletteOpen && <CommandPalette onClose={closePalette} onCustomize={openCustomizer} />}
      {customizer.mounted && (
        <Suspense fallback={null}>
          <Customizer
            status={customizer.status}
            onClose={closeCustomizer}
            onExited={customizer.exited}
          />
        </Suspense>
      )}
      <ToastRegion />
    </ShellCtx.Provider>
  );
}
