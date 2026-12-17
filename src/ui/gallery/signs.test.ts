import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ALL_FAMILIES, familyCounts, filterSigns, SIGN_FAMILIES, SIGNS, signFamily } from './signs';

describe('signFamily', () => {
  it.each([
    ['A13b', 'A'],
    ['AB4', 'AB'],
    ['B14', 'B'],
    ['C113', 'C'],
    ['M9z', 'M'],
    ['R11', 'R'],
    ['J10', 'OTHER'],
    ['G1', 'OTHER'],
  ])('%s belongs to %s', (code, family) => {
    expect(signFamily(code)).toBe(family);
  });
});

describe('filterSigns', () => {
  it('keeps every sign when nothing is selected', () => {
    expect(filterSigns(SIGNS)).toHaveLength(SIGNS.length);
    expect(filterSigns(SIGNS, ALL_FAMILIES, '  ')).toHaveLength(SIGNS.length);
  });

  it('filters by family without mixing A and AB', () => {
    const danger = filterSigns(SIGNS, 'A');
    expect(danger.length).toBeGreaterThan(0);
    expect(danger.every((s) => signFamily(s.code) === 'A')).toBe(true);
    expect(danger.some((s) => s.code.startsWith('AB'))).toBe(false);
  });

  it('matches a code or a label, ignoring case and accents', () => {
    expect(filterSigns(SIGNS, ALL_FAMILIES, 'b14').map((s) => s.code)).toContain('B14');
    expect(filterSigns(SIGNS, ALL_FAMILIES, 'CEDEZ').map((s) => s.code)).toContain('AB3a');
    expect(filterSigns(SIGNS, ALL_FAMILIES, 'chaussee retrecie').length).toBeGreaterThan(0);
  });

  it('combines family and text, and can match nothing', () => {
    expect(filterSigns(SIGNS, 'M', 'distance').map((s) => s.code)).toEqual(['M1']);
    expect(filterSigns(SIGNS, 'B', 'zzzz')).toEqual([]);
  });
});

describe('catalogue', () => {
  it('partitions the whole index into the offered families', () => {
    const counts = familyCounts(SIGNS);
    expect(counts.reduce((n, c) => n + c.count, 0)).toBe(SIGNS.length);
    expect(counts.every((c) => c.count > 0)).toBe(true);
    expect(SIGN_FAMILIES.map((f) => f.id)).toContain('OTHER');
  });

  it('has an svg file for every listed sign', () => {
    const missing = SIGNS.filter((s) => !existsSync(resolve(process.cwd(), `public/signs/${s.code}.svg`)));
    expect(missing).toEqual([]);
  });
});
