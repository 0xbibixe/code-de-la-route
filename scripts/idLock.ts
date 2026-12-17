import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { CourseSchema, type Course, type Question } from '../src/content/schema';

/** Lock file, relative to the project root: question id -> fingerprint of its meaning. */
export const ID_LOCK_FILE = 'src/content/idLock.json';
const COURSES_DIR = 'src/content/courses';
const FINGERPRINT_LENGTH = 12;

/** Short hash of what a question asks (type + prompt); answers and explanations may be edited freely. */
export function questionFingerprint(q: Question): string {
  return createHash('sha256').update(`${q.type}\n${q.prompt.trim()}`).digest('hex').slice(0, FINGERPRINT_LENGTH);
}

/** id -> fingerprint for every question, keys sorted so the file diffs cleanly. */
export function buildIdLock(courses: readonly Course[]): Record<string, string> {
  const pairs = courses
    .flatMap((c) => c.lessons.flatMap((l) => l.questions))
    .map((q) => [q.id, questionFingerprint(q)] as const)
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
  return Object.fromEntries(pairs);
}

/** Human-readable differences between the committed lock and the current content. */
export function diffIdLock(lock: Readonly<Record<string, string>>, current: Readonly<Record<string, string>>): string[] {
  const ids = [...new Set([...Object.keys(lock), ...Object.keys(current)])].sort();
  return ids.flatMap((id) => {
    const locked = lock[id];
    const now = current[id];
    if (locked === undefined) return [`${id} : nouvel id absent du verrou`];
    if (now === undefined) return [`${id} : id retiré du contenu`];
    return locked === now ? [] : [`${id} : sens modifié (prompt ou type)`];
  });
}

/** Every course JSON of the content folder, validated (`root` defaults to the working directory). */
export function readContentCourses(root: string = process.cwd()): Course[] {
  const dir = join(root, COURSES_DIR);
  return readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => CourseSchema.parse(JSON.parse(readFileSync(join(dir, f), 'utf8'))));
}
