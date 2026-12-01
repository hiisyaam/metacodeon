import { IconAlertTriangle, IconCheck, IconInfoCircle, IconX } from '@tabler/icons-react';
import { useCallback, useEffect, useRef, useState } from 'react';

import { Icon } from '@/components/ui/Icon';
import { cx } from '@/lib/cx';
import { type ToastItem } from '@/lib/toast';

const ICONS = { neutral: IconInfoCircle, good: IconCheck, bad: IconAlertTriangle };

/** Backstop in case the exit animation never fires (a hidden tab, say). */
const EXIT_FALLBACK = 600;

/** Fixed chrome. The region never animates; each toast slides in and out on its own. */
export function ToastRegion(): React.JSX.Element {
  const [items, setItems] = useState<ToastItem[]>([]);
  const [leaving, setLeaving] = useState<number[]>([]);
  const timers = useRef(new Map<number, number>());

  const clearTimer = useCallback((id: number) => {
    const t = timers.current.get(id);
    if (t !== undefined) window.clearTimeout(t);
    timers.current.delete(id);
  }, []);

  const remove = useCallback(
    (id: number) => {
      clearTimer(id);
      setItems((list) => list.filter((t) => t.id !== id));
      setLeaving((list) => list.filter((n) => n !== id));
    },
    [clearTimer],
  );

  /** Starts the exit; `remove` runs when it ends, or on the backstop. */
  const dismiss = useCallback(
    (id: number) => {
      clearTimer(id);
      setLeaving((list) => (list.includes(id) ? list : [...list, id]));
      timers.current.set(
        id,
        window.setTimeout(() => remove(id), EXIT_FALLBACK),
      );
    },
    [clearTimer, remove],
  );

  useEffect(() => {
    const pending = timers.current;
    const onToast = (e: Event): void => {
      const item = (e as CustomEvent<ToastItem>).detail;
      setItems((list) => [...list.slice(-3), item]);
      pending.set(
        item.id,
        window.setTimeout(() => dismiss(item.id), item.duration ?? 5000),
      );
    };
    const onDismiss = (e: Event): void => dismiss((e as CustomEvent<number>).detail);
    window.addEventListener('tg:toast', onToast);
    window.addEventListener('tg:toast-dismiss', onDismiss);
    return () => {
      window.removeEventListener('tg:toast', onToast);
      window.removeEventListener('tg:toast-dismiss', onDismiss);
      pending.forEach((t) => window.clearTimeout(t));
      pending.clear();
    };
  }, [dismiss]);

  return (
    <div className="tg-toasts" aria-live="polite" aria-atomic="false">
      {items.map((t) => {
        const out = leaving.includes(t.id);
        return (
          <div
            key={t.id}
            className={cx(
              'tg-toast',
              t.tone && t.tone !== 'neutral' && `tg-toast--${t.tone}`,
              out && 'tg-toast--out',
            )}
            role="status"
            onAnimationEnd={(e) => {
              if (out && e.target === e.currentTarget) remove(t.id);
            }}
          >
            <Icon icon={ICONS[t.tone ?? 'neutral']} />
            <div className="tg-toast__text">
              {t.title && <b>{t.title}</b>}
              {t.text}
            </div>
            {t.action && (
              <button
                type="button"
                className="tg-toast__action"
                onClick={() => {
                  t.action?.onClick?.();
                  dismiss(t.id);
                }}
              >
                {t.action.label}
              </button>
            )}
            <button
              type="button"
              className="tg-toast__close"
              onClick={() => dismiss(t.id)}
              aria-label="Dismiss"
            >
              <Icon icon={IconX} size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
