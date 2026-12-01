/** ⌘ on Apple platforms, Ctrl elsewhere; read once. */
export const MOD_KEY: string =
  typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘' : 'Ctrl';
