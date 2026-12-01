import { useCallback, useState } from 'react';

import { getJSON, setJSON } from '@/lib/storage';

/** A tg:-prefixed, schema-guarded localStorage state hook. */
export function useLocalStorage<T>(
  key: string,
  initial: T,
): [T, (v: T | ((prev: T) => T)) => void] {
  const [value, setValue] = useState<T>(() => getJSON<T>(key, initial));
  const update = useCallback(
    (v: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const next = typeof v === 'function' ? (v as (p: T) => T)(prev) : v;
        setJSON(key, next);
        return next;
      });
    },
    [key],
  );
  return [value, update];
}
