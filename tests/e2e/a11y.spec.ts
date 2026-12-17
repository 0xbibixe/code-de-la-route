import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { firstAvailableCourse, hashUrl, learnerState, seedStore, skipWelcome } from './helpers';

const course = firstAvailableCourse();

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const VIEWPORTS = [
  { name: 'phone', width: 390, height: 844 },
  { name: 'desktop', width: 1280, height: 800 },
] as const;
const SCHEMES = ['light', 'dark'] as const;

const ROUTES: readonly { name: string; path: string }[] = [
  { name: 'home', path: '/' },
  { name: 'themes', path: '/catalogue' },
  { name: 'course path', path: `/cours/${course?.slug ?? 'conducteur'}` },
  ...(course ? [{ name: 'lesson question', path: `/lecon/${course.slug}/${course.slug}.0` }] : []),
  { name: 'review', path: '/revision' },
  { name: 'profile', path: '/profil' },
  { name: 'achievements', path: '/succes' },
  { name: 'settings', path: '/reglages' },
];

async function violations(page: Page): Promise<string[]> {
  const result = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length} node(s), e.g. ${v.nodes[0]?.target.join(' ')}`);
}

for (const viewport of VIEWPORTS) {
  for (const scheme of SCHEMES) {
    test(`axe: no violations, ${viewport.name}, ${scheme}`, async ({ page }) => {
      test.setTimeout(180_000);
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
      await skipWelcome(page);
      await page.goto('./');
      await seedStore(page, JSON.stringify({ state: learnerState({ xp: 120, streak: { count: 5, best: 9, lastDay: null, freezes: 0, graceUsedAt: null } }), version: 1 }));
      const found: string[] = [];
      for (const route of ROUTES) {
        await page.goto(hashUrl(route.path));
        await page.waitForLoadState('networkidle');
        found.push(...(await violations(page)).map((v) => `[${route.name}] ${v}`));
      }
      expect(found).toEqual([]);
    });
  }
}

test('axe: welcome screen', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  await page.goto('./');
  await page.waitForLoadState('networkidle');
  expect(await violations(page)).toEqual([]);
});
