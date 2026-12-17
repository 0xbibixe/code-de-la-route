import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { COURSE_CATALOG, type CatalogEntry } from '../src/content/catalog';
import { CourseSchema, validateCourse } from '../src/content/schema';

const COURSES_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'content', 'courses');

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
  lessons: number | string;
  questions: number | string;
  partial: string;
}

export interface Report {
  rows: Row[];
  errors: string[];
}

const placeholder = (slug: string, status: string): Row => ({ slug, lessons: status, questions: '-', partial: '-' });

/** Checks one catalogue course file; always yields a table row, plus its errors. */
function checkCourse(dir: string, entry: CatalogEntry, only: boolean): Report {
  const file = join(dir, `${entry.slug}.json`);
  if (!existsSync(file)) {
    return { rows: [placeholder(entry.slug, 'MANQUANT')], errors: [`${entry.slug}: ${only ? 'fichier manquant' : 'fichier JSON manquant'}`] };
  }
  let raw: unknown;
  try {
    raw = JSON.parse(readFileSync(file, 'utf8'));
  } catch (e) {
    return { rows: [placeholder(entry.slug, 'ILLISIBLE')], errors: [`${entry.slug}: JSON illisible (${(e as Error).message})`] };
  }
  const parsed = CourseSchema.safeParse(raw);
  if (!parsed.success) {
    const errors = parsed.error.issues.map((issue) => `${entry.slug}: ${issue.path.join('.')} - ${issue.message}`);
    return { rows: [placeholder(entry.slug, 'INVALIDE')], errors };
  }
  const course = parsed.data;
  const errors = [...validateCourse(course)];
  if (course.slug !== entry.slug) errors.push(`${entry.slug}: slug du JSON '${course.slug}' différent`);
  if (course.lessons.length !== entry.lessonCountOfficial) {
    errors.push(`${entry.slug}: ${course.lessons.length} leçons (officiel: ${entry.lessonCountOfficial})`);
  }
  if (course.lessonCountOfficial !== entry.lessonCountOfficial) {
    errors.push(`${entry.slug}: lessonCountOfficial JSON ${course.lessonCountOfficial} != catalogue ${entry.lessonCountOfficial}`);
  }
  const row: Row = {
    slug: entry.slug,
    lessons: course.lessons.length,
    questions: course.lessons.reduce((s, l) => s + l.questions.length, 0),
    partial: course.partial ? 'oui' : 'non',
  };
  return { rows: [row], errors };
}

/** Builds the per-course table and the error list for `dir` against `catalog` (optionally `--only`). */
export function collectReport(dir: string, catalog: readonly CatalogEntry[], only: readonly string[] | null): Report {
  const catalogSlugs = new Set(catalog.map((c) => c.slug));
  const errors: string[] = [];
  const rows: Row[] = [];
  for (const slug of only ?? []) {
    if (!catalogSlugs.has(slug)) errors.push(`${slug}: slug absent du catalogue`);
  }
  for (const entry of catalog.filter((c) => !only || only.includes(c.slug))) {
    const r = checkCourse(dir, entry, only !== null);
    rows.push(...r.rows);
    errors.push(...r.errors);
  }
  if (!only && existsSync(dir)) {
    for (const f of readdirSync(dir)) {
      if (f.endsWith('.json') && !catalogSlugs.has(f.slice(0, -5))) {
        errors.push(`${f}: fichier de cours inconnu (absent du catalogue)`);
      }
    }
  }
  return { rows, errors };
}

function main(): void {
  const { rows, errors } = collectReport(COURSES_DIR, COURSE_CATALOG, parseOnly(process.argv.slice(2)));
  console.table(rows);
  if (errors.length > 0) {
    console.error(`\n${errors.length} erreur(s) :`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log('Contenu valide.');
}

// Run only as a CLI (tests import collectReport).
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
