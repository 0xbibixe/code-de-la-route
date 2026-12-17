import { registerSW } from 'virtual:pwa-register';
import { listenForInstallPrompt } from './installEvents';
import { wirePwa } from './pwaWiring';

/**
 * Boot-time PWA wiring (imported by main.tsx only, so tests never load the virtual module).
 * The update logic itself lives in pwaWiring.ts (registerType 'prompt', unit-tested).
 */
export function registerPwa(): void {
  listenForInstallPrompt();
  if (!('serviceWorker' in navigator)) return;
  wirePwa(registerSW);
}
