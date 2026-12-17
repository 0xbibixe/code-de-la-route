import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { pruneIds } from '../../src/engine/prune';
import { createInitialState } from '../../src/engine/types';
import { STORE_KEY, STORE_VERSION, useLearner } from '../../src/store/useLearner';
import { createCourseStore, preloadedSource, type CourseSource } from '../../src/ui/hooks/courseStore';
import { startIdPruning } from '../../src/ui/hooks/idPruning';
import { fixtureCourse, FIXTURE_SLUG } from '../fixtures/course';

const kept = `${FIXTURE_SLUG}.0.1`;
const stale = `${FIXTURE_SLUG}.9.1`; // lesson 9 no longer exists in the loaded course
const otherPending = 'claude-101.0.1'; // course known but not loaded yet: cannot judge, keep
const unknown = 'retired-course.0.1'; // no content file at all

describe('pruneIds (engine)', () => {
  it('drops ids rejected by keep from boxes and lastSeen, immutably', () => {
    const s = { boxes: { a: 2 as const, b: 3 as const }, lastSeen: { a: 1, b: 2, c: 3 } };
    const out = pruneIds(s, (id) => id === 'a');
    expect(out).toEqual({ boxes: { a: 2 }, lastSeen: { a: 1 } });
    expect(s.boxes).toEqual({ a: 2, b: 3 });
  });
  it('returns null when nothing is pruned', () => {
    expect(pruneIds({ boxes: { a: 1 }, lastSeen: { a: 1 } }, () => true)).toBeNull();
  });
});

describe('startIdPruning', () => {
  let stop: () => void = () => {};
  const seed = () =>
    useLearner.setState({
      ...createInitialState(),
      boxes: { [kept]: 3, [stale]: 2, [otherPending]: 4, [unknown]: 5 },
      lastSeen: { [kept]: 1, [stale]: 1, [otherPending]: 1, [unknown]: 1 },
    });
  const pendingForever: CourseSource = {
    slugs: [FIXTURE_SLUG, 'claude-101'],
    load: (slug) => (slug === FIXTURE_SLUG ? Promise.resolve(fixtureCourse) : new Promise(() => {})),
  };

  beforeEach(() => {
    localStorage.clear();
    seed();
  });
  afterEach(() => stop());

  it('prunes unknown slugs and ids missing from loaded courses, keeps courses not loaded yet', () => {
    const [, initial] = preloadedSource([fixtureCourse]);
    stop = startIdPruning(createCourseStore(pendingForever, initial));
    expect(Object.keys(useLearner.getState().boxes).sort()).toEqual([otherPending, kept].sort());
    expect(Object.keys(useLearner.getState().lastSeen).sort()).toEqual([otherPending, kept].sort());
  });

  it('prunes a course once it loads', async () => {
    const store = createCourseStore(pendingForever);
    stop = startIdPruning(store);
    expect(useLearner.getState().boxes[stale]).toBe(2); // not loaded: kept
    store.ensure([FIXTURE_SLUG]);
    await new Promise((r) => setTimeout(r, 0));
    expect(useLearner.getState().boxes[stale]).toBeUndefined();
    expect(useLearner.getState().boxes[kept]).toBe(3);
  });

  it('prunes again after a rehydrate', async () => {
    const [, initial] = preloadedSource([fixtureCourse]);
    stop = startIdPruning(createCourseStore(pendingForever, initial));
    const blob = { ...createInitialState(), boxes: { [unknown]: 2, [kept]: 1 }, lastSeen: { [unknown]: 5 } };
    localStorage.setItem(STORE_KEY, JSON.stringify({ state: blob, version: STORE_VERSION }));
    await useLearner.persist.rehydrate();
    expect(useLearner.getState().boxes).toEqual({ [kept]: 1 });
    expect(useLearner.getState().lastSeen).toEqual({});
  });

  it('is a no-op when no content is known (never wipes progress blindly)', () => {
    stop = startIdPruning(createCourseStore({ slugs: [], load: () => new Promise(() => {}) }));
    expect(Object.keys(useLearner.getState().boxes)).toHaveLength(4);
  });
});
