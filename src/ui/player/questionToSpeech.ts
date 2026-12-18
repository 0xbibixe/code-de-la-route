import type { Question } from '../../content/schema';

/** Exam-style instruction shown (in parentheses) right under the prompt, and read aloud. */
export const HINT_SINGLE = 'Une réponse possible';
export const HINT_MULTI = 'Plusieurs réponses possibles';
export const HINT_SPLIT = 'Réponds OUI ou NON à chaque affirmation';

/** Exam letters: A, B for the first line, C, D for the second, E, F for the third. */
export const letter = (i: number): string => String.fromCharCode(65 + i);

const number = String.raw`(\d+(?:[.,]\d+)?)`;
/** End of a unit word (`\b` fails before an accented letter such as the è of "mètres"). */
const END = String.raw`(?![\p{L}\d])`;
const plural = (n: string, one: string, many: string): string => (n === '1' ? one : many);

/** Replaces symbols and abbreviations French text-to-speech reads badly (km/h, %, °, STOP...). */
export function normalizeForSpeech(text: string): string {
  return text
    .replace(/_{2,}|…/g, ' blanc ')
    .replace(new RegExp(`${number}\\s?km\\s?/\\s?h${END}`, 'giu'), '$1 kilomètres par heure')
    .replace(/\bkm\s?\/\s?h\b/gi, 'kilomètres par heure')
    .replace(new RegExp(`${number}\\s?mg\\s?/\\s?l${END}`, 'giu'), '$1 milligrammes par litre')
    .replace(new RegExp(`${number}\\s?g\\s?/\\s?l${END}`, 'giu'), '$1 grammes par litre')
    .replace(new RegExp(`${number}\\s?%`, 'gu'), '$1 pour cent')
    .replace(/%/g, ' pour cent')
    .replace(new RegExp(`${number}\\s?°\\s?C${END}`, 'gu'), (_m, n: string) => `${n} ${plural(n, 'degré', 'degrés')} Celsius`)
    .replace(new RegExp(`${number}\\s?°`, 'gu'), (_m, n: string) => `${n} ${plural(n, 'degré', 'degrés')}`)
    .replace(/°/g, ' degrés')
    .replace(new RegExp(`${number}\\s?km${END}`, 'giu'), (_m, n: string) => `${n} ${plural(n, 'kilomètre', 'kilomètres')}`)
    .replace(new RegExp(`${number}\\s?kg${END}`, 'giu'), (_m, n: string) => `${n} ${plural(n, 'kilogramme', 'kilogrammes')}`)
    .replace(new RegExp(`${number}\\s?cm${END}`, 'giu'), (_m, n: string) => `${n} ${plural(n, 'centimètre', 'centimètres')}`)
    .replace(new RegExp(`${number}\\s?m${END}`, 'gu'), (_m, n: string) => `${n} ${plural(n, 'mètre', 'mètres')}`)
    .replace(new RegExp(`${number}\\s?t${END}`, 'gu'), (_m, n: string) => `${n} ${plural(n, 'tonne', 'tonnes')}`)
    .replace(/€/g, ' euros')
    .replace(/\bn°/gi, 'numéro')
    .replace(/\bSTOP\b/g, 'stop')
    .replace(/\s*&\s*/g, ' et ')
    .replace(/\s*[/]\s*/g, ' ou ')
    .replace(/[«»"]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** One spoken sentence: normalised, with a final stop so the voice pauses before the next one. */
function sentence(text: string): string {
  const t = normalizeForSpeech(text).replace(/\s+([,.;?!])/g, '$1');
  if (t === '') return '';
  return /[.?!…:]$/.test(t) ? t : `${t}.`;
}

const byFrench = (a: string, b: string): number => a.localeCompare(b, 'fr');

function bodyOf(q: Question): string[] {
  switch (q.type) {
    case 'mcq':
      return [HINT_SINGLE, ...q.choices.map((c, i) => `Réponse ${letter(i)} : ${c}`)];
    case 'multi':
      return [HINT_MULTI, ...q.choices.map((c, i) => `Réponse ${letter(i)} : ${c}`)];
    case 'truefalse':
      return [HINT_SINGLE, 'Réponse A : vrai', 'Réponse B : faux'];
    case 'split':
      return [
        HINT_SPLIT,
        ...q.parts.map((p, i) => `Affirmation ${i + 1}, réponse ${letter(i * 2)} pour oui, ${letter(i * 2 + 1)} pour non : ${p.text}`),
      ];
    case 'blank':
      return [HINT_SINGLE, ...q.options.map((o, i) => `Réponse ${letter(i)} : ${o}`)];
    // Items and definitions are read in a fixed neutral order so the sequence is never given away.
    case 'order':
      return ['Remets les étapes dans le bon ordre', ...[...q.items].sort(byFrench)];
    case 'match':
      return [
        'Associe chaque terme à sa définition',
        ...q.pairs.map((p) => `Terme : ${p.left}`),
        ...q.pairs.map((p) => p.right).sort(byFrench).map((r) => `Définition : ${r}`),
      ];
  }
}

/**
 * What the exam voice reads: scenario, prompt (a gap is read "blanc"), the instruction, then every
 * statement or choice, as short sentences so the voice pauses between them.
 */
export function questionToSpeech(q: Question): string {
  const context = q.type === 'mcq' && q.context ? [`Scénario : ${q.context}`] : [];
  return [...context, q.prompt, ...bodyOf(q)].map(sentence).filter(Boolean).join(' ');
}
