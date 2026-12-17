import { expect, test } from '@playwright/test';
import { collectErrors, completeOnboarding, firstAvailableCourse, hashUrl, identify, playSession, skipWelcome } from './helpers';

const course = firstAvailableCourse();

test('onboarding, then home shows the daily goal and the themes page lists the 12 themes', async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto('./');
  await completeOnboarding(page);
  await expect(page.getByRole('progressbar', { name: /objectif du jour/i })).toBeVisible();
  await page.goto(hashUrl('/catalogue'));
  await expect(page.getByRole('article')).toHaveCount(12);
  expect(errors).toEqual([]);
});

test('an empty or missing theme shows a clean preparation state, not a crash', async ({ page }) => {
  await skipWelcome(page);
  await page.goto(hashUrl('/cours/nope'));
  await expect(page.getByText(/thème introuvable/i)).toBeVisible();
});

test('plays a full lesson with every exercise type present in the first theme', async ({ page }) => {
  test.skip(course === null, 'aucun thème de contenu pour le moment');
  const theme = course!;
  await skipWelcome(page);
  await page.goto(hashUrl(`/lecon/${theme.slug}/${theme.lessons[0]!.id}`));
  const played = await playSession(page, theme.lessons[0]!.questions);
  expect(played.length).toBeGreaterThan(0);
  await expect(page.getByRole('heading', { name: 'Leçon terminée' })).toBeVisible();
  void identify;
});

test('end-of-lesson sequence: recap, XP, streak lit by button, then back to the course', async ({ page }) => {
  test.skip(course === null, 'aucun thème de contenu pour le moment');
  const theme = course!;
  await page.setViewportSize({ width: 390, height: 844 });
  await skipWelcome(page);
  await page.goto(hashUrl(`/lecon/${theme.slug}/${theme.lessons[0]!.id}`));
  await playSession(page, theme.lessons[0]!.questions);
  const next = page.getByRole('button', { name: 'Continuer' });
  await expect(page.getByRole('heading', { name: 'Leçon terminée !' })).toBeFocused();
  await next.click();
  await expect(page.getByRole('heading', { name: 'Récapitulatif' })).toBeFocused();
  await expect(page.getByText('Précision')).toBeVisible();
  await page.getByRole('button', { name: 'Récupérer mes XP' }).click();
  await expect(page.getByTestId('result-xp')).toContainText('XP');
  await expect(page.getByRole('progressbar', { name: 'Objectif du jour' })).toBeVisible();
  await next.click();
  // First lesson ever: the streak starts today.
  await page.getByRole('button', { name: 'Allumer ma série' }).click();
  await expect(page.getByRole('heading', { name: '1 jour !' })).toBeVisible();
  await expect(page.getByTestId('result-live')).toContainText('Série allumée');
  for (let i = 0; i < 8 && !(await page.getByRole('link', { name: 'Continuer' }).isVisible()); i += 1) {
    const open = page.getByRole('button', { name: 'Ouvrir le coffre' });
    if (await open.isVisible()) await open.click();
    await next.click();
  }
  await page.getByRole('link', { name: 'Continuer' }).click();
  await expect(page).toHaveURL(new RegExp(`/cours/${theme.slug}`));
});
