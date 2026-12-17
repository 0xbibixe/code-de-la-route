import { expect, test } from '@playwright/test';
import { collectErrors, firstAvailableCourse, hashUrl, identify, playSession, skipWelcome } from './helpers';

const course = firstAvailableCourse();

test('welcome, then home shows the daily goal and the themes page lists the 12 themes', async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto('./');
  await page.getByRole('button', { name: 'Commencer' }).click();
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
