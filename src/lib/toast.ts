/*
 * Toast bus. Pages import no context (spec §7.5), so they call toast() here and
 * the shell's <ToastRegion> listens on window. Pure DOM events, no React.
 */
export type ToastTone = 'neutral' | 'good' | 'bad';

export interface ToastInput {
  title?: string;
  text: string;
  tone?: ToastTone;
  action?: { label: string; onClick?: () => void };
  duration?: number;
}

export interface ToastItem extends ToastInput {
  id: number;
}

let seq = 0;

export function toast(input: ToastInput | string): number {
  const item: ToastItem = {
    id: ++seq,
    ...(typeof input === 'string' ? { text: input } : input),
  };
  window.dispatchEvent(new CustomEvent<ToastItem>('tg:toast', { detail: item }));
  return item.id;
}

export function dismissToast(id: number): void {
  window.dispatchEvent(new CustomEvent<number>('tg:toast-dismiss', { detail: id }));
}
