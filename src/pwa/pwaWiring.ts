import { readPref, writePref } from '../ui/lib/prefs';
import { OFFLINE_READY_SHOWN_KEY, showPwaToast } from './toastStore';

/** Subset of virtual:pwa-register's options used here (kept local so tests never load the virtual module). */
export interface RegisterSWOptions {
  immediate?: boolean;
  onNeedRefresh?: () => void;
  onOfflineReady?: () => void;
  onRegisterError?: (error: unknown) => void;
}

export type UpdateSW = (reloadPage?: boolean) => Promise<void>;
export type RegisterSW = (options?: RegisterSWOptions) => UpdateSW;

/**
 * registerType 'prompt': a new version waits until the learner taps "Recharger", so an update
 * never reloads the page in the middle of a lesson. updateSW(true) tells the waiting worker to
 * skip waiting, then reloads once it controls the page.
 */
export function wirePwa(registerSW: RegisterSW): void {
  const updateSW = registerSW({
    immediate: true,
    onOfflineReady() {
      if (readPref(OFFLINE_READY_SHOWN_KEY) === '1') return;
      writePref(OFFLINE_READY_SHOWN_KEY, '1');
      showPwaToast({ kind: 'offline-ready' });
    },
    onNeedRefresh() {
      showPwaToast({ kind: 'need-refresh', reload: () => void updateSW(true) });
    },
    onRegisterError(error: unknown) {
      console.error('[Pocket Academy] service worker non enregistré :', error);
    },
  });
}
