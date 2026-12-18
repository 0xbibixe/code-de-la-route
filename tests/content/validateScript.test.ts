import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { checkSource, collectReport, LAW_ARTICLE, TODAY } from '../../scripts/validate-content';
import type { CatalogEntry } from '../../src/content/catalog';
import type { Question } from '../../src/content/schema';

const entry = (slug: string): CatalogEntry => ({
  slug,
  title: slug,
  theme: 1,
  track: 'regles',
  level: 'debutant',
  description: 'Une ligne.',
});

const source = {
  url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006842300/',
  date: '2025-06-01',
  ref: 'Code de la route R412-9',
  verified: '2026-12-01',
};

const mcq = (slug: string, n: number, src: Record<string, unknown> = source) => ({
  id: `${slug}.0.${n}`,
  type: 'mcq',
  prompt: 'Question ?',
  explanation: 'Parce que.',
  choices: ['A', 'B'],
  answerIndex: 0,
  source: src,
});

const course = (slug: string, src: Record<string, unknown> = source) => ({
  ...entry(slug),
  lessons: [
    {
      id: `${slug}.0`,
      title: 'Leçon',
      summary: 'Résumé.',
      keyPoints: ['a', 'b', 'c'],
      questions: [1, 2, 3, 4, 5].map((n) => mcq(slug, n, src)),
    },
  ],
});

let dir = '';
afterEach(() => {
  if (dir) rmSync(dir, { recursive: true, force: true });
  dir = '';
});

function setup(files: Record<string, string>): string {
  dir = mkdtempSync(join(tmpdir(), 'pp-validate-'));
  for (const [name, text] of Object.entries(files)) writeFileSync(join(dir, name), text);
  return dir;
}

const q = (src: Partial<typeof source>) => mcq('x', 1, { ...source, ...src }) as unknown as Question;

describe('validate-content report', () => {
  it('tolerates an empty courses folder: absent themes are listed, no error', () => {
    const d = setup({});
    const report = collectReport(d, [entry('a'), entry('b')], null);
    expect(report.errors).toEqual([]);
    expect(report.rows.map((r) => [r.slug, r.lessons])).toEqual([['a', 'absent'], ['b', 'absent']]);
  });

  it('lists every catalogue theme, including invalid and unreadable ones', () => {
    const bad = { ...course('bad'), lessons: [{ ...course('bad').lessons[0], questions: [] }] };
    const d = setup({
      'ok.json': JSON.stringify(course('ok')),
      'bad.json': JSON.stringify(bad),
      'broken.json': '{bad',
    });
    const report = collectReport(d, [entry('ok'), entry('bad'), entry('broken'), entry('gone')], null);
    expect(report.rows.map((r) => [r.slug, r.lessons])).toEqual([['ok', 1], ['bad', 'INVALIDE'], ['broken', 'ILLISIBLE'], ['gone', 'absent']]);
    expect(report.errors).toEqual(
      expect.arrayContaining([expect.stringMatching(/^bad: lessons\.0\.questions - /), expect.stringMatching(/^broken: JSON illisible/)]),
    );
    expect(report.errors).toHaveLength(2);
  });

  it('a missing file is an error when asked for with --only', () => {
    const d = setup({});
    expect(collectReport(d, [entry('gone')], ['gone']).errors).toEqual(['gone: fichier manquant']);
  });

  it('a valid set has no errors and a coverage row per theme (types, media)', () => {
    const d = setup({ 'ok.json': JSON.stringify(course('ok')) });
    expect(collectReport(d, [entry('ok')], null)).toEqual({
      rows: [{ slug: 'ok', theme: 1, lessons: 1, questions: 5, media: 0, mcq: 5, multi: 0, truefalse: 0, blank: 0, order: 0, match: 0, split: 0 }],
      errors: [],
    });
  });

  it('flags a content file that is not in the catalogue', () => {
    const d = setup({ 'ok.json': JSON.stringify(course('ok')), 'extra.json': JSON.stringify(course('extra')) });
    expect(collectReport(d, [entry('ok')], null).errors).toEqual(['extra.json: fichier de thème inconnu (absent du catalogue)']);
  });

  it('refuses a non-https source (through the schema)', () => {
    const d = setup({ 'ok.json': JSON.stringify(course('ok', { ...source, url: 'http://www.legifrance.gouv.fr/' })) });
    expect(collectReport(d, [entry('ok')], null).rows[0]?.lessons).toBe('INVALIDE');
  });
});

describe('source policy', () => {
  it('refuses dates in the future', () => {
    expect(checkSource(q({ date: '2026-12-18' }), TODAY)).toHaveLength(1);
    expect(checkSource(q({ verified: '2027-01-01' }), TODAY)).toHaveLength(1);
    expect(checkSource(q({ date: TODAY, verified: TODAY }), TODAY)).toEqual([]);
  });

  it('refuses a source older than 5 years unless ref cites a law article', () => {
    expect(checkSource(q({ date: '2020-01-01', ref: 'Code de la route R412-9' }), TODAY)).toEqual([]);
    expect(checkSource(q({ date: '2019-01-01', ref: 'article L221-2' }), TODAY)).toEqual([]);
    expect(checkSource(q({ date: '2019-01-01', ref: 'Guide Sécurité routière 2019' }), TODAY)).toHaveLength(1);
    expect(checkSource(q({ date: '2019-01-01', ref: undefined }), TODAY)).toHaveLength(1);
    // Exactly 5 years old is still fine.
    expect(checkSource(q({ date: '2021-12-17', ref: undefined }), TODAY)).toEqual([]);
  });

  it('recognises article citations', () => {
    for (const ok of ['Code de la route R412-9', 'art. R. 413-2', 'Article L221-2', 'arrêté du 7 juin 2016, article 3', 'D312-1-2']) {
      expect(LAW_ARTICLE.test(ok), ok).toBe(true);
    }
    for (const no of ['Guide 2019', 'Brochure ministère', 'page d’accueil']) expect(LAW_ARTICLE.test(no), no).toBe(false);
  });
});
