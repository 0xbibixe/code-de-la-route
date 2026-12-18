import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, type Locator, type Page } from '@playwright/test';
import type { Course, Question } from '../../src/content/schema';

export const STORE_KEY = 'permis-pocket';
export const ONBOARDED_KEY = 'permis-pocket-onboarded';

/** First theme that has a content file, or null while the content is still being written. */
export function firstAvailableCourse(): Course | null {
  const dir = resolve(process.cwd(), 'src/content/courses');
  const file = existsSync(dir) ? readdirSync(dir).find((f) => f.endsWith('.json')) : undefined;
  return file ? readCourse(file.slice(0, -5)) : null;
}

export function readCourse(slug: string): Course {
  return JSON.parse(readFileSync(resolve(process.cwd(), `src/content/courses/${slug}.json`), 'utf8')) as Course;
}

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const option = (frame: Locator, text: string) =>
  frame.getByRole('radio', { name: new RegExp(`^\\d?\\s*${esc(text)}$`) });
/** `multi` options are checkboxes (role="checkbox"), not buttons. */
const checkbox = (frame: Locator, text: string) =>
  frame.getByRole('checkbox', { name: new RegExp(`^\\d?\\s*${esc(text)}$`) });

/** ExerciseFrame sections are labelled with the exercise kind. */
const KIND_TYPE: Record<string, Question['type']> = {
  'Choisissez la bonne réponse': 'mcq',
  'Cochez les bonnes réponses': 'multi',
  'Vrai ou faux ?': 'truefalse',
  'Complétez la phrase': 'blank',
  'Remettez dans l’ordre': 'order',
  'Associez les paires': 'match',
  'Oui ou non, pour chaque affirmation': 'split',
};
export const EXERCISE_FRAME = Object.keys(KIND_TYPE)
  .map((label) => `section[aria-label="${label}"]`)
  .join(', ');

const textsOf = (q: Question): string[] => {
  const prompt = q.prompt.split('___').map((s) => s.trim()).filter(Boolean);
  switch (q.type) {
    case 'mcq':
      return [...prompt, ...q.choices];
    case 'multi':
      return [...prompt, ...q.choices];
    case 'blank':
      return [...prompt, ...q.options];
    case 'order':
      return [...prompt, ...q.items];
    case 'match':
      return [...prompt, ...q.pairs.flatMap((p) => [p.left, p.right])];
    case 'truefalse':
      return prompt;
    case 'split':
      return [...prompt, ...q.parts.map((p) => p.text)];
  }
};

/** The question shown in `frame`: same kind, and every prompt part and option text on screen. */
export async function identify(frame: Locator, pool: readonly Question[]): Promise<Question> {
  const type = KIND_TYPE[(await frame.getAttribute('aria-label')) ?? ''];
  const text = (await frame.textContent()) ?? '';
  const found = pool.filter((q) => q.type === type && textsOf(q).every((t) => text.includes(t)));
  if (found.length === 0) throw new Error(`Question inconnue à l'écran : ${text.slice(0, 160)}`);
  return found[0]!;
}

/** Answer `q` right or wrong, through the real UI controls. */
export async function answer(frame: Locator, q: Question, right: boolean): Promise<void> {
  switch (q.type) {
    case 'mcq':
      return option(frame, q.choices[right ? q.answerIndex : (q.answerIndex + 1) % q.choices.length]!).click();
    case 'multi': {
      const wanted = right ? q.answerIndexes : [q.answerIndexes.length === q.choices.length ? 0 : q.choices.findIndex((_, i) => !q.answerIndexes.includes(i))];
      for (const i of wanted) await checkbox(frame, q.choices[i]!).click();
      return;
    }
    case 'blank':
      return option(frame, q.options[right ? q.answerIndex : (q.answerIndex + 1) % q.options.length]!).click();
    case 'truefalse':
      return frame.getByRole('radio', { name: q.answer === right ? /Vrai/ : /Faux/ }).click();
    case 'order': {
      const items = right ? q.items : [...q.items].reverse();
      for (const item of items) await frame.getByRole('button', { name: `Ajouter : ${item}`, exact: true }).click();
      return;
    }
    case 'match':
      if (!right) {
        // One mismatch first: the exercise then submits a deliberately wrong map.
        await frame.getByRole('button', { name: `Terme : ${q.pairs[0]!.left}`, exact: true }).click();
        await frame.getByRole('button', { name: `Définition : ${q.pairs[1]!.right}`, exact: true }).click();
      }
      for (const p of q.pairs) {
        await frame.getByRole('button', { name: `Terme : ${p.left}`, exact: true }).click();
        await frame.getByRole('button', { name: `Définition : ${p.right}`, exact: true }).click();
      }
      return;
    case 'split':
      for (const [i, p] of q.parts.entries()) {
        // Wrong: flip only the first statement.
        const say = right || i > 0 ? p.answer : !p.answer;
        await frame.getByRole('radiogroup', { name: p.text, exact: true }).getByRole('radio', { name: say ? /Oui/ : /Non/ }).click();
      }
      return;
  }
}

export interface Played {
  question: Question;
  right: boolean;
}

export interface PlayOptions {
  /** Decide per answer whether to answer right. Default: always right. */
  decide?: (q: Question, step: number) => boolean;
  /** Called when the "no hearts" sheet opens; default dismisses it ("Continuer quand même"). */
  onHeartsSheet?: (page: Page) => Promise<void>;
  /** Called once per question on screen, then again once its feedback is shown. */
  inspect?: (q: Question, phase: 'question' | 'feedback') => Promise<void>;
}

/** First screen of the end-of-lesson sequence (or the out-of-hearts screen). */
const RESULT = /^(Leçon|Entraînement) terminé|^Plus de cœurs$/;

/** Plays the open session to its result screen; returns every answer given, in order. */
export async function playSession(page: Page, pool: readonly Question[], opts: PlayOptions = {}): Promise<Played[]> {
  const done = page.getByRole('heading', { name: RESULT });
  const heartsSheet = page.getByRole('dialog', { name: /Plus de cœurs/ });
  const feedback = page.getByTestId('feedback-bar');
  const played: Played[] = [];
  for (let step = 0; step < 30; step += 1) {
    const frame = page.locator(EXERCISE_FRAME).first();
    await expect(frame.or(done).first()).toBeVisible();
    if (await done.isVisible()) return played;
    const q = await identify(frame, pool);
    await opts.inspect?.(q, 'question');
    const right = opts.decide?.(q, step) ?? true;
    await answer(frame, q, right);
    played.push({ question: q, right });
    await feedback.getByRole('button', { name: 'Valider', exact: true }).click();
    await opts.inspect?.(q, 'feedback');
    if (await heartsSheet.isVisible()) {
      await (opts.onHeartsSheet ?? ((p) => p.getByRole('button', { name: 'Continuer quand même' }).click()))(page);
    }
    await feedback.getByRole('button', { name: 'Continuer', exact: true }).click();
  }
  throw new Error('Session sans fin');
}

/** Skip the welcome screen on every page load of this context. */
export async function skipWelcome(page: Page): Promise<void> {
  await page.addInitScript((key) => localStorage.setItem(key, '1'), ONBOARDED_KEY);
}

/** Navigate inside the HashRouter app (relative to baseURL). */
export const hashUrl = (path: string): string => `./#${path}`;

/** Collects console errors and uncaught page errors for a final "no errors" assertion. */
export function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`console: ${m.text()}`);
  });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  return errors;
}

/** A complete, valid persisted learner state (store version 1). */
export function learnerState(patch: Record<string, unknown> = {}) {
  return {
    version: 1,
    xp: 0,
    hearts: { count: 5, since: 0 },
    streak: { count: 0, best: 0, lastDay: null, freezes: 0, graceUsedAt: null },
    boxes: {},
    lastSeen: {},
    lessonDone: {},
    coursePassed: {},
    achievements: [],
    settings: { dailyGoalXp: 30, sound: false, reducedMotion: false },
    ...patch,
  };
}

/** Write the persisted store, then reload so the app boots from it. */
export async function seedStore(page: Page, value: string): Promise<void> {
  await page.evaluate(([k, v]) => localStorage.setItem(k!, v!), [STORE_KEY, value]);
  await page.reload();
}

/** Goes through the whole first-run onboarding (month, notions, 15 min) down to the home screen. */
export async function completeOnboarding(page: Page): Promise<void> {
  await page.getByRole('button', { name: 'Commencer', exact: true }).click();
  await page.getByRole('radio', { name: /Ce mois-ci/ }).check();
  await page.getByRole('button', { name: 'Continuer', exact: true }).click();
  await page.getByRole('radio', { name: /déjà des notions/ }).check();
  await page.getByRole('button', { name: 'Continuer', exact: true }).click();
  await page.getByRole('button', { name: 'Continuer', exact: true }).click(); // reasons (optional)
  await page.getByRole('button', { name: 'Continuer', exact: true }).click(); // name (optional)
  await page.getByRole('radio', { name: /15 min/ }).check();
  await page.getByRole('button', { name: 'Continuer', exact: true }).click();
  await page.getByRole('button', { name: 'Commencer à apprendre' }).click();
}
