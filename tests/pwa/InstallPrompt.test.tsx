import '@testing-library/jest-dom/vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createInitialState } from '../../src/engine/types';
import { InstallPrompt, type InstallEnv } from '../../src/pwa/InstallPrompt';
import { listenForInstallPrompt, setDeferredPrompt, type BeforeInstallPromptEvent } from '../../src/pwa/installEvents';
import { INSTALL_DISMISSED_KEY } from '../../src/pwa/installLogic';
import { PwaToast } from '../../src/pwa/PwaToast';
import { showPwaToast } from '../../src/pwa/toastStore';
import { useLearner } from '../../src/store';

const ANDROID: InstallEnv['device'] = { userAgent: 'Android Chrome', platform: 'Linux', maxTouchPoints: 5 };
const IPHONE: InstallEnv['device'] = { userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_2)', platform: 'iPhone', maxTouchPoints: 5 };

const env = (device: InstallEnv['device'], standalone = false): InstallEnv => ({ device, standalone, storage: localStorage });

function fakePromptEvent(outcome: 'accepted' | 'dismissed') {
  const event = new Event('beforeinstallprompt', { cancelable: true }) as BeforeInstallPromptEvent;
  const prompt = vi.fn(() => Promise.resolve());
  Object.assign(event, { prompt, userChoice: Promise.resolve({ outcome, platform: 'web' }) });
  return { event, prompt };
}

beforeEach(() => {
  localStorage.clear();
  setDeferredPrompt(null);
  useLearner.setState({ ...createInitialState(), lessonDone: { 'claude-101.0': { score: 1, at: 1 } } });
});
afterEach(cleanup);

describe('InstallPrompt', () => {
  it('stays hidden before the first completed lesson', () => {
    useLearner.setState({ ...createInitialState() });
    setDeferredPrompt(fakePromptEvent('accepted').event);
    render(<InstallPrompt env={env(ANDROID)} />);
    expect(screen.queryByRole('heading', { name: /installe/i })).toBeNull();
  });

  it('captures beforeinstallprompt and triggers the native dialog', async () => {
    const stop = listenForInstallPrompt(window);
    const { event, prompt } = fakePromptEvent('accepted');
    render(<InstallPrompt env={env(ANDROID)} />);
    expect(screen.queryByRole('button', { name: 'Installer' })).toBeNull();
    act(() => void window.dispatchEvent(event));
    expect(event.defaultPrevented).toBe(true);
    await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Installer' })));
    expect(prompt).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('button', { name: 'Installer' })).toBeNull();
    stop();
  });

  it('"Plus tard" hides the card and is remembered', () => {
    setDeferredPrompt(fakePromptEvent('accepted').event);
    render(<InstallPrompt env={env(ANDROID)} />);
    fireEvent.click(screen.getByRole('button', { name: 'Plus tard' }));
    expect(screen.queryByRole('heading', { name: /installe/i })).toBeNull();
    expect(localStorage.getItem(INSTALL_DISMISSED_KEY)).toBe('1');
    cleanup();
    render(<InstallPrompt env={env(ANDROID)} />);
    expect(screen.queryByRole('heading', { name: /installe/i })).toBeNull();
  });

  it('shows the iOS hint with the share icon when not installed', () => {
    render(<InstallPrompt env={env(IPHONE)} />);
    expect(screen.getByText(/Ajouter à l’écran d’accueil/)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Partager' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Compris' }));
    expect(localStorage.getItem(INSTALL_DISMISSED_KEY)).toBe('1');
  });

  it('stays hidden once running standalone', () => {
    render(<InstallPrompt env={env(IPHONE, true)} />);
    expect(screen.queryByRole('heading', { name: /installe/i })).toBeNull();
  });
});

describe('PwaToast', () => {
  afterEach(() => showPwaToast(null));

  it('announces offline readiness politely and can be closed', () => {
    render(<PwaToast />);
    act(() => showPwaToast({ kind: 'offline-ready' }));
    expect(screen.getByRole('status')).toHaveTextContent(/Hors-ligne prêt/);
    fireEvent.click(screen.getByRole('button', { name: 'Fermer' }));
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  it('offers a reload when a new version is waiting', () => {
    const reload = vi.fn();
    render(<PwaToast />);
    act(() => showPwaToast({ kind: 'need-refresh', reload }));
    expect(screen.getByRole('status')).toHaveTextContent('Nouvelle version prête');
    fireEvent.click(screen.getByRole('button', { name: 'Recharger' }));
    expect(reload).toHaveBeenCalledTimes(1);
  });
});
