/** Service-worker toast state, fed by registerPwa and read by <PwaToast />. */

export const OFFLINE_READY_SHOWN_KEY = 'pocket-academy-offline-ready-shown';

export type PwaToastState = { kind: 'offline-ready' } | { kind: 'need-refresh'; reload: () => void } | null;

let state: PwaToastState = null;
const listeners = new Set<() => void>();

export const getPwaToast = (): PwaToastState => state;

export function subscribePwaToast(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function showPwaToast(next: PwaToastState): void {
  state = next;
  listeners.forEach((l) => l());
}
