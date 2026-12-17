import { describe, expect, it } from 'vitest';
import { evaluateAchievements } from '../../src/engine/achievements';
import { createInitialState } from '../../src/engine/types';
import type { LearnerState } from '../../src/engine/types';
import { deepFreeze } from './fixtures';

const base = (): LearnerState => createInitialState();
const withStreak = (n: number): LearnerState => ({
  ...base(),
  streak: { ...base().streak, count: n, best: n },
});

describe('evaluateAchievements', () => {
  it('fresh state unlocks nothing', () => {
    expect(evaluateAchievements(base())).toEqual([]);
  });
  it('first lesson', () => {
    const s = { ...base(), lessonDone: { 'c.0': { score: 0.5, at: 1 } } };
    expect(evaluateAchievements(s)).toEqual(['first-lesson']);
  });
  it('perfect lesson', () => {
    const s = { ...base(), lessonDone: { 'c.0': { score: 1, at: 1 } } };
    expect(evaluateAchievements(s)).toContain('perfect-lesson');
  });
  it('3/7/30-day streaks use best streak', () => {
    expect(evaluateAchievements(withStreak(3))).toEqual(['streak-3']);
    expect(evaluateAchievements(withStreak(7))).toEqual(['streak-3', 'streak-7']);
    expect(evaluateAchievements(withStreak(30))).toEqual(['streak-3', 'streak-7', 'streak-30']);
  });
  it('first course finished', () => {
    expect(evaluateAchievements({ ...base(), coursePassed: { c: 80 } })).toEqual(['first-course']);
  });
  it('100 questions seen', () => {
    const lastSeen = Object.fromEntries(Array.from({ length: 100 }, (_, i) => [`q${i}`, i]));
    expect(evaluateAchievements({ ...base(), lastSeen })).toEqual(['questions-100']);
  });
  it('track completed when all its courses are passed', () => {
    const tracks = { api: ['a', 'b'], cloud: ['c'] };
    const s = { ...base(), coursePassed: { a: 90, b: 70 } };
    expect(evaluateAchievements(s, tracks)).toEqual(['first-course', 'track-api']);
    expect(evaluateAchievements({ ...base(), coursePassed: { a: 90 } }, tracks)).toEqual(['first-course']);
  });
  it('returns only newly unlocked ids', () => {
    const s = { ...withStreak(7), achievements: ['streak-3'] };
    expect(evaluateAchievements(s)).toEqual(['streak-7']);
  });
  it('does not mutate a frozen state', () => {
    expect(() => evaluateAchievements(deepFreeze(withStreak(30)))).not.toThrow();
  });
});
