import { useState, useSyncExternalStore } from 'react';
import { useLearner } from '../store';
import { Button } from '../ui/components/Button';
import { Card } from '../ui/components/Card';
import { getDeferredPrompt, promptInstall, subscribeInstall } from './installEvents';
import {
  installMode,
  isDismissed,
  isIos,
  isStandalone,
  rememberDismissed,
  type DeviceInfo,
  type KeyValueStore,
} from './installLogic';

export interface InstallEnv {
  device: DeviceInfo;
  standalone: boolean;
  storage: KeyValueStore | undefined;
}

function browserEnv(): InstallEnv {
  const nav = globalThis.navigator as (Navigator & { standalone?: boolean }) | undefined;
  let storage: KeyValueStore | undefined;
  try {
    storage = globalThis.localStorage;
  } catch {
    storage = undefined;
  }
  return {
    device: { userAgent: nav?.userAgent ?? '', platform: nav?.platform ?? '', maxTouchPoints: nav?.maxTouchPoints ?? 0 },
    standalone: isStandalone({
      displayModeStandalone: globalThis.matchMedia?.('(display-mode: standalone)').matches ?? false,
      navigatorStandalone: nav?.standalone,
    }),
    storage,
  };
}

/** The iOS share glyph (square with an upward arrow), drawn inline so it matches the system one. */
function ShareGlyph() {
  return (
    <svg className="install__share" width="20" height="20" viewBox="0 0 24 24" role="img" aria-label="Partager">
      <path
        d="M12 3v12M7.5 7.5 12 3l4.5 4.5M8 10H6.5A1.5 1.5 0 0 0 5 11.5v8A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5v-8a1.5 1.5 0 0 0-1.5-1.5H16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Install invitation for Home, shown only after the first completed lesson: the native prompt
 * where the browser offers one, the "Ajouter à l'écran d'accueil" hint on iOS. Dismissal is remembered.
 */
export function InstallPrompt({ env }: { env?: InstallEnv }) {
  const [{ device, standalone, storage }] = useState(() => env ?? browserEnv());
  const [dismissed, setDismissed] = useState(() => isDismissed(storage));
  const deferred = useSyncExternalStore(subscribeInstall, getDeferredPrompt, getDeferredPrompt);
  const hasCompletedLesson = useLearner((s) => Object.keys(s.lessonDone).length > 0);

  const mode = installMode({ standalone, dismissed, hasCompletedLesson, canPrompt: deferred !== null, ios: isIos(device) });
  if (mode === null) return null;

  const dismiss = () => {
    rememberDismissed(storage);
    setDismissed(true);
  };

  return (
    <Card as="aside" className="install" aria-labelledby="install-title">
      <h2 id="install-title" className="section-title">
        Installe Pocket Academy
      </h2>
      {mode === 'prompt' ? (
        <>
          <p className="muted small">Ajoute l’app à ton écran d’accueil : elle s’ouvre en plein écran et marche hors ligne.</p>
          <div className="install__actions">
            <Button
              variant="primary"
              onClick={async () => {
                const outcome = await promptInstall();
                if (outcome === 'dismissed') dismiss();
              }}
            >
              Installer
            </Button>
            <Button variant="ghost" onClick={dismiss}>
              Plus tard
            </Button>
          </div>
        </>
      ) : (
        <>
          <p className="muted small">
            Sur iPhone ou iPad, dans Safari : touche <ShareGlyph /> <strong>Partager</strong>, puis{' '}
            <strong>« Ajouter à l’écran d’accueil »</strong>. L’app marchera aussi hors ligne.
          </p>
          <div className="install__actions">
            <Button variant="ghost" onClick={dismiss}>
              Compris
            </Button>
          </div>
        </>
      )}
    </Card>
  );
}
