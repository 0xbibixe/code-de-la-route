import { useEffect, useSyncExternalStore } from 'react';
import { Icon } from '../ui/components/Icon';
import { getPwaToast, showPwaToast, subscribePwaToast } from './toastStore';

/** How long the "offline ready" note stays before fading out on its own. */
export const OFFLINE_TOAST_MS = 6000;

/** Small polite toast: "Hors-ligne prêt" once, or "Nouvelle version prête" with a reload button. */
export function PwaToast() {
  const toast = useSyncExternalStore(subscribePwaToast, getPwaToast, getPwaToast);

  useEffect(() => {
    if (toast?.kind !== 'offline-ready') return undefined;
    const timer = setTimeout(() => showPwaToast(null), OFFLINE_TOAST_MS);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <div className="toast-region" role="status" aria-live="polite">
      {toast && (
        <div className="toast">
          <Icon name={toast.kind === 'offline-ready' ? 'check' : 'review'} size={20} />
          <p className="toast__text">
            {toast.kind === 'offline-ready'
              ? 'Hors-ligne prêt : l’app marche maintenant sans connexion.'
              : 'Nouvelle version prête.'}
          </p>
          {toast.kind === 'need-refresh' && (
            <button type="button" className="toast__action" onClick={toast.reload}>
              Recharger
            </button>
          )}
          <button type="button" className="toast__close" aria-label="Fermer" onClick={() => showPwaToast(null)}>
            <span aria-hidden="true">×</span>
          </button>
        </div>
      )}
    </div>
  );
}
