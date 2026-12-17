import type { Course, Question } from '../content/schema';
import { gradeAnswer, type Answer } from './grade';

/**
 * Mock exam (examen blanc), pure and immutable.
 *
 * Verified by service-public (27/04/2026): 40 questions, 35 correct answers minimum.
 * NOT officially confirmed (see docs/research/00-examen-format-et-reformes.md): the time per
 * question (~20 s per unofficial sources) and the scoring of multi-answer questions (here: a `multi`
 * is right only when the exact set is ticked, as reported by unofficial sources).
 */
export const EXAM_QUESTION_COUNT = 40;
export const EXAM_PASS_SCORE = 35;
/** Default time per question; 0 means no timer. Adjustable in Settings. */
export const EXAM_SECONDS_PER_QUESTION = 30;
export const EXAM_SECONDS_CHOICES = [20, 30, 45, 0] as const;
export type ExamSeconds = (typeof EXAM_SECONDS_CHOICES)[number];
/** Animated media (scene/clip) are heavy: at most this many per exam. */
export const EXAM_MAX_ANIMATED = 8;
/** Real exams are illustrated: aim for at least this many questions with a sign, scene or clip. */
export const EXAM_MIN_ILLUSTRATED = 10;
/** Past attempts kept in the learner state. */
export const EXAM_HISTORY_MAX = 30;

/**
 * Questions per theme in a 40-question exam. Proportional to the programme as published by
 * unofficial sources (driver 10, other users 5, law 4, road 4, mechanics 4, misc 3, leaving the
 * vehicle 3, equipment 3, environment 3, first aid 1), with the two cross-cutting units of this
 * app (signs, priorities) carved out of the driver/road/first-aid weight, which they overlap with.
 * The sum must equal EXAM_QUESTION_COUNT.
 */
export const EXAM_THEME_WEIGHTS: Readonly<Record<string, number>> = {
  conducteur: 6,
  'la-route': 5,
  signalisation: 5,
  'priorites-intersections': 5,
  'autres-usagers': 4,
  'dispositions-legales': 3,
  'mecanique-equipements': 3,
  'reglementation-generale': 2,
  'precautions-quittant-vehicule': 2,
  'equipements-securite': 2,
  'accidents-secours': 2,
  environnement: 1,
};
const UNKNOWN_THEME_WEIGHT = 2;

/** Theme slug of a question id (`<slug>.<lesson>.<n>`). */
export const themeOfQuestionId = (id: string): string => id.split('.')[0] ?? id;

/** Small seeded PRNG (mulberry32): same seed, same sequence. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled<T>(items: readonly T[], rng: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.min(i, Math.floor(rng() * (i + 1)));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

interface ThemePool {
  slug: string;
  weight: number;
  questions: Question[];
}

const weightOf = (slug: string): number => EXAM_THEME_WEIGHTS[slug] ?? UNKNOWN_THEME_WEIGHT;

/** Highest weight first, then slug, so that every tie-break is deterministic. */
const byWeight = (a: ThemePool, b: ThemePool): number => b.weight - a.weight || a.slug.localeCompare(b.slug);

/**
 * Questions per theme: one each (heaviest themes first when there are more themes than
 * questions), then one at a time to the theme furthest below its proportional share, never beyond
 * what the theme holds.
 */
function allocate(pools: readonly ThemePool[], total: number): number[] {
  const quotas = pools.map(() => 0);
  const order = pools.map((p, i) => ({ p, i })).sort((a, b) => byWeight(a.p, b.p));
  for (const { i } of order.slice(0, total)) quotas[i] = 1;
  const weightSum = pools.reduce((s, p) => s + p.weight, 0);
  for (let left = total - quotas.reduce((s, q) => s + q, 0); left > 0; left--) {
    const open = order.filter(({ p, i }) => quotas[i]! < p.questions.length);
    if (open.length === 0) break;
    const deficit = ({ p, i }: { p: ThemePool; i: number }) => (p.weight / weightSum) * total - quotas[i]!;
    const best = open.reduce((a, b) => (deficit(b) > deficit(a) ? b : a));
    quotas[best.i] = quotas[best.i]! + 1;
  }
  return quotas;
}

const isAnimated = (q: Question): boolean => q.media !== undefined && q.media.kind !== 'sign';
const isIllustrated = (q: Question): boolean => q.media !== undefined;

interface Draw {
  chosen: Question[];
  reserve: Map<string, Question[]>;
}

const count = (qs: readonly Question[], test: (q: Question) => boolean): number => qs.filter(test).length;

/** Swaps the chosen question at `index` for the first same-theme reserve question passing `accept`. */
function swapAt(draw: Draw, index: number, accept: (q: Question) => boolean): Draw | null {
  const out = draw.chosen[index]!;
  const theme = themeOfQuestionId(out.id);
  const pool = draw.reserve.get(theme) ?? [];
  const at = pool.findIndex(accept);
  if (at < 0) return null;
  const chosen = draw.chosen.map((q, i) => (i === index ? pool[at]! : q));
  const reserve = new Map(draw.reserve).set(theme, [...pool.slice(0, at), ...pool.slice(at + 1), out]);
  return { chosen, reserve };
}

/** Repeats `step` until it reports no change (each success strictly improves the draw). */
function settle(draw: Draw, step: (d: Draw) => Draw | null): Draw {
  let current = draw;
  for (let guard = 0; guard < EXAM_QUESTION_COUNT * 4; guard++) {
    const next = step(current);
    if (next === null) return current;
    current = next;
  }
  return current;
}

const firstSwap = (d: Draw, wanted: (q: Question) => boolean, accept: (q: Question) => boolean): Draw | null => {
  for (let i = 0; i < d.chosen.length; i++) {
    if (!wanted(d.chosen[i]!)) continue;
    const next = swapAt(d, i, accept);
    if (next) return next;
  }
  return null;
};

/** Keeps animated media under the cap, then lifts the illustrated count, theme by theme. */
function balanceMedia(draw: Draw): Draw {
  const capped = settle(draw, (d) =>
    count(d.chosen, isAnimated) > EXAM_MAX_ANIMATED ? firstSwap(d, isAnimated, (q) => !isAnimated(q)) : null,
  );
  return settle(capped, (d) => {
    if (count(d.chosen, isIllustrated) >= EXAM_MIN_ILLUSTRATED) return null;
    const still = (q: Question) => !isIllustrated(q);
    const sign = firstSwap(d, still, (q) => isIllustrated(q) && !isAnimated(q));
    if (sign) return sign;
    return count(d.chosen, isAnimated) < EXAM_MAX_ANIMATED ? firstSwap(d, still, isIllustrated) : null;
  });
}

/** Distinct questions of every course, one pool per theme slug (a slug split over courses merges). */
function poolsOf(courses: readonly Course[]): ThemePool[] {
  const bySlug = new Map<string, Question[]>();
  for (const c of courses) {
    const qs = c.lessons.flatMap((l) => l.questions);
    bySlug.set(c.slug, [...(bySlug.get(c.slug) ?? []), ...qs]);
  }
  return [...bySlug].map(([slug, qs]) => ({
    slug,
    weight: weightOf(slug),
    questions: [...new Map(qs.map((q) => [q.id, q])).values()],
  }));
}

/**
 * Draws up to EXAM_QUESTION_COUNT distinct questions spread over the themes by EXAM_THEME_WEIGHTS
 * (at least one per theme), keeps animated media under EXAM_MAX_ANIMATED while reaching
 * EXAM_MIN_ILLUSTRATED when the content allows it, then shuffles. With `seed`, the draw is fully
 * reproducible and `rng` is ignored. Fewer questions come back when the content holds fewer.
 */
export function buildExam(courses: readonly Course[], rng: () => number, seed?: number): Question[] {
  const random = seed === undefined ? rng : mulberry32(seed);
  const pools = poolsOf(courses).filter((p) => p.questions.length > 0);
  const total = Math.min(EXAM_QUESTION_COUNT, pools.reduce((s, p) => s + p.questions.length, 0));
  const quotas = allocate(pools, total);
  const mixed = pools.map((p) => shuffled(p.questions, random));
  const draw: Draw = {
    chosen: mixed.flatMap((qs, i) => qs.slice(0, quotas[i])),
    reserve: new Map(mixed.map((qs, i) => [pools[i]!.slug, qs.slice(quotas[i])])),
  };
  return shuffled(balanceMedia(draw).chosen, random);
}

export interface ExamEntry {
  question: Question;
  /** null: no answer given (time ran out). */
  answer: Answer | null;
}

export interface ExamGrade {
  score: number;
  total: number;
  passed: boolean;
  /** Faults per theme slug (themes without a fault are absent). */
  faultsByTheme: Record<string, number>;
  /** Questions asked per theme slug. */
  askedByTheme: Record<string, number>;
  wrongIds: string[];
}

const bump = (map: Readonly<Record<string, number>>, key: string): Record<string, number> => ({
  ...map,
  [key]: (map[key] ?? 0) + 1,
});

/** Right answers count one point each; an unanswered question or a partial `multi` is a fault. */
export function gradeExam(entries: readonly ExamEntry[]): ExamGrade {
  let faultsByTheme: Record<string, number> = {};
  let askedByTheme: Record<string, number> = {};
  const wrongIds: string[] = [];
  for (const { question, answer } of entries) {
    const theme = themeOfQuestionId(question.id);
    askedByTheme = bump(askedByTheme, theme);
    if (answer !== null && gradeAnswer(question, answer)) continue;
    faultsByTheme = bump(faultsByTheme, theme);
    wrongIds.push(question.id);
  }
  const score = entries.length - wrongIds.length;
  return { score, total: entries.length, passed: score >= EXAM_PASS_SCORE, faultsByTheme, askedByTheme, wrongIds };
}

/** One finished attempt, as kept in the learner state. */
export interface ExamRecord {
  at: number;
  score: number;
  total: number;
  passed: boolean;
  secondsPerQuestion: number;
  faultsByTheme: Record<string, number>;
}

export const examRecord = (grade: ExamGrade, at: number, secondsPerQuestion: number): ExamRecord => ({
  at,
  score: grade.score,
  total: grade.total,
  passed: grade.passed,
  secondsPerQuestion,
  faultsByTheme: grade.faultsByTheme,
});

/** Appends a record (oldest first) and keeps the last EXAM_HISTORY_MAX. */
export const pushExamRecord = (history: readonly ExamRecord[], record: ExamRecord): ExamRecord[] =>
  [...history, record].slice(-EXAM_HISTORY_MAX);
