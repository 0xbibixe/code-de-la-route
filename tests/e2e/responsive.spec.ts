import { expect, test } from '@playwright/test';
import { readCourse, hashUrl, skipWelcome } from './helpers';

const course = readCourse('mecanique-equipements');
const ROUTES = [
  '/',
  '/catalogue',
  `/cours/${course.slug}`,
  '/quetes',
  '/examen',
  '/revision',
  '/profil',
  '/succes',
  '/reglages',
  `/lecon/${course.slug}/${course.lessons[0]!.id}`,
];

for (const width of [320, 390]) {
  test(`no horizontal overflow on any route at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 700 });
    await skipWelcome(page);
    for (const route of ROUTES) {
      await page.goto(hashUrl(route));
      await expect(page.locator('main, [data-testid], section').first()).toBeVisible();
      await page.waitForTimeout(300);
      const { sw, bsw, iw } = await page.evaluate(() => ({
        sw: document.documentElement.scrollWidth,
        bsw: document.body.scrollWidth,
        iw: window.innerWidth,
      }));
      expect(Math.max(sw, bsw), `${route} @${width}`).toBeLessThanOrEqual(iw);
    }
  });
}

test('tab bar never hides content on phones; rail on tablets', async ({ page }) => {
  await skipWelcome(page);
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto(hashUrl('/profil'));
  const labels = page.locator('.tabbar__label');
  await expect(labels).toHaveCount(5);
  const clipped = await labels.evaluateAll((els) => els.filter((e) => e.scrollWidth > e.clientWidth).length);
  expect(clipped).toBe(0);
  await page.setViewportSize({ width: 768, height: 1024 });
  const box = await page.locator('.tabbar').boundingBox();
  expect(box!.x).toBe(0);
  expect(box!.height).toBeGreaterThan(500);
});
