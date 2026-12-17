import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Question } from '../../src/content/schema';
import { answer, EXERCISE_FRAME, hashUrl, identify, learnerState, readCourse, seedStore, skipWelcome } from './helpers';

const TOTAL = 40;
const SLUGS = readdirSync(resolve(process.cwd(), 'src/content/courses'))
  .filter((f) => f.endsWith('.json'))
  .map((f) => f.slice(0, -5));
const POOL: Question[] = SLUGS.flatMap((slug) => readCourse(slug).lessons.flatMap((l) => l.questions));
const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

test.use({ viewport: { width: 390, height: 844 } });
test.skip(POOL.length < TOTAL, 'pas assez de questions pour un examen blanc');

/** Unlimited timer, so the run never depends on the wall clock. */
const seedUntimed = (page: Page) =>
  seedStore(
    page,
    JSON.stringify({
      state: learnerState({ settings: { dailyGoalXp: 30, sound: false, reducedMotion: true, examSeconds: 0 } }),
      version: 1,
    }),
  );

async function violations(page: Page): Promise<string[]> {
  const result = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes[0]?.target.join(' ')}`);
}

/** Answers `count` questions through the real controls; `wrongAt` are answered wrong on purpose. */
async function play(page: Page, count: number, wrongAt: ReadonlySet<number> = new Set()): Promise<void> {
  for (let step = 0; step < count; step += 1) {
    const frame = page.locator(EXERCISE_FRAME).first();
    await expect(frame).toBeVisible();
    const q = await identify(frame, POOL);
    await answer(frame, q, !wrongAt.has(step));
    await page.getByRole('button', { name: 'Valider', exact: true }).click();
  }
}

async function startExam(page: Page): Promise<void> {
  await skipWelcome(page);
  await page.goto('./');
  await seedUntimed(page);
  await page.goto(hashUrl('/examen'));
  await page.getByRole('button', { name: /Démarrer l’examen blanc/ }).click();
  await expect(page.getByTestId('exam-player')).toBeVisible();
}

test('exam home states the rules and the estimate note', async ({ page }) => {
  await skipWelcome(page);
  await page.goto(hashUrl('/examen'));
  await expect(page.getByRole('heading', { name: 'Examen blanc' })).toBeVisible();
  await expect(page.getByTestId('exam-format-note')).toContainText('Chrono et barème des réponses multiples : estimation');
  expect(await violations(page)).toEqual([]);
});

test('plays 40 questions without correction, then shows the result and the review', async ({ page }) => {
  test.setTimeout(180_000);
  await startExam(page);
  expect(await violations(page)).toEqual([]);
  await play(page, TOTAL, new Set([3, 17]));
  await expect(page.getByTestId('exam-result')).toBeVisible();
  const label = (await page.getByTestId('exam-score').textContent()) ?? '';
  const score = Number(/Score : (\d+) sur 40/.exec(label)?.[1]);
  expect(score).toBeGreaterThanOrEqual(36);
  await expect(page.getByRole('heading', { name: score >= 35 ? 'Réussi' : 'Échec' })).toBeVisible();
  await expect(page.getByText('Premier examen blanc')).toBeVisible();
  expect(await violations(page)).toEqual([]);

  await page.getByRole('button', { name: 'Revoir mes erreurs' }).click();
  await expect(page.getByTestId('exam-miss').first()).toContainText('Bonne réponse');
  await expect(page.getByTestId('exam-miss').first().getByRole('link', { name: /nouvel onglet/ })).toBeVisible();
  expect(await violations(page)).toEqual([]);
  await page.getByRole('button', { name: 'Retour au résultat' }).click();
  await page.getByRole('link', { name: /Retour à l’examen blanc/ }).click();
  await expect(page.getByText(/Dernier score/)).toContainText(`${score}/40`);
});

test('an exam closed midway offers to resume at the same question', async ({ page }) => {
  await startExam(page);
  await play(page, 5);
  await page.reload();
  await page.goto(hashUrl('/examen'));
  await expect(page.getByText(/répondu à 5 questions sur 40/)).toBeVisible();
  await page.getByRole('button', { name: 'Reprendre l’examen' }).click();
  await expect(page.getByRole('progressbar', { name: /examen blanc/i })).toHaveAttribute('aria-valuenow', '5');
});

test('the timer is visible, silent for screen readers, and runs out into the next question', async ({ page }) => {
  test.setTimeout(90_000);
  await skipWelcome(page);
  await page.goto('./');
  await seedStore(
    page,
    JSON.stringify({ state: learnerState({ settings: { dailyGoalXp: 30, sound: false, reducedMotion: true, examSeconds: 20 } }), version: 1 }),
  );
  await page.goto(hashUrl('/examen'));
  await page.getByRole('button', { name: /Démarrer l’examen blanc/ }).click();
  await expect(page.getByTestId('exam-timer')).toBeVisible();
  await expect(page.getByTestId('exam-timer')).toHaveAttribute('aria-hidden', 'true');
  await expect(page.getByTestId('exam-announce')).toHaveText('');
  await expect(page.getByRole('progressbar', { name: /examen blanc/i })).toHaveAttribute('aria-valuenow', '1', { timeout: 30_000 });
});
