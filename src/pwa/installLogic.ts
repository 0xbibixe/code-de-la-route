/** Pure install-prompt rules, kept free of DOM globals so they are unit-testable. */

export const INSTALL_DISMISSED_KEY = 'pocket-academy-install-dismissed';

export type KeyValueStore = Pick<Storage, 'getItem' | 'setItem'>;

export interface DeviceInfo {
  userAgent: string;
  platform: string;
  maxTouchPoints: number;
}

/** iPhone/iPod/iPad, including iPadOS which reports a Mac user agent but has touch. */
export function isIos({ userAgent, platform, maxTouchPoints }: DeviceInfo): boolean {
  if (/iPad|iPhone|iPod/.test(userAgent)) return true;
  return platform === 'MacIntel' && maxTouchPoints > 1;
}

export function isStandalone(o: { displayModeStandalone: boolean; navigatorStandalone?: boolean }): boolean {
  return o.displayModeStandalone || o.navigatorStandalone === true;
}

export function isDismissed(store: KeyValueStore | undefined): boolean {
  try {
    return store?.getItem(INSTALL_DISMISSED_KEY) === '1';
  } catch {
    return false;
  }
}

export function rememberDismissed(store: KeyValueStore | undefined): void {
  try {
    store?.setItem(INSTALL_DISMISSED_KEY, '1');
  } catch {
    // Storage unavailable: the card will simply come back next visit.
  }
}

export type InstallMode = 'prompt' | 'ios' | null;

export interface InstallContext {
  standalone: boolean;
  dismissed: boolean;
  hasCompletedLesson: boolean;
  /** The browser fired beforeinstallprompt and we kept the event. */
  canPrompt: boolean;
  ios: boolean;
}

/** Which install invitation to show, if any. Never before the first completed lesson. */
export function installMode(c: InstallContext): InstallMode {
  if (c.standalone || c.dismissed || !c.hasCompletedLesson) return null;
  if (c.canPrompt) return 'prompt';
  if (c.ios) return 'ios';
  return null;
}
