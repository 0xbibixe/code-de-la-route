import { expect, test } from '@playwright/test';
import { collectErrors, ONBOARDED_KEY, STORE_KEY } from './helpers';

test.use({ viewport: { width: 390, height: 844 } });

test('onboarding: full path at 390x844, keyboard Enter, persistence and reload', async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto('./');
  const next = page.getByRole('button', { name: 'Continuer', exact: true });

  // Splash, then welcome with the mascot bubble.
  await expect(page.getByRole('status').filter({ hasText: /copilote/ })).toBeVisible();
  await expect(page.getByRole('progressbar')).toHaveCount(0);
  await page.getByRole('button', { name: 'Commencer', exact: true }).click();

  // Exam: CTA disabled until a card is picked; Enter continues.
  const bar = page.getByRole('progressbar', { name: /progression/i });
  await expect(next).toBeDisabled();
  const p1 = Number(await bar.getAttribute('aria-valuenow'));
  await page.getByRole('radio', { name: /Cette semaine/ }).check();
  await expect(next).toBeEnabled();
  await page.keyboard.press('Enter');

  // Level (Enter from a focused radio submits the form).
  await expect(page.locator('.onb-bubble')).toHaveText(/niveau/);
  await page.getByRole('radio', { name: /jamais ouvert/ }).check();
  await page.keyboard.press('Enter');
  expect(Number(await bar.getAttribute('aria-valuenow'))).toBeGreaterThan(p1);

  // Reasons (optional), back arrow, forward again.
  await page.getByRole('checkbox', { name: /travail/ }).check();
  await page.getByRole('button', { name: 'Retour' }).click();
  await expect(page.getByRole('radio', { name: /jamais ouvert/ })).toBeChecked();
  await next.click();
  await expect(page.getByRole('checkbox', { name: /travail/ })).toBeChecked();
  await next.click();

  // Name (optional).
  await page.getByLabel(/Prénom/).fill('Léa');
  await page.keyboard.press('Enter');

  // Goal: "Conseillé" is shown but nothing is preselected.
  await expect(page.getByText('Conseillé')).toBeVisible();
  await expect(next).toBeDisabled();
  await page.getByRole('radio', { name: /20 min/ }).check();
  await next.click();

  // Preparation, then recap.
  await expect(page.getByText(/Préparation de ton parcours/)).toBeVisible();
  await expect(page.getByText(/Ton parcours est prêt, Léa/)).toBeVisible();
  await expect(page.getByText(/Environ 7 jours/)).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Pour bien démarrer' })).toBeVisible();
  await page.getByRole('button', { name: 'Commencer à apprendre' }).click();

  await expect(page.getByRole('progressbar', { name: /objectif du jour/i })).toHaveAttribute('aria-valuemax', '50');
  const saved = await page.evaluate(([k, o]) => ({ store: JSON.parse(localStorage.getItem(k!) ?? '{}'), flag: localStorage.getItem(o!) }), [STORE_KEY, ONBOARDED_KEY]);
  expect(saved.flag).toBe('1');
  expect(saved.store.state.settings.dailyGoalXp).toBe(50);
  expect(saved.store.state.profile).toMatchObject({ examWhen: 'week', level: 'novice', name: 'Léa', reasons: ['job'] });

  await page.reload();
  await expect(page.getByRole('progressbar', { name: /objectif du jour/i })).toBeVisible();
  expect(errors).toEqual([]);
});

test('onboarding: skipping from the welcome screen goes straight to home', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Passer la présentation' }).click();
  await expect(page.getByRole('progressbar', { name: /objectif du jour/i })).toBeVisible();
});
