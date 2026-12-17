import { isIos, isStandalone } from '../../../pwa/installLogic';

export type InstallInvite = 'prompt' | 'ios' | null;

/** Which install invitation the last onboarding screen shows (none when already installed). */
export function inviteMode(env: { canPrompt: boolean; standalone: boolean; ios: boolean }): InstallInvite {
  if (env.standalone) return null;
  if (env.canPrompt) return 'prompt';
  return env.ios ? 'ios' : null;
}

/** Reads the browser; every access is guarded so a missing API never throws. */
export function browserInviteEnv(canPrompt: boolean): { canPrompt: boolean; standalone: boolean; ios: boolean } {
  const nav = globalThis.navigator as (Navigator & { standalone?: boolean }) | undefined;
  return {
    canPrompt,
    standalone: isStandalone({
      displayModeStandalone: globalThis.matchMedia?.('(display-mode: standalone)').matches ?? false,
      navigatorStandalone: nav?.standalone,
    }),
    ios: isIos({ userAgent: nav?.userAgent ?? '', platform: nav?.platform ?? '', maxTouchPoints: nav?.maxTouchPoints ?? 0 }),
  };
}
