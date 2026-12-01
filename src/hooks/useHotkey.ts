import { useEffect } from 'react';

/**
 * Binds a key combo like "mod+k" or "escape". `mod` is ⌘ on macOS and Ctrl elsewhere.
 * Ignores keystrokes inside editable fields unless `global` is set.
 */
export function useHotkey(
  combo: string,
  handler: (e: KeyboardEvent) => void,
  global = false,
): void {
  useEffect(() => {
    const parts = combo.toLowerCase().split('+');
    const key = parts[parts.length - 1] ?? '';
    const needMod = parts.includes('mod');
    const needShift = parts.includes('shift');
    const onKey = (e: KeyboardEvent): void => {
      const mod = e.metaKey || e.ctrlKey;
      if (needMod !== mod && needMod) return;
      if (needShift !== e.shiftKey) return;
      if (e.key.toLowerCase() !== key) return;
      if (!global && !needMod) {
        const t = e.target as HTMLElement | null;
        if (t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName))) return;
      }
      handler(e);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [combo, handler, global]);
}
