import { useEffect, useSyncExternalStore } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useLearner } from '../../store';
import { applyReducedMotion, PREF_KEYS, readPref, subscribePrefs } from '../lib/prefs';
import { Welcome } from '../pages/Welcome';
import { TabBar } from './TabBar';
import { TopBar } from './TopBar';

const readOnboarded = () => readPref(PREF_KEYS.onboarded);

export function AppLayout() {
  const reduced = useLearner((s) => s.settings.reducedMotion);
  const regen = useLearner((s) => s.regen);
  const onboarded = useSyncExternalStore(subscribePrefs, readOnboarded) === '1';
  const { pathname } = useLocation();

  // Block bodies: the persisted store's actions return a Promise, which an effect must not return.
  useEffect(() => {
    applyReducedMotion(reduced);
  }, [reduced]);
  useEffect(() => {
    regen();
  }, [regen, pathname]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // First run: the welcome screen is full screen, without HUD or tab bar.
  if (!onboarded && pathname === '/') {
    return <Welcome />;
  }

  return (
    <div className="app">
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      <TabBar />
      <div className="app__column">
        <TopBar />
        <main id="contenu" className="app__main" tabIndex={-1}>
          <div key={pathname} className="page-enter">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
