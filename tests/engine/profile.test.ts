import { describe, expect, it } from 'vitest';
import {
  buildProfile,
  cleanName,
  daysUntilExam,
  examTarget,
  NAME_MAX,
  parseProfile,
  recommendThemes,
} from '../../src/engine/profile';
import { COURSE_CATALOG } from '../../src/content/catalog';

const NOW = Date.UTC(2026, 11, 17, 10);
const DAY = 86_400_000;
const answers = { examWhen: 'month', level: 'novice', reasons: ['family', 'job'], name: '  Léa  ' } as const;

describe('recommendThemes', () => {
  it('beginners with time follow the programme order, beginner themes first', () => {
    const slugs = recommendThemes('novice', 'soon');
    expect(slugs).toHaveLength(COURSE_CATALOG.length);
    expect(slugs[0]).toBe('dispositions-legales');
    const firstAdvanced = slugs.findIndex((s) => COURSE_CATALOG.find((c) => c.slug === s)?.level !== 'debutant');
    expect(slugs.slice(firstAdvanced).every((s) => COURSE_CATALOG.find((c) => c.slug === s)?.level !== 'debutant')).toBe(true);
  });

  it('learners who revise start with what the exam stresses', () => {
    expect(recommendThemes('revision', 'soon').slice(0, 2)).toEqual(['signalisation', 'priorites-intersections']);
    expect(recommendThemes('notions', 'unknown')[0]).toBe('signalisation');
  });

  it('a close exam focuses the list, even for a beginner', () => {
    const week = recommendThemes('novice', 'week');
    expect(week).toHaveLength(5);
    expect(week[0]).toBe('signalisation');
    expect(recommendThemes('novice', 'month')).toHaveLength(8);
  });

  it('never repeats a slug and only returns known themes', () => {
    const slugs = recommendThemes('revision', 'unknown');
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs.every((s) => COURSE_CATALOG.some((c) => c.slug === s))).toBe(true);
  });
});

describe('exam countdown', () => {
  it('maps each answer to an approximate date, unknown has none', () => {
    expect(examTarget('week', NOW)).toBe(NOW + 7 * DAY);
    expect(examTarget('month', NOW)).toBe(NOW + 30 * DAY);
    expect(examTarget('soon', NOW)).toBe(NOW + 75 * DAY);
    expect(examTarget('unknown', NOW)).toBeUndefined();
  });

  it('counts whole days left, never below zero', () => {
    const p = { examTarget: NOW + 7 * DAY };
    expect(daysUntilExam(p, NOW)).toBe(7);
    expect(daysUntilExam(p, NOW + 6.5 * DAY)).toBe(1);
    expect(daysUntilExam(p, NOW + 30 * DAY)).toBe(0);
    expect(daysUntilExam({}, NOW)).toBeNull();
  });
});

describe('buildProfile', () => {
  it('cleans the name, orders reasons canonically and adds target and themes', () => {
    const p = buildProfile(answers, NOW);
    expect(p).toMatchObject({ examWhen: 'month', level: 'novice', reasons: ['job', 'family'], name: 'Léa', completedAt: NOW });
    expect(p.examTarget).toBe(NOW + 30 * DAY);
    expect(p.recommended).toEqual(recommendThemes('novice', 'month'));
  });

  it('omits the optional fields when empty', () => {
    const p = buildProfile({ examWhen: 'unknown', level: 'notions', reasons: [], name: '   ' }, NOW);
    expect(p).not.toHaveProperty('name');
    expect(p).not.toHaveProperty('examTarget');
  });

  it('caps the name length and collapses spaces', () => {
    expect(cleanName('a  b'.padEnd(60, 'x'))).toHaveLength(NAME_MAX);
    expect(cleanName('  Jean   Pierre ')).toBe('Jean Pierre');
  });
});

describe('parseProfile', () => {
  const good = buildProfile(answers, NOW);

  it('absent is not a loss', () => {
    expect(parseProfile(undefined)).toEqual({ lossy: false });
  });

  it('round-trips a valid profile without loss', () => {
    expect(parseProfile(JSON.parse(JSON.stringify(good)))).toEqual({ profile: good, lossy: false });
  });

  it('drops a profile that is not an object or lacks a required field', () => {
    expect(parseProfile('x')).toEqual({ lossy: true });
    expect(parseProfile(null)).toEqual({ lossy: true });
    expect(parseProfile({ ...good, examWhen: 'tomorrow' })).toEqual({ lossy: true });
    expect(parseProfile({ ...good, level: 3 })).toEqual({ lossy: true });
    expect(parseProfile({ ...good, completedAt: 'now' })).toEqual({ lossy: true });
    expect(parseProfile({ ...good, completedAt: -1 })).toEqual({ lossy: true });
  });

  it('keeps the valid parts of a damaged profile and reports the loss', () => {
    const r = parseProfile({
      ...good,
      reasons: ['job', 'nope', 'job'],
      name: 42,
      examTarget: 'soon',
      recommended: ['signalisation', 7, 'signalisation'],
    });
    expect(r.lossy).toBe(true);
    expect(r.profile).toMatchObject({ reasons: ['job'], recommended: ['signalisation'] });
    expect(r.profile).not.toHaveProperty('name');
    expect(r.profile).not.toHaveProperty('examTarget');
  });

  it('reports non-array lists and an over-long name', () => {
    const r = parseProfile({ ...good, reasons: 'job', recommended: null, name: 'x'.repeat(40) });
    expect(r.lossy).toBe(true);
    expect(r.profile?.reasons).toEqual([]);
    expect(r.profile?.recommended).toEqual([]);
    expect(r.profile?.name).toHaveLength(NAME_MAX);
  });
});
