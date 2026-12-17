import { beforeEach, describe, expect, it } from 'vitest';
import { createInitialState } from '../../src/engine/types';
import { migrateWithReport, type Upgrade } from '../../src/store/migrate';
import { BACKUP_KEY, STORE_KEY, STORE_VERSION, useLearner } from '../../src/store/useLearner';

const valid = () => ({
  ...createInitialState(),
  xp: 120,
  boxes: { 'a.0.1': 3 as const },
  lastSeen: { 'a.0.1': 10 },
  achievements: ['first-lesson'],
});

describe('migrateWithReport: per-field recovery', () => {
  it('a corrupt field resets only that field and is reported', () => {
    const { state, lossy } = migrateWithReport({ ...valid(), hearts: { count: 'x' } });
    expect(lossy).toBe(true);
    expect(state.hearts).toEqual(createInitialState().hearts);
    expect(state.xp).toBe(120);
    expect(state.achievements).toEqual(['first-lesson']);
    expect(state.boxes).toEqual({ 'a.0.1': 3 });
  });

  it('drops only the corrupt entries of a map field', () => {
    const { state, lossy } = migrateWithReport({ ...valid(), boxes: { 'a.0.1': 3, 'a.0.2': 9, 'a.0.3': 'x' } });
    expect(lossy).toBe(true);
    expect(state.boxes).toEqual({ 'a.0.1': 3 });
  });

  it('a corrupt setting keeps the other settings', () => {
    const { state } = migrateWithReport({ ...valid(), settings: { dailyGoalXp: 50, sound: 'loud', reducedMotion: true } });
    expect(state.settings).toEqual({ dailyGoalXp: 50, sound: true, reducedMotion: true });
  });

  it('a fully valid state is not lossy', () => {
    const s = valid();
    expect(migrateWithReport(s)).toEqual({ state: s, lossy: false });
  });

  it('nothing stored is a fresh, non-lossy state; garbage is a fresh, lossy one', () => {
    expect(migrateWithReport(null)).toEqual({ state: createInitialState(), lossy: false });
    expect(migrateWithReport('nope')).toEqual({ state: createInitialState(), lossy: true });
    expect(migrateWithReport({ ...valid(), version: 99 }).lossy).toBe(true);
  });

  it('follows the version chain step by step', () => {
    const chain: Record<number, Upgrade> = {
      // A hypothetical v0 that stored hearts as a bare number.
      0: (v0) => ({ ...v0, version: 1, hearts: { count: v0.hearts, since: 0 } }),
    };
    const v0 = { ...valid(), version: 0, hearts: 3 };
    const { state, lossy } = migrateWithReport(v0, chain);
    expect(lossy).toBe(false);
    expect(state.version).toBe(1);
    expect(state.hearts).toEqual({ count: 3, since: 0 });
    expect(state.xp).toBe(120);
  });
});

describe('store rehydrate keeps a backup of dropped data', () => {
  beforeEach(() => {
    localStorage.clear();
    useLearner.getState().resetAll();
  });

  it('recovers the valid fields and stores the raw blob under the backup key', async () => {
    const corrupt = { ...valid(), streak: 'broken' };
    localStorage.setItem(STORE_KEY, JSON.stringify({ state: corrupt, version: STORE_VERSION }));
    localStorage.removeItem(BACKUP_KEY);
    await useLearner.persist.rehydrate();
    expect(useLearner.getState().xp).toBe(120);
    const backup = JSON.parse(localStorage.getItem(BACKUP_KEY)!);
    expect(backup.data).toEqual(corrupt);
    expect(typeof backup.at).toBe('number');
  });

  it('writes no backup for a clean state', async () => {
    localStorage.setItem(STORE_KEY, JSON.stringify({ state: valid(), version: STORE_VERSION }));
    localStorage.removeItem(BACKUP_KEY);
    await useLearner.persist.rehydrate();
    expect(localStorage.getItem(BACKUP_KEY)).toBeNull();
  });
});

describe('migrateWithReport: onboarding profile (additive)', () => {
  const profile = {
    examWhen: 'month',
    level: 'novice',
    reasons: ['job'],
    completedAt: 1000,
    recommended: ['signalisation'],
  };

  it('a blob without profile is valid and stays without', () => {
    const { state, lossy } = migrateWithReport(valid());
    expect(lossy).toBe(false);
    expect(state).not.toHaveProperty('profile');
  });

  it('keeps a valid profile', () => {
    const { state, lossy } = migrateWithReport({ ...valid(), profile });
    expect(lossy).toBe(false);
    expect(state.profile).toEqual(profile);
  });

  it('drops a corrupt profile, reports it and keeps the rest', () => {
    const { state, lossy } = migrateWithReport({ ...valid(), profile: { ...profile, level: 'expert' } });
    expect(lossy).toBe(true);
    expect(state).not.toHaveProperty('profile');
    expect(state.xp).toBe(120);
  });
});

describe('resetAll clears the onboarding profile', () => {
  it('forgets the profile with the rest of the progress', () => {
    useLearner.setState({ profile: { examWhen: 'week', level: 'novice', reasons: [], completedAt: 1, recommended: [] } });
    useLearner.getState().resetAll();
    expect(useLearner.getState().profile).toBeUndefined();
  });
});
