import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { firstAvailableCourse, hashUrl, learnerState, playSession, seedStore, skipWelcome } from './helpers';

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

for (const scheme of SCHEMES) {
  test(`axe: onboarding screens, ${scheme}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
    await page.goto('./');
    const next = page.getByRole('button', { name: 'Continuer', exact: true });
    const found: string[] = [];
    const check = async (name: string) => {
      await page.waitForTimeout(150);
      found.push(...(await violations(page)).map((v) => `[${name}] ${v}`));
    };
    await expect(page.getByRole('button', { name: 'Commencer', exact: true })).toBeVisible();
    await check('welcome');
    await page.getByRole('button', { name: 'Commencer', exact: true }).click();
    await page.getByRole('radio', { name: /Ce mois-ci/ }).check();
    await check('exam');
    await next.click();
    await page.getByRole('radio', { name: /déjà des notions/ }).check();
    await check('level');
    await next.click();
    await page.getByRole('checkbox', { name: /travail/ }).check();
    await check('reasons');
    await next.click();
    await check('name');
    await next.click();
    await page.getByRole('radio', { name: /15 min/ }).check();
    await check('goal');
    await next.click();
    await expect(page.getByRole('button', { name: 'Commencer à apprendre' })).toBeVisible();
    await check('ready');
    expect(found).toEqual([]);
  });
}

for (const scheme of SCHEMES) {
  test(`axe: end-of-lesson sequence, phone, ${scheme}`, async ({ page }) => {
    test.skip(course === null, 'aucun thème de contenu pour le moment');
    test.setTimeout(180_000);
    const theme = course!;
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
    await skipWelcome(page);
    await page.goto('./');
    // Every lesson but the first is done, and the goal is tiny: streak, goal, achievements and chest all show.
    const done = Object.fromEntries(theme.lessons.slice(1).map((l) => [l.id, { score: 1, at: Date.now() }]));
    await seedStore(page, JSON.stringify({ state: learnerState({ lessonDone: done, settings: { dailyGoalXp: 10, sound: false, reducedMotion: false } }), version: 1 }));
    await page.goto(hashUrl(`/lecon/${theme.slug}/${theme.lessons[0]!.id}`));
    await playSession(page, theme.lessons[0]!.questions);
    const found: string[] = [];
    for (let step = 0; step < 14; step += 1) {
      const heading = (await page.getByRole('heading', { level: 1 }).first().textContent()) ?? `step ${step}`;
      found.push(...(await violations(page)).map((v) => `[${heading}] ${v}`));
      const final = page.getByRole('link', { name: 'Continuer' });
      if (await final.isVisible()) break;
      for (const name of ['Allumer ma série', 'Ouvrir le coffre']) {
        const special = page.getByRole('button', { name });
        if (await special.isVisible()) {
          await special.click();
          found.push(...(await violations(page)).map((v) => `[${heading} (après)] ${v}`));
        }
      }
      if (await final.isVisible()) break; // the chest was the last screen
      await page.getByRole('button', { name: /^(Récupérer mes XP|Continuer)$/ }).click();
    }
    expect(found).toEqual([]);
  });
}
