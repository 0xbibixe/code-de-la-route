import { expect, test, type Page } from '@playwright/test';
import { COURSE_CATALOG } from '../../src/content/catalog';
import type { Course, Question } from '../../src/content/schema';
import { xpForSession } from '../../src/engine/xp';
import {
  collectErrors,
  EXERCISE_FRAME,
  hashUrl,
  identify,
  learnerState,
  playSession,
  readCourse,
  seedStore,
  skipWelcome,
  STORE_KEY,
} from './helpers';

// Phone viewport; fixed zone so the simulated days below are calendar days.
test.use({ viewport: { width: 390, height: 844 }, timezoneId: 'Europe/Paris', actionTimeout: 10_000 });

/** The page never scrolls sideways (long French titles must wrap). */
const noHorizontalScroll = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

const TYPES: Question['type'][] = ['mcq', 'truefalse', 'blank', 'order', 'match'];

/** First catalogue course whose lesson 1 uses all five exercise types. */
const FULL = COURSE_CATALOG.map((e) => readCourse(e.slug)).find(
  (c) => new Set(c.lessons[0]!.questions.map((q) => q.type)).size === TYPES.length,
)!;
const C101 = readCourse('claude-101');

const node = (page: Page, i: number) => page.getByTestId('lesson-node').nth(i);
const hud = (page: Page) => page.getByRole('list', { name: 'Ta progression' });
const startLesson = (page: Page, course: Course, i: number) =>
  page.goto(hashUrl(`/lecon/${course.slug}/${course.lessons[i]!.id}`));

test.describe('learning flow', () => {
  test('(a) welcome, open a course, win a full lesson with every exercise type', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto('./');
    await expect(page.getByRole('heading', { name: 'Bienvenue sur Pocket Academy' })).toBeVisible();
    await page.getByRole('button', { name: 'Commencer' }).click();
    await expect(page.getByRole('progressbar', { name: /objectif du jour/i })).toBeVisible();

    await page.getByRole('link', { name: 'Catalogue' }).first().click();
    await page.getByRole('article', { name: FULL.title }).getByRole('link').click();
    await expect(page.getByRole('heading', { level: 1, name: FULL.title })).toBeVisible();
    await expect(node(page, 0)).toHaveAttribute('data-state', 'available');
    await expect(node(page, 1)).toHaveAttribute('data-state', 'locked');
    await node(page, 0).getByRole('link').click();

    const played = await playSession(page, FULL.lessons[0]!.questions);
    expect(new Set(played.map((p) => p.question.type))).toEqual(new Set(TYPES));

    const xp = xpForSession({ correct: played.length, total: played.length, streakDays: 1, practice: false });
    await expect(page.getByRole('heading', { name: 'Leçon terminée' })).toBeVisible();
    await expect(page.getByTestId('result-xp')).toContainText(`+${xp}`);
    await expect(page.getByText('Série', { exact: true }).locator('..')).toContainText('1 jour');
    await page.getByRole('link', { name: 'Continuer' }).click();

    await expect(node(page, 0)).toHaveAttribute('data-state', 'gold');
    await expect(node(page, 1)).toHaveAttribute('data-state', 'available');
    await expect(hud(page).getByRole('listitem', { name: `${xp} XP au total` })).toBeVisible();
    await expect(hud(page).getByRole('listitem', { name: 'Série : 1 jour' })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test('(b) wrong answers cost hearts; at 0 the practice sheet appears; a lesson can still start', async ({ page }) => {
    await skipWelcome(page);
    await startLesson(page, C101, 0);
    const hearts = page.getByRole('img', { name: /^Cœurs restants/ });
    await expect(hearts).toHaveAccessibleName('Cœurs restants : 5 sur 5');
    let sheetSeen = false;
    await playSession(page, C101.lessons[0]!.questions, {
      decide: () => false,
      onHeartsSheet: async (p) => {
        sheetSeen = true;
        await expect(p.getByRole('heading', { name: 'Plus de cœurs : essayez le mode entraînement' })).toBeVisible();
        await expect(hearts).toHaveAccessibleName('Cœurs restants : 0 sur 5');
        await p.getByRole('button', { name: 'Continuer quand même' }).click();
      },
    });
    expect(sheetSeen).toBe(true);
    await expect(page.getByRole('heading', { name: 'Leçon terminée' })).toBeVisible();

    // Soft hearts: starting the next lesson at 0 hearts offers practice, never blocks.
    await page.getByRole('link', { name: 'Continuer' }).click();
    await expect(hud(page).getByRole('listitem', { name: 'Cœurs : 0 sur 5' })).toBeVisible();
    await node(page, 1).getByRole('link').click();
    await expect(page.getByRole('dialog', { name: /Plus de cœurs/ })).toBeVisible();
    await page.getByRole('button', { name: 'Passer en mode entraînement' }).click();
    await expect(page.getByText('Entraînement', { exact: true })).toBeVisible();
    const frame = page.locator(EXERCISE_FRAME).first();
    await expect(frame).toBeVisible();
    await identify(frame, C101.lessons[1]!.questions);
  });

  test('(c) streak: next day increments, one missed day uses the grace, longer gaps reset', async ({ page }) => {
    test.setTimeout(180_000);
    const day = (d: number) => new Date(`2026-03-${String(d).padStart(2, '0')}T10:00:00+01:00`);
    await page.clock.install({ time: day(10) });
    await skipWelcome(page);
    const streakHud = () => hud(page).getByRole('listitem', { name: /^Série/ });
    const resultStreak = () => page.getByText('Série', { exact: true }).locator('..');

    const playDay = async (d: number, lesson: number, before: string, after: string) => {
      await page.clock.setSystemTime(day(d));
      await page.goto(hashUrl(`/cours/${C101.slug}`));
      await page.reload();
      await expect(streakHud()).toHaveAccessibleName(`Série : ${before}`);
      await node(page, lesson).getByRole('link').click();
      await playSession(page, C101.lessons[lesson]!.questions);
      await expect(resultStreak()).toContainText(after);
    };

    await playDay(10, 0, '0 jour', '1 jour');
    await playDay(11, 1, '1 jour', '2 jours'); // next day
    await playDay(13, 2, '2 jours', '3 jours'); // one missed day: grace keeps the streak
    await playDay(17, 3, '0 jour', '1 jour'); // 3 missed days: reset
    await playDay(19, 4, '0 jour', '1 jour'); // one missed day, but the grace was used 6 days ago: reset

    const stored = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)!).state.streak, STORE_KEY);
    expect(stored).toMatchObject({ count: 1, best: 3, lastDay: '2026-03-19' });
  });

  test('(d) mark a course passed via the confirm sheet, see it in profile and achievements, un-mark', async ({ page }) => {
    await skipWelcome(page);
    await page.goto(hashUrl(`/cours/${C101.slug}`));
    const toggle = page.getByRole('button', { name: 'J’ai réussi le quiz officiel' });
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await toggle.click();
    const sheet = page.getByRole('dialog', { name: 'Tu as bien réussi le quiz officiel ?' });
    await expect(sheet).toBeVisible();
    await sheet.getByRole('button', { name: 'Oui, je l’ai réussi' }).click();
    await expect(sheet).toBeHidden();
    await expect(page.getByRole('heading', { name: 'Quiz officiel réussi' })).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');

    await page.getByRole('link', { name: 'Profil' }).first().click();
    await expect(page.getByTestId('stat-passed')).toHaveText('1');
    await page.getByRole('link', { name: /^Succès/ }).click();
    const medal = page.getByRole('listitem', { name: 'Premier quiz officiel' });
    await expect(medal).toContainText('Débloqué');

    await page.goto(hashUrl('/catalogue'));
    await expect(page.getByRole('article', { name: C101.title })).toContainText('Réussi');

    await page.goto(hashUrl(`/cours/${C101.slug}`));
    await toggle.click();
    await expect(page.getByRole('heading', { name: 'Quiz officiel', exact: true })).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await page.goto(hashUrl('/profil'));
    await expect(page.getByTestId('stat-passed')).toHaveText('0');
    // Un-marking keeps achievements already earned (stated in the confirm sheet).
    await page.goto(hashUrl('/succes'));
    await expect(medal).toContainText('Débloqué');
  });

  test('(e) reload keeps XP, streak, lesson progress, passed course and achievements', async ({ page }) => {
    await skipWelcome(page);
    await startLesson(page, C101, 0);
    const played = await playSession(page, C101.lessons[0]!.questions);
    const xp = xpForSession({ correct: played.length, total: played.length, streakDays: 1, practice: false });
    await page.goto(hashUrl(`/cours/${C101.slug}`));
    await page.getByRole('button', { name: 'J’ai réussi le quiz officiel' }).click();
    await page.getByRole('button', { name: 'Oui, je l’ai réussi' }).click();
    await expect(page.getByRole('heading', { name: 'Quiz officiel réussi' })).toBeVisible();

    await page.reload();
    await expect(page.getByRole('heading', { name: 'Quiz officiel réussi' })).toBeVisible();
    await expect(node(page, 0)).toHaveAttribute('data-state', 'gold');
    await expect(node(page, 1)).toHaveAttribute('data-state', 'available');
    await expect(hud(page).getByRole('listitem', { name: `${xp} XP au total` })).toBeVisible();
    await expect(hud(page).getByRole('listitem', { name: 'Série : 1 jour' })).toBeVisible();
    await page.goto(hashUrl('/succes'));
    for (const name of ['Première leçon', 'Sans faute', 'Premier quiz officiel']) {
      await expect(page.getByRole('listitem', { name })).toContainText('Débloqué');
    }
  });

  for (const [label, value] of [
    ['malformed JSON', '{bad'],
    ['wrong shape', JSON.stringify({ state: { xp: 'beaucoup', hearts: null }, version: 1 })],
    ['unknown version', JSON.stringify({ state: learnerState({ version: 9, xp: 50 }), version: 9 })],
  ]) {
    test(`(f) corrupt localStorage (${label}) boots clean`, async ({ page }) => {
      const errors = collectErrors(page);
      await skipWelcome(page);
      await page.goto('./');
      await seedStore(page, value!);
      await expect(page.getByRole('progressbar', { name: /objectif du jour/i })).toBeVisible();
      await expect(hud(page).getByRole('listitem', { name: '0 XP au total' })).toBeVisible();
      // The app keeps working and rewrites a valid state.
      await startLesson(page, C101, 0);
      await expect(page.locator(EXERCISE_FRAME).first()).toBeVisible();
      const stored = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), STORE_KEY);
      expect(stored).toMatchObject({ version: 1, state: { version: 1, xp: 0 } });
      expect(errors).toEqual([]);
    });
  }

  test('(g) deep link to a locked lesson redirects to the course path', async ({ page }) => {
    await skipWelcome(page);
    await startLesson(page, C101, 3);
    await expect(page).toHaveURL(new RegExp(`#/cours/${C101.slug}$`));
    await expect(node(page, 3)).toHaveAttribute('data-state', 'locked');
    await page.goto(hashUrl(`/lecon/${C101.slug}/5`)); // index form
    await expect(page).toHaveURL(new RegExp(`#/cours/${C101.slug}$`));
    // The first lesson is always open.
    await startLesson(page, C101, 0);
    await expect(page.getByRole('progressbar', { name: 'Progression de la leçon' })).toBeVisible();
  });

  test('(h) review offers the questions answered wrong', async ({ page }) => {
    await skipWelcome(page);
    await page.goto(hashUrl('/revision'));
    await expect(page.getByRole('heading', { name: 'Rien à réviser' })).toBeVisible();

    const pool = C101.lessons[0]!.questions;
    const wrongIds = new Set<string>();
    await startLesson(page, C101, 0);
    await playSession(page, pool, {
      decide: (q) => {
        // First attempt of the first two distinct questions is wrong, everything else right.
        if (wrongIds.has(q.id) || wrongIds.size >= 2) return true;
        wrongIds.add(q.id);
        return false;
      },
    });
    expect(wrongIds.size).toBe(2);

    await page.goto(hashUrl('/revision'));
    const reviewed = await playSession(page, pool);
    expect(new Set(reviewed.map((p) => p.question.id))).toEqual(wrongIds);
    await expect(page.getByRole('heading', { name: 'Entraînement terminé' })).toBeVisible();
  });

  test('(i) catalogue search and track filter', async ({ page }) => {
    await skipWelcome(page);
    await page.goto(hashUrl('/catalogue'));
    const cards = page.getByRole('article');
    await expect(cards).toHaveCount(30);
    const search = page.getByRole('searchbox', { name: /rechercher un cours/i });
    await search.fill('amazon'); // 'bedrock' also matches the Cloud track label
    await expect(cards).toHaveCount(1);
    await expect(page.getByRole('article', { name: 'Claude avec Amazon Bedrock' })).toBeVisible();
    await search.fill('');
    await expect(cards).toHaveCount(30);

    const agents = COURSE_CATALOG.filter((e) => e.track === 'agents-mcp');
    await page.getByRole('combobox', { name: 'Parcours' }).selectOption({ label: 'Agents & MCP' });
    await expect(cards).toHaveCount(agents.length);
    await expect(page.getByRole('region')).toHaveCount(1);
    for (const e of agents) await expect(page.getByRole('article', { name: e.title })).toBeVisible();
    await search.fill('protocol');
    await expect(cards).toHaveCount(2);
    await page.getByRole('combobox', { name: 'Parcours' }).selectOption({ label: 'Cloud (Bedrock, Vertex)' });
    await expect(cards).toHaveCount(0);
    await page.getByRole('button', { name: /réinitialiser les filtres/i }).click();
    await expect(cards).toHaveCount(30);
  });
});

test('(j) every course path and every lesson route renders without errors', async ({ page }) => {
  test.setTimeout(600_000);
  const courses = COURSE_CATALOG.map((e) => readCourse(e.slug));
  const lessonDone = Object.fromEntries(
    courses.flatMap((c) => c.lessons.map((l) => [l.id, { score: 0.5, at: 1 }])),
  );
  const errors = collectErrors(page);
  await skipWelcome(page);
  await page.goto('./');
  await seedStore(page, JSON.stringify({ state: learnerState({ lessonDone }), version: 1 }));
  const go = (path: string) => page.evaluate((p) => (window.location.hash = p), path);

  let lessonCount = 0;
  for (const course of courses) {
    await go(`/cours/${course.slug}`);
    await expect(page.getByRole('heading', { level: 1, name: course.title })).toBeVisible();
    await expect(page.getByTestId('lesson-node')).toHaveCount(course.lessons.length);
    expect(await noHorizontalScroll(page), `${course.slug}: défilement horizontal`).toBeLessThanOrEqual(0);
    for (const lesson of course.lessons) {
      await go(`/lecon/${course.slug}/${lesson.id}`);
      const frame = page.locator(EXERCISE_FRAME).first();
      await expect(frame, lesson.id).toBeVisible();
      // Retry until the new lesson replaced the previous one (hash navigation is async).
      await expect(async () => {
        const prompt = frame.locator('[class*="prompt"]').first();
        expect((await prompt.textContent())?.trim(), `${lesson.id}: prompt vide`).toBeTruthy();
        await identify(frame, lesson.questions);
      }, lesson.id).toPass({ timeout: 10_000 });
      expect(await noHorizontalScroll(page), `${lesson.id}: défilement horizontal`).toBeLessThanOrEqual(0);
      lessonCount += 1;
    }
  }
  expect(lessonCount).toBe(478);
  expect(errors).toEqual([]);
});

/** Every text a question can put on screen (question and feedback). */
const shownTexts = (q: Question): string[] => [
  q.prompt,
  q.explanation,
  ...(q.type === 'mcq' ? [q.context ?? '', ...q.choices] : []),
  ...(q.type === 'blank' ? q.options : []),
  ...(q.type === 'order' ? q.items : []),
  ...(q.type === 'match' ? q.pairs.flatMap((p) => [p.left, p.right]) : []),
];

/** Lessons with code (multi-line text) or long unbreakable tokens (identifiers, model ids, URLs). */
const ONLY = process.env.E2E_COURSE;
const RISKY = COURSE_CATALOG.filter((e) => !ONLY || e.slug.includes(ONLY)).map((e) => readCourse(e.slug)).flatMap((course) =>
  course.lessons
    .filter((l) => l.questions.some((q) => shownTexts(q).some((t) => /\n|\S{24,}/.test(t))))
    .map((lesson) => ({ course, lesson })),
);

test('(k) lessons with code or long tokens never scroll sideways, question or feedback', async ({ page }) => {
  test.setTimeout(900_000);
  expect(RISKY.length).toBeGreaterThan(ONLY ? 0 : 50);
  const lessonDone = Object.fromEntries(
    RISKY.flatMap(({ course }) => course.lessons.map((l) => [l.id, { score: 0.5, at: 1 }])),
  );
  const errors = collectErrors(page);
  await skipWelcome(page);
  await page.goto('./');
  await seedStore(page, JSON.stringify({ state: learnerState({ lessonDone }), version: 1 }));
  const overflow: string[] = [];
  for (const { course, lesson } of RISKY) {
    await page.goto(hashUrl(`/lecon/${course.slug}/${lesson.id}`));
    await expect(page.getByRole('heading', { level: 1, name: lesson.title })).toBeAttached();
    await playSession(page, lesson.questions, {
      inspect: async (q, phase) => {
        const px = await noHorizontalScroll(page);
        if (px > 0) overflow.push(`${q.id} (${phase}): ${px}px`);
      },
    });
  }
  expect(overflow).toEqual([]);
  expect(errors).toEqual([]);
});
