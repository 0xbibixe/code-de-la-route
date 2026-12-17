import { fireEvent, screen, waitFor } from '@testing-library/react';
import { expect } from 'vitest';

const slow = { timeout: 4000 };

export const choose = async (name: RegExp, role: 'radio' | 'checkbox' = 'radio') =>
  fireEvent.click(await screen.findByRole(role, { name }, slow));
export const proceed = async (name: RegExp = /^continuer$/i) => {
  await waitFor(() => expect(screen.getByRole('button', { name })).toBeEnabled(), slow);
  fireEvent.click(screen.getByRole('button', { name }));
};

/** Drives the whole onboarding with the given answers, down to the app's home screen. */
export async function completeOnboarding(opts: { exam?: RegExp; level?: RegExp; goal?: RegExp; name?: string } = {}) {
  await proceed(/^commencer$/i);
  await choose(opts.exam ?? /ce mois-ci/i);
  await proceed();
  await choose(opts.level ?? /déjà des notions/i);
  await proceed();
  await proceed(); // reasons (optional)
  if (opts.name) fireEvent.change(await screen.findByLabelText(/prénom/i, undefined, slow), { target: { value: opts.name } });
  await proceed(); // name (optional)
  await choose(opts.goal ?? /15 min/i);
  await proceed();
  await proceed(/commencer à apprendre/i);
}
