import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createInitialState } from '../../src/engine/types';
import { useLearner } from '../../src/store';
import { setDeferredPrompt, type BeforeInstallPromptEvent } from '../../src/pwa/installEvents';
import { inviteMode } from '../../src/ui/pages/onboarding/install';
import { Onboarding } from '../../src/ui/pages/onboarding/Onboarding';
import { commitOnboarding, skipOnboarding } from '../../src/ui/pages/onboarding/commit';
import { PREF_KEYS, readPref } from '../../src/ui/lib/prefs';
import { recommendThemes } from '../../src/engine/profile';
import { renderApp } from './render';
import { choose, completeOnboarding, proceed } from './onboardingFlow';

const slow = { timeout: 4000 };

afterEach(() => {
  vi.useRealTimers();
  setDeferredPrompt(null);
  vi.unstubAllGlobals();
});

const startFresh = () => {
  localStorage.removeItem(PREF_KEYS.onboarded);
  useLearner.setState({ ...createInitialState(), profile: undefined });
};

describe('onboarding flow (in the app)', () => {
  it('shows the splash, then the welcome screen without HUD or tab bar', async () => {
    startFresh();
    renderApp('/', []);
    expect(screen.getByRole('main', { name: 'Permis Pocket' })).toBeInTheDocument();
    expect(await screen.findByRole('button', { name: /^commencer$/i }, slow)).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(/copilote/i);
    expect(screen.queryByRole('navigation', { name: /navigation principale/i })).toBeNull();
    expect(screen.queryByRole('progressbar')).toBeNull();
  });

  it('runs the full path and persists goal, profile and the onboarded flag', async () => {
    startFresh();
    renderApp('/', []);
    await completeOnboarding({ exam: /cette semaine/i, level: /jamais ouvert/i, goal: /20 min/i, name: '  Léa ' });
    expect(await screen.findByRole('progressbar', { name: /objectif du jour/i }, slow)).toHaveAttribute('aria-valuemax', '50');
    const s = useLearner.getState();
    expect(s.settings.dailyGoalXp).toBe(50);
    expect(s.profile).toMatchObject({ examWhen: 'week', level: 'novice', name: 'Léa', recommended: recommendThemes('novice', 'week') });
    expect(readPref(PREF_KEYS.onboarded)).toBe('1');
  });

  it('Passer la présentation leaves with the default goal and no profile', async () => {
    startFresh();
    renderApp('/', []);
    fireEvent.click(await screen.findByRole('button', { name: /passer la présentation/i }, slow));
    expect(await screen.findByRole('navigation', { name: /navigation principale/i })).toBeInTheDocument();
    expect(useLearner.getState().profile).toBeUndefined();
    expect(useLearner.getState().settings.dailyGoalXp).toBe(30);
  });
});

describe('onboarding screens', () => {
  const mount = (onComplete = vi.fn()) => {
    render(<Onboarding splashMs={0} onComplete={onComplete} onSkip={vi.fn()} />);
    return onComplete;
  };

  it('exposes a progressbar with a value that advances, and a back arrow', async () => {
    mount();
    fireEvent.click(screen.getByRole('button', { name: /^commencer$/i }));
    const bar = await screen.findByRole('progressbar', { name: /progression/i }, slow);
    expect(bar).toHaveAttribute('aria-valuemin', '0');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
    const first = Number(bar.getAttribute('aria-valuenow'));
    expect(bar).toHaveAttribute('aria-valuetext', 'Étape 1 sur 7');
    await choose(/ce mois-ci/i);
    await proceed();
    await screen.findByRole('radio', { name: /notions/i }, slow);
    expect(Number(screen.getByRole('progressbar').getAttribute('aria-valuenow'))).toBeGreaterThan(first);
    fireEvent.click(screen.getByRole('button', { name: 'Retour' }));
    expect(await screen.findByRole('radio', { name: /ce mois-ci/i }, slow)).toBeChecked();
  });

  it('the CTA stays disabled until a choice is made', async () => {
    mount();
    fireEvent.click(screen.getByRole('button', { name: /^commencer$/i }));
    await screen.findByRole('radiogroup', undefined, slow).catch(() => undefined);
    const cta = await screen.findByRole('button', { name: /^continuer$/i }, slow);
    expect(cta).toBeDisabled();
    await choose(/je ne sais pas/i);
    expect(cta).toBeEnabled();
  });

  it('reasons are optional checkboxes that can be toggled', async () => {
    mount();
    fireEvent.click(screen.getByRole('button', { name: /^commencer$/i }));
    await choose(/cette semaine/i);
    await proceed();
    await choose(/révise/i);
    await proceed();
    const work = await screen.findByRole('checkbox', { name: /travail/i }, slow);
    expect(screen.getByRole('button', { name: /^continuer$/i })).toBeEnabled();
    fireEvent.click(work);
    expect(work).toBeChecked();
    fireEvent.click(work);
    expect(work).not.toBeChecked();
  });

  it('marks one goal as suggested from the exam horizon without selecting it', async () => {
    mount();
    fireEvent.click(screen.getByRole('button', { name: /^commencer$/i }));
    await choose(/cette semaine/i);
    await proceed();
    await choose(/déjà des notions/i);
    await proceed();
    await proceed();
    await proceed();
    const radio = await screen.findByRole('radio', { name: /20 min/i }, slow);
    expect(within(radio.closest('label')!).getByText('Conseillé')).toBeInTheDocument();
    expect(screen.getAllByRole('radio').every((r) => !(r as HTMLInputElement).checked)).toBe(true);
  });

  it('prepares for 1.5 s on its own, then shows the recap with countdown and themes, and calls onComplete once', async () => {
    const onComplete = mount();
    fireEvent.click(screen.getByRole('button', { name: /^commencer$/i }));
    await choose(/ce mois-ci/i);
    await proceed();
    await choose(/jamais ouvert/i);
    await proceed();
    await proceed();
    await proceed();
    await choose(/10 min/i);
    await proceed();
    expect(await screen.findByText(/préparation de ton parcours/i, undefined, slow)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /continuer/i })).toBeNull();
    expect(await screen.findByText(/ton parcours est prêt/i, undefined, { timeout: 5000 })).toBeInTheDocument();
    expect(screen.getByText(/environ 30 jours/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /pour bien démarrer/i })).toBeInTheDocument();
    expect(screen.getByText('Dispositions légales en matière de circulation routière')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /commencer à apprendre/i }));
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(onComplete.mock.calls[0]![0].answers).toMatchObject({ examWhen: 'month', level: 'novice', goal: 20 });
  });

  it('Enter submits the form (continue) when an answer is selected, not before', async () => {
    mount();
    fireEvent.keyDown(document.body, { key: 'Enter' });
    await screen.findByRole('radio', { name: /ce mois-ci/i }, slow);
    fireEvent.keyDown(document.body, { key: 'Enter' });
    await new Promise((r) => setTimeout(r, 400));
    expect(screen.getByRole('radio', { name: /ce mois-ci/i })).toBeInTheDocument();
    await choose(/ce mois-ci/i);
    fireEvent.keyDown(document.body, { key: 'Enter' });
    expect(await screen.findByRole('radio', { name: /notions/i }, slow)).toBeInTheDocument();
    // Keys pressed on a control are left to the control.
    fireEvent.keyDown(screen.getByRole('button', { name: /^continuer$/i }), { key: 'Enter' });
    expect(screen.getByRole('radio', { name: /notions/i })).toBeInTheDocument();
  });

  it('submitting the form with an unanswered required step does nothing', async () => {
    mount();
    fireEvent.click(screen.getByRole('button', { name: /^commencer$/i }));
    const form = (await screen.findByRole('radio', { name: /ce mois-ci/i }, slow)).closest('form')!;
    fireEvent.submit(form);
    await new Promise((r) => setTimeout(r, 400));
    expect(screen.getByRole('radio', { name: /ce mois-ci/i })).toBeInTheDocument();
  });

  it('shows a splash first when splashMs > 0, then the welcome screen', async () => {
    render(<Onboarding splashMs={30} onComplete={vi.fn()} onSkip={vi.fn()} />);
    expect(screen.getByText('Permis Pocket')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /commencer/i })).toBeNull();
    await waitFor(() => expect(screen.getByRole('button', { name: /^commencer$/i })).toBeInTheDocument());
  });

  it('greets the learner by name on the recap when one was given', async () => {
    mount();
    fireEvent.click(screen.getByRole('button', { name: /^commencer$/i }));
    await choose(/je ne sais pas/i);
    await proceed();
    await choose(/déjà des notions/i);
    await proceed();
    await proceed();
    fireEvent.change(await screen.findByLabelText(/prénom/i, undefined, slow), { target: { value: 'Sam' } });
    await proceed();
    await choose(/^5 min/i);
    await proceed();
    expect(await screen.findByText(/prêt, sam/i, undefined, { timeout: 5000 })).toBeInTheDocument();
    expect(screen.queryByText(/avant ton examen/i)).toBeNull();
  });
});

describe('install invitation', () => {
  it('inviteMode: nothing when installed, native prompt first, iOS hint otherwise', () => {
    expect(inviteMode({ canPrompt: true, standalone: true, ios: false })).toBeNull();
    expect(inviteMode({ canPrompt: true, standalone: false, ios: true })).toBe('prompt');
    expect(inviteMode({ canPrompt: false, standalone: false, ios: true })).toBe('ios');
    expect(inviteMode({ canPrompt: false, standalone: false, ios: false })).toBeNull();
  });

  const reachRecap = async () => {
    render(<Onboarding splashMs={0} onComplete={vi.fn()} onSkip={vi.fn()} />);
    fireEvent.click(screen.getByRole('button', { name: /^commencer$/i }));
    await choose(/ce mois-ci/i);
    await proceed();
    await choose(/notions/i);
    await proceed();
    await proceed();
    await proceed();
    await choose(/15 min/i);
    await proceed();
    await screen.findByText(/ton parcours est prêt/i, undefined, { timeout: 5000 });
  };

  it('offers the native install prompt when the browser provides one', async () => {
    const prompt = vi.fn().mockResolvedValue(undefined);
    await reachRecap();
    expect(screen.queryByRole('complementary')).toBeNull();
    act(() => {
      setDeferredPrompt({ prompt, userChoice: Promise.resolve({ outcome: 'accepted', platform: 'web' }) } as unknown as BeforeInstallPromptEvent);
    });
    fireEvent.click(await screen.findByRole('button', { name: /installer l’app/i }));
    await waitFor(() => expect(prompt).toHaveBeenCalled());
  });

  it('shows the Safari hint on iOS', async () => {
    vi.stubGlobal('navigator', { userAgent: 'iPhone', platform: 'iPhone', maxTouchPoints: 5 });
    await reachRecap();
    expect(screen.getByRole('complementary')).toHaveTextContent(/ajouter à l’écran d’accueil/i);
  });
});

describe('commit', () => {
  it('commitOnboarding writes goal, profile and flag; skipOnboarding only goal default and flag', () => {
    startFresh();
    commitOnboarding({ answers: { examWhen: 'soon', level: 'revision', reasons: ['job'], name: 'Zoé', goal: 10 } }, 5000);
    expect(useLearner.getState().settings.dailyGoalXp).toBe(10);
    expect(useLearner.getState().profile).toMatchObject({ examWhen: 'soon', name: 'Zoé', completedAt: 5000 });
    expect(readPref(PREF_KEYS.onboarded)).toBe('1');
    startFresh();
    useLearner.setState({ settings: { ...useLearner.getState().settings, dailyGoalXp: 50 } });
    skipOnboarding();
    expect(useLearner.getState().settings.dailyGoalXp).toBe(30);
    expect(readPref(PREF_KEYS.onboarded)).toBe('1');
  });
});
