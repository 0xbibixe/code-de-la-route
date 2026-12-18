import { COURSE_CATALOG } from '../../content';
import type { Question } from '../../content/schema';
import type { Answer } from '../../engine/grade';
import { plural } from '../lib/labels';

/** Shown wherever the exam format is described: what is official, what is an estimate. */
export const EXAM_FORMAT_NOTE =
  'Format officiel : 40 questions, 35 bonnes réponses minimum. Chrono et barème des réponses multiples : estimation.';

export const themeTitle = (slug: string): string => COURSE_CATALOG.find((c) => c.slug === slug)?.title ?? slug;

export const faultsLabel = (n: number): string => plural(n, 'faute', 'fautes');

/** "lesson id" of a question id (`<slug>.<lesson>.<n>`), as used by the lesson route. */
export const lessonIdOfQuestion = (id: string): string => id.split('.').slice(0, 2).join('.');

/** Readable text of what the learner answered, for the review of missed questions. */
export function givenAnswerText(q: Question, a: Answer | null): string {
  if (a === null) return 'Pas de réponse (temps écoulé)';
  if (q.type === 'truefalse') return a === true ? 'Vrai' : 'Faux';
  if (q.type === 'mcq' && typeof a === 'number') return q.choices[a] ?? '';
  if (q.type === 'blank' && typeof a === 'number') return q.options[a] ?? '';
  if (q.type === 'multi' && Array.isArray(a)) {
    const picked = (a as number[]).map((i) => q.choices[i] ?? '').filter(Boolean);
    return picked.length > 0 ? picked.join(' ; ') : 'Aucune case cochée';
  }
  if (q.type === 'split' && Array.isArray(a)) {
    return q.parts.map((p, i) => `${p.text} : ${a[i] === true ? 'Oui' : a[i] === false ? 'Non' : '?'}`).join(' ; ');
  }
  if (q.type === 'order' && Array.isArray(a)) return (a as string[]).map((t, i) => `${i + 1}. ${t}`).join('  ');
  if (q.type === 'match' && typeof a === 'object' && !Array.isArray(a)) {
    return Object.entries(a as Record<string, string>).map(([l, r]) => `${l} = ${r}`).join(' ; ');
  }
  return '';
}

/** Date "YYYY-MM-DD" shown the French way. */
export const frenchDate = (iso: string): string => iso.split('-').reverse().join('/');
