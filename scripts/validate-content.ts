import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { COURSE_CATALOG, type CatalogEntry } from '../src/content/catalog';
import { CourseSchema, validateCourse, type Course, type Question } from '../src/content/schema';

const COURSES_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'content', 'courses');

/** Reference day of the project: no source date or verification date may be later than this. */
export const TODAY = '2026-12-17';

/** A source older than this many years is an error... */
export const MAX_SOURCE_AGE_YEARS = 5;

/**
 * ...unless its `ref` cites a legal article (Code de la route R412-9, arrêté article 3...): the
 * text of a law is stable, so the age of the page that quotes it does not matter. Anything else
 * (a brochure, a news page, a ref-less source) must be re-read and re-dated when it gets old.
 */
export const LAW_ARTICLE = /\b(articles?|art\.?)\s*[LRD]?\.?\s*\d|\b[LRD]\.?\s?\d{2,4}(-\d+)+/i;

const QUESTION_TYPES = ['mcq', 'multi', 'truefalse', 'blank', 'order', 'match', 'split'] as const;

function parseOnly(argv: string[]): string[] | null {
  const i = argv.indexOf('--only');
  if (i === -1) return null;
  const value = argv[i + 1];
  if (!value) {
    console.error('--only attend une liste de slugs séparés par des virgules');
    process.exit(1);
  }
  return value.split(',').map((s) => s.trim()).filter(Boolean);
}

export interface Row {
  slug: string;
  theme: number;
  lessons: number | string;
  questions: number | string;
  media: number | string;
  mcq: number | string;
  multi: number | string;
  truefalse: number | string;
  blank: number | string;
  order: number | string;
  match: number | string;
  split: number | string;
}

export interface Report {
  rows: Row[];
  errors: string[];
}

const dash = (slug: string, theme: number, status: string): Row => ({
  slug, theme, lessons: status, questions: '-', media: '-', mcq: '-', multi: '-', truefalse: '-', blank: '-', order: '-', match: '-', split: '-',
});

const subtractYears = (isoDate: string, years: number): string =>
  `${Number(isoDate.slice(0, 4)) - years}${isoDate.slice(4)}`;

/** Source-policy errors of one question (dates, age). The https rule lives in the schema. */
export function checkSource(q: Question, today: string): string[] {
  const { date, verified, ref } = q.source;
  const errors: string[] = [];
  if (date > today) errors.push(`${q.id}: source.date ${date} dans le futur (> ${today})`);
  if (verified > today) errors.push(`${q.id}: source.verified ${verified} dans le futur (> ${today})`);
  if (date < subtractYears(today, MAX_SOURCE_AGE_YEARS) && !(ref && LAW_ARTICLE.test(ref))) {
    errors.push(`${q.id}: source du ${date} vieille de plus de ${MAX_SOURCE_AGE_YEARS} ans sans article de loi en ref`);
  }
  return errors;
}

function rowOf(course: Course): Row {
  const qs = course.lessons.flatMap((l) => l.questions);
  const count = (t: (typeof QUESTION_TYPES)[number]) => qs.filter((q) => q.type === t).length;
  return {
    slug: course.slug,
    theme: course.theme,
    lessons: course.lessons.length,
    questions: qs.length,
    media: qs.filter((q) => q.media !== undefined).length,
    mcq: count('mcq'),
    multi: count('multi'),
    truefalse: count('truefalse'),
    blank: count('blank'),
    order: count('order'),
    match: count('match'),
    split: count('split'),
  };
}

/** Checks one catalogue course file; always yields a table row, plus its errors. A missing file is not an error unless asked with --only. */
function checkCourse(dir: string, entry: CatalogEntry, only: boolean, today: string): Report {
  const file = join(dir, `${entry.slug}.json`);
  if (!existsSync(file)) {
    return only
      ? { rows: [dash(entry.slug, entry.theme, 'MANQUANT')], errors: [`${entry.slug}: fichier manquant`] }
      : { rows: [dash(entry.slug, entry.theme, 'absent')], errors: [] };
  }
  let raw: unknown;
  try {
    raw = JSON.parse(readFileSync(file, 'utf8'));
  } catch (e) {
    return { rows: [dash(entry.slug, entry.theme, 'ILLISIBLE')], errors: [`${entry.slug}: JSON illisible (${(e as Error).message})`] };
  }
  const parsed = CourseSchema.safeParse(raw);
  if (!parsed.success) {
    const errors = parsed.error.issues.map((issue) => `${entry.slug}: ${issue.path.join('.')} - ${issue.message}`);
    return { rows: [dash(entry.slug, entry.theme, 'INVALIDE')], errors };
  }
  const course = parsed.data;
  const errors = [...validateCourse(course)];
  if (course.slug !== entry.slug) errors.push(`${entry.slug}: slug du JSON '${course.slug}' différent`);
  if (course.theme !== entry.theme) errors.push(`${entry.slug}: thème ${course.theme} (catalogue: ${entry.theme})`);
  if (course.track !== entry.track) errors.push(`${entry.slug}: parcours '${course.track}' (catalogue: '${entry.track}')`);
  for (const lesson of course.lessons) for (const q of lesson.questions) errors.push(...checkSource(q, today));
  return { rows: [rowOf(course)], errors };
}

/** Builds the coverage table (per theme: questions, types, media) and the error list. Tolerates an empty courses folder. */
export function collectReport(
  dir: string,
  catalog: readonly CatalogEntry[],
  only: readonly string[] | null,
  today: string = TODAY,
): Report {
  const catalogSlugs = new Set(catalog.map((c) => c.slug));
  const errors: string[] = [];
  const rows: Row[] = [];
  for (const slug of only ?? []) {
    if (!catalogSlugs.has(slug)) errors.push(`${slug}: slug absent du catalogue`);
  }
  for (const entry of catalog.filter((c) => !only || only.includes(c.slug))) {
    const r = checkCourse(dir, entry, only !== null, today);
    rows.push(...r.rows);
    errors.push(...r.errors);
  }
  if (!only && existsSync(dir)) {
    for (const f of readdirSync(dir)) {
      if (f.endsWith('.json') && !catalogSlugs.has(f.slice(0, -5))) {
        errors.push(`${f}: fichier de thème inconnu (absent du catalogue)`);
      }
    }
  }
  return { rows, errors };
}

function main(): void {
  const { rows, errors } = collectReport(COURSES_DIR, COURSE_CATALOG, parseOnly(process.argv.slice(2)));
  console.table(rows);
  const total = rows.reduce((s, r) => s + (typeof r.questions === 'number' ? r.questions : 0), 0);
  console.log(`Questions au total : ${total}`);
  if (errors.length > 0) {
    console.error(`\n${errors.length} erreur(s) :`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log('Contenu valide.');
}

// Run only as a CLI (tests import collectReport).
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
