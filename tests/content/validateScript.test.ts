import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { collectReport } from '../../scripts/validate-content';
import type { CatalogEntry } from '../../src/content/catalog';

const entry = (slug: string): CatalogEntry => ({
  slug,
  title: slug,
  url: `https://academy.claude.com/fr/courses/${slug}`,
  track: 'fondamentaux',
  level: 'debutant',
  durationMin: 60,
  hasQuiz: true,
  hasBadge: true,
  lessonCountOfficial: 1,
});

const mcq = (slug: string, n: number) => ({
  id: `${slug}.0.${n}`,
  type: 'mcq',
  prompt: 'Question ?',
  explanation: 'Parce que.',
  choices: ['A', 'B'],
  answerIndex: 0,
});

const course = (slug: string) => ({
  ...entry(slug),
  partial: false,
  lessons: [
    {
      id: `${slug}.0`,
      title: 'Leçon',
      summary: 'Résumé.',
      keyPoints: ['a', 'b', 'c'],
      questions: [1, 2, 3, 4, 5].map((n) => mcq(slug, n)),
    },
  ],
});

let dir = '';
afterEach(() => {
  if (dir) rmSync(dir, { recursive: true, force: true });
  dir = '';
});

function setup(files: Record<string, string>): string {
  dir = mkdtempSync(join(tmpdir(), 'pa-validate-'));
  for (const [name, text] of Object.entries(files)) writeFileSync(join(dir, name), text);
  return dir;
}

describe('validate-content report', () => {
  it('lists every catalogue course in the table, including invalid and unreadable ones', () => {
    const bad = { ...course('bad'), lessons: [{ ...course('bad').lessons[0], questions: [] }] };
    const d = setup({
      'ok.json': JSON.stringify(course('ok')),
      'bad.json': JSON.stringify(bad),
      'broken.json': '{bad',
    });
    const report = collectReport(d, [entry('ok'), entry('bad'), entry('broken'), entry('gone')], null);
    expect(report.rows.map((r) => [r.slug, r.lessons])).toEqual([
      ['ok', 1],
      ['bad', 'INVALIDE'],
      ['broken', 'ILLISIBLE'],
      ['gone', 'MANQUANT'],
    ]);
    expect(report.errors).toEqual(
      expect.arrayContaining([
        expect.stringMatching(/^bad: lessons\.0\.questions - /),
        expect.stringMatching(/^broken: JSON illisible/),
        'gone: fichier JSON manquant',
      ]),
    );
  });

  it('a valid set has no errors', () => {
    const d = setup({ 'ok.json': JSON.stringify(course('ok')) });
    expect(collectReport(d, [entry('ok')], null)).toEqual({
      rows: [{ slug: 'ok', lessons: 1, questions: 5, partial: 'non' }],
      errors: [],
    });
  });

  it('flags a content file that is not in the catalogue', () => {
    const d = setup({ 'ok.json': JSON.stringify(course('ok')), 'extra.json': JSON.stringify(course('extra')) });
    expect(collectReport(d, [entry('ok')], null).errors).toEqual([
      'extra.json: fichier de cours inconnu (absent du catalogue)',
    ]);
  });
});
