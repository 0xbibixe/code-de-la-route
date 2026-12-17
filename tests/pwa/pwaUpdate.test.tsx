import '@testing-library/jest-dom/vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PwaToast } from '../../src/pwa/PwaToast';
import { wirePwa, type RegisterSWOptions } from '../../src/pwa/pwaWiring';
import { getPwaToast, OFFLINE_READY_SHOWN_KEY, showPwaToast } from '../../src/pwa/toastStore';

/** Fake virtual:pwa-register: captures the callbacks and the update function. */
function fakeRegister() {
  const updateSW = vi.fn((_reload?: boolean) => Promise.resolve());
  let options: RegisterSWOptions = {};
  const register = vi.fn((o: RegisterSWOptions = {}) => {
    options = o;
    return updateSW;
  });
  return { register, updateSW, options: () => options };
}

beforeEach(() => {
  localStorage.clear();
  showPwaToast(null);
});
afterEach(cleanup);

describe('PWA update (registerType prompt)', () => {
  it('vite config uses the prompt strategy and never skips waiting on its own', () => {
    const config = readFileSync(resolve(process.cwd(), 'vite.config.ts'), 'utf8');
    expect(config).toMatch(/registerType:\s*'prompt'/);
    expect(config).not.toMatch(/skipWaiting:\s*true/);
  });

  it('a waiting worker shows "Nouvelle version prête" and does not reload by itself', () => {
    const fake = fakeRegister();
    wirePwa(fake.register);
    expect(fake.register).toHaveBeenCalledWith(expect.objectContaining({ immediate: true }));
    render(<PwaToast />);
    act(() => fake.options().onNeedRefresh?.());
    expect(screen.getByText('Nouvelle version prête.')).toBeInTheDocument();
    expect(fake.updateSW).not.toHaveBeenCalled();
  });

  it('"Recharger" activates the new worker and reloads (updateSW(true))', () => {
    const fake = fakeRegister();
    wirePwa(fake.register);
    render(<PwaToast />);
    act(() => fake.options().onNeedRefresh?.());
    fireEvent.click(screen.getByRole('button', { name: 'Recharger' }));
    expect(fake.updateSW).toHaveBeenCalledWith(true);
  });

  it('closing the toast dismisses the update without reloading', () => {
    const fake = fakeRegister();
    wirePwa(fake.register);
    render(<PwaToast />);
    act(() => fake.options().onNeedRefresh?.());
    fireEvent.click(screen.getByRole('button', { name: 'Fermer' }));
    expect(getPwaToast()).toBeNull();
    expect(fake.updateSW).not.toHaveBeenCalled();
  });

  it('offline-ready toast shows once per device', () => {
    const fake = fakeRegister();
    wirePwa(fake.register);
    act(() => fake.options().onOfflineReady?.());
    expect(getPwaToast()).toEqual({ kind: 'offline-ready' });
    expect(localStorage.getItem(OFFLINE_READY_SHOWN_KEY)).toBe('1');
    showPwaToast(null);
    act(() => fake.options().onOfflineReady?.());
    expect(getPwaToast()).toBeNull();
  });

  it('a registration error is logged, not thrown', () => {
    const fake = fakeRegister();
    const spy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    wirePwa(fake.register);
    fake.options().onRegisterError?.(new Error('boom'));
    expect(spy).toHaveBeenCalledWith(expect.stringContaining('service worker'), expect.any(Error));
    spy.mockRestore();
  });
});
