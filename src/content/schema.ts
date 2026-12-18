import '../lib/zodConfig';
import { z } from 'zod';

export const TRACKS = [
  'regles',
  'conducteur',
  'route',
  'usagers',
  'vehicule',
  'secours',
] as const;
export const LEVELS = ['debutant', 'intermediaire', 'avance'] as const;

export const TrackSchema = z.enum(TRACKS);
export const LevelSchema = z.enum(LEVELS);

const nonEmpty = z.string().trim().min(1);

/** Where a fact comes from. Every question carries one: accuracy is the point of the app. */
const isHttpsUrl = (value: string): boolean => {
  try {
    const u = new URL(value);
    return u.protocol === 'https:' && u.username === '' && u.password === '';
  } catch {
    return false;
  }
};
const httpsUrl = z.string().refine(isHttpsUrl, { message: 'lien attendu en https://' });
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'date attendue au format AAAA-MM-JJ');

export const SourceSchema = z.object({
  /** Official page the rule was read on (legifrance, securite-routiere.gouv.fr, service-public.gouv.fr...). */
  url: httpsUrl,
  /** Publication or last-update date of that page (YYYY-MM-DD). */
  date: isoDate,
  /** Legal reference, e.g. "Code de la route R412-9". Optional when the page has none. */
  ref: nonEmpty.optional(),
  /** Date the fact was last checked against the source (YYYY-MM-DD). */
  verified: isoDate,
});

/** Visual attached to a question: a catalogue sign, an animated scene, or a rendered clip. */
export const MediaSchema = z.object({
  kind: z.enum(['sign', 'scene', 'clip']),
  /** sign: official code (A13b); scene: scene id in src/scenes; clip: file name in public/clips. */
  ref: nonEmpty,
  /** Text alternative describing what is shown, for screen readers and for the question itself. */
  alt: nonEmpty,
});

const hasDuplicates = (values: readonly string[]): boolean =>
  new Set(values.map((v) => v.trim().toLowerCase())).size !== values.length;

const base = {
  id: nonEmpty,
  prompt: nonEmpty,
  explanation: nonEmpty,
  source: SourceSchema,
  media: MediaSchema.optional(),
};

export const McqSchema = z
  .object({
    ...base,
    type: z.literal('mcq'),
    choices: z.array(nonEmpty).min(2).max(5),
    answerIndex: z.number().int().min(0),
    context: z.string().optional(),
  })
  .superRefine((q, ctx) => {
    if (q.answerIndex >= q.choices.length) {
      ctx.addIssue({ code: 'custom', path: ['answerIndex'], message: 'answerIndex hors limites' });
    }
    if (hasDuplicates(q.choices)) {
      ctx.addIssue({ code: 'custom', path: ['choices'], message: 'choix en double' });
    }
  });

/** Exam style: several choices can be right; the learner must tick exactly the right set. */
export const MultiSchema = z
  .object({
    ...base,
    type: z.literal('multi'),
    choices: z.array(nonEmpty).min(2).max(5),
    answerIndexes: z.array(z.number().int().min(0)).min(1),
  })
  .superRefine((q, ctx) => {
    if (q.answerIndexes.some((i) => i >= q.choices.length)) {
      ctx.addIssue({ code: 'custom', path: ['answerIndexes'], message: 'answerIndexes hors limites' });
    }
    if (new Set(q.answerIndexes).size !== q.answerIndexes.length) {
      ctx.addIssue({ code: 'custom', path: ['answerIndexes'], message: 'index en double' });
    }
    if (hasDuplicates(q.choices)) {
      ctx.addIssue({ code: 'custom', path: ['choices'], message: 'choix en double' });
    }
  });

export const TrueFalseSchema = z.object({
  ...base,
  type: z.literal('truefalse'),
  answer: z.boolean(),
});

export const BlankSchema = z
  .object({
    ...base,
    type: z.literal('blank'),
    options: z.array(nonEmpty).min(2).max(5),
    answerIndex: z.number().int().min(0),
  })
  .superRefine((q, ctx) => {
    if (!q.prompt.includes('___')) {
      ctx.addIssue({ code: 'custom', path: ['prompt'], message: "le prompt doit contenir '___'" });
    }
    if (q.answerIndex >= q.options.length) {
      ctx.addIssue({ code: 'custom', path: ['answerIndex'], message: 'answerIndex hors limites' });
    }
    if (hasDuplicates(q.options)) {
      ctx.addIssue({ code: 'custom', path: ['options'], message: 'options en double' });
    }
  });

export const OrderSchema = z
  .object({
    ...base,
    type: z.literal('order'),
    items: z.array(nonEmpty).min(3).max(6),
  })
  .superRefine((q, ctx) => {
    if (hasDuplicates(q.items)) {
      ctx.addIssue({ code: 'custom', path: ['items'], message: 'éléments en double' });
    }
  });

export const MatchSchema = z
  .object({
    ...base,
    type: z.literal('match'),
    pairs: z.array(z.object({ left: nonEmpty, right: nonEmpty })).min(3).max(5),
  })
  .superRefine((q, ctx) => {
    if (hasDuplicates(q.pairs.map((p) => p.left)) || hasDuplicates(q.pairs.map((p) => p.right))) {
      ctx.addIssue({ code: 'custom', path: ['pairs'], message: 'paires en double' });
    }
  });

/**
 * Official exam layout: one stem, then two or three statements each answered Oui / Non
 * (on the exam: A/B for the first line, C/D for the second). Right only if every line is right.
 */
export const SplitSchema = z
  .object({
    ...base,
    type: z.literal('split'),
    parts: z.array(z.object({ text: nonEmpty, answer: z.boolean() })).min(2).max(3),
  })
  .superRefine((q, ctx) => {
    if (hasDuplicates(q.parts.map((p) => p.text))) {
      ctx.addIssue({ code: 'custom', path: ['parts'], message: 'affirmations en double' });
    }
  });

export const QuestionSchema = z.discriminatedUnion('type', [
  McqSchema,
  MultiSchema,
  TrueFalseSchema,
  BlankSchema,
  OrderSchema,
  MatchSchema,
  SplitSchema,
]);

export const LessonSchema = z.object({
  id: nonEmpty,
  title: nonEmpty,
  summary: nonEmpty.max(240),
  keyPoints: z.array(nonEmpty).min(3).max(6),
  questions: z.array(QuestionSchema).min(5),
});

export const CourseSchema = z.object({
  slug: nonEmpty,
  title: nonEmpty,
  /** Official ETG programme theme number (1..10) or 11+ for cross-cutting units (signs, priorities). */
  theme: z.number().int().min(1),
  track: TrackSchema,
  level: LevelSchema,
  /** One line: what the unit covers. */
  description: nonEmpty.max(200),
  lessons: z.array(LessonSchema).min(1),
});

export type Mcq = z.infer<typeof McqSchema>;
export type Multi = z.infer<typeof MultiSchema>;
export type Source = z.infer<typeof SourceSchema>;
export type Media = z.infer<typeof MediaSchema>;
export type TrueFalse = z.infer<typeof TrueFalseSchema>;
export type Blank = z.infer<typeof BlankSchema>;
export type Order = z.infer<typeof OrderSchema>;
export type Match = z.infer<typeof MatchSchema>;
export type Split = z.infer<typeof SplitSchema>;
export type Question = z.infer<typeof QuestionSchema>;
export type Lesson = z.infer<typeof LessonSchema>;
export type Course = z.infer<typeof CourseSchema>;
export type Track = z.infer<typeof TrackSchema>;
export type Level = z.infer<typeof LevelSchema>;

/** Cross-field checks that a single-object schema cannot express. Returns error messages. */
export function validateCourse(c: Course): string[] {
  const errors: string[] = [];
  const lessonIds = new Set<string>();
  const questionIds = new Set<string>();
  c.lessons.forEach((lesson, i) => {
    if (lesson.id !== `${c.slug}.${i}`) {
      errors.push(`${c.slug}: leçon #${i} a l'id '${lesson.id}' (attendu '${c.slug}.${i}')`);
    }
    if (lessonIds.has(lesson.id)) errors.push(`${c.slug}: id de leçon en double '${lesson.id}'`);
    lessonIds.add(lesson.id);
    lesson.questions.forEach((q, n) => {
      const expected = `${c.slug}.${i}.${n + 1}`;
      if (q.id !== expected) errors.push(`${c.slug}: question '${q.id}' (attendu '${expected}')`);
      if (questionIds.has(q.id)) errors.push(`${c.slug}: id de question en double '${q.id}'`);
      questionIds.add(q.id);
    });
  });
  return errors;
}
