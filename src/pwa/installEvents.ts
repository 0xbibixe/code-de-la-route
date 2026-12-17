/**
 * Keeps the browser's `beforeinstallprompt` event (Chromium only) so the install card can
 * trigger it later. Listening starts at boot: the event can fire before Home is mounted.
 */

export interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

let deferred: BeforeInstallPromptEvent | null = null;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

export const getDeferredPrompt = (): BeforeInstallPromptEvent | null => deferred;

export function subscribeInstall(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setDeferredPrompt(event: BeforeInstallPromptEvent | null): void {
  deferred = event;
  notify();
}

/** Show the native dialog once; the event cannot be reused afterwards. */
export async function promptInstall(): Promise<'accepted' | 'dismissed' | 'unavailable'> {
  const event = deferred;
  if (!event) return 'unavailable';
  setDeferredPrompt(null);
  await event.prompt();
  const { outcome } = await event.userChoice;
  return outcome;
}

export function listenForInstallPrompt(target: Window = window): () => void {
  const onPrompt = (e: Event) => {
    e.preventDefault(); // keep the mini-infobar away: we offer our own card at the right moment
    setDeferredPrompt(e as BeforeInstallPromptEvent);
  };
  const onInstalled = () => setDeferredPrompt(null);
  target.addEventListener('beforeinstallprompt', onPrompt);
  target.addEventListener('appinstalled', onInstalled);
  return () => {
    target.removeEventListener('beforeinstallprompt', onPrompt);
    target.removeEventListener('appinstalled', onInstalled);
  };
}
