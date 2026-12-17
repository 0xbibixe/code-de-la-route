import { useSyncExternalStore } from 'react';
import { getDeferredPrompt, promptInstall, subscribeInstall } from '../../../pwa/installEvents';
import { Button } from '../../components/Button';
import { browserInviteEnv, inviteMode } from './install';

/** Install invitation (native prompt where the browser offers one, the Safari hint on iOS); nothing otherwise. */
export function InstallInvite() {
  const deferred = useSyncExternalStore(subscribeInstall, getDeferredPrompt, getDeferredPrompt);
  const mode = inviteMode(browserInviteEnv(deferred !== null));
  if (mode === null) return null;
  return (
    <aside className="onb-install" aria-labelledby="onb-install-title">
      <h2 id="onb-install-title" className="onb-install__title">
        Garde l’app dans ta poche
      </h2>
      {mode === 'prompt' ? (
        <>
          <p className="onb-install__text">Ajoute-la à ton écran d’accueil : plein écran, et sans réseau.</p>
          <Button variant="secondary" onClick={() => void promptInstall()}>
            Installer l’app
          </Button>
        </>
      ) : (
        <p className="onb-install__text">
          Dans Safari, touche <strong>Partager</strong>, puis <strong>« Ajouter à l’écran d’accueil »</strong>.
        </p>
      )}
    </aside>
  );
}
