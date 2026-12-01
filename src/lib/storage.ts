/*
 * tg:-prefixed localStorage helper. Schema-guarded, never throws: storage may be
 * blocked (private mode, embedded frames) and the app must run without it.
 */
const PREFIX = 'tg:';
const SCHEMA = '1';

function ls(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function get(key: string): string | null {
  try {
    return ls()?.getItem(PREFIX + key) ?? null;
  } catch {
    return null;
  }
}

export function set(key: string, value: string): void {
  try {
    ls()?.setItem(PREFIX + key, value);
  } catch {
    /* storage blocked: the attribute still applies for this session */
  }
}

export function remove(key: string): void {
  try {
    ls()?.removeItem(PREFIX + key);
  } catch {
    /* ignore */
  }
}

/** Wipe every tg: key whose schema is not the current one. Runs once at boot. */
export function guardSchema(keys: readonly string[]): void {
  const store = ls();
  if (!store) return;
  try {
    const schema = store.getItem(PREFIX + 'schema');
    if (schema && schema !== SCHEMA) keys.forEach((k) => store.removeItem(PREFIX + k));
    store.setItem(PREFIX + 'schema', SCHEMA);
  } catch {
    /* ignore */
  }
}

export function getJSON<T>(key: string, fallback: T): T {
  const raw = get(key);
  if (raw === null) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function setJSON(key: string, value: unknown): void {
  set(key, JSON.stringify(value));
}
