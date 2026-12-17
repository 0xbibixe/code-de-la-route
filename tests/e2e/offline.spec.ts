import { expect, test } from '@playwright/test';
import { completeOnboarding, firstAvailableCourse, playSession } from './helpers';

const course = firstAvailableCourse();

test('app loads and plays a lesson after going offline', async ({ page, context }) => {
  test.skip(course === null, 'aucun thème de contenu pour le moment');
  const theme = course!;
  const lesson = theme.lessons[0]!;
  await page.goto('./');
  await completeOnboarding(page);
  await expect(page.getByRole('progressbar', { name: /objectif du jour/i })).toBeVisible();

  // The service worker is active once the precache (shell + every course chunk) is installed.
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await expect.poll(() => page.evaluate(() => navigator.serviceWorker.controller !== null)).toBe(true);

  await context.setOffline(true);
  await page.reload();
  await expect(page.getByRole('progressbar', { name: /objectif du jour/i })).toBeVisible();

  // Catalogue loads every course chunk: all of them must come from the precache.
  await page.getByRole('link', { name: 'Thèmes' }).first().click();
  const card = page.getByRole('article', { name: theme.title });
  await expect(card.getByText(/sur \d+ leçons?/)).toBeVisible({ timeout: 20_000 });
  await card.getByRole('link').click();

  await page.getByTestId('lesson-node').first().getByRole('link').click();
  await expect(page.getByRole('progressbar', { name: 'Progression de la leçon' })).toBeVisible();
  await playSession(page, lesson.questions);
  await expect(page.getByRole('heading', { name: 'Leçon terminée' })).toBeVisible();
  await page.getByRole('button', { name: 'Continuer' }).click();
  await page.getByRole('button', { name: 'Récupérer mes XP' }).click();
  await expect(page.getByTestId('result-xp')).toContainText('XP');
});

test('manifest is valid, icons exist and the service worker is registered', async ({ page, request }) => {
  await page.goto('./');
  const href = await page.locator('link[rel="manifest"]').getAttribute('href');
  expect(href).toBeTruthy();
  const manifestUrl = new URL(href!, page.url()).toString();
  const res = await request.get(manifestUrl);
  expect(res.ok()).toBe(true);
  const manifest = (await res.json()) as {
    name: string;
    short_name: string;
    lang: string;
    display: string;
    orientation: string;
    start_url: string;
    scope: string;
    theme_color: string;
    background_color: string;
    icons: Array<{ src: string; sizes: string; type: string; purpose?: string }>;
  };
  expect(manifest).toMatchObject({
    name: 'Permis Pocket',
    lang: 'fr',
    display: 'standalone',
    orientation: 'portrait',
    start_url: './',
    scope: './',
    theme_color: '#58cc02',
    background_color: '#ffffff',
  });
  expect(manifest.short_name.length).toBeLessThanOrEqual(12);
  const sizes = manifest.icons.map((i) => `${i.sizes}${i.purpose === 'maskable' ? ':maskable' : ''}`);
  expect(sizes).toEqual(expect.arrayContaining(['192x192', '512x512', '512x512:maskable']));
  for (const icon of manifest.icons) {
    const r = await request.get(new URL(icon.src, manifestUrl).toString());
    expect(r.ok(), icon.src).toBe(true);
    expect(r.headers()['content-type']).toContain('image/png');
  }
  const apple = await page.locator('link[rel="apple-touch-icon"]').getAttribute('href');
  expect((await request.get(new URL(apple!, page.url()).toString())).ok()).toBe(true);

  const scope = await page.evaluate(async () => (await navigator.serviceWorker.ready).scope);
  expect(scope).toBe(new URL('./', page.url()).toString());
});
