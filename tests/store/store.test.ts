import { beforeEach, describe, expect, it } from 'vitest';
import { createInitialState } from '../../src/engine/types';
import { migrate } from '../../src/store/migrate';
import { createSafeStorage, STORE_KEY, useLearner } from '../../src/store/useLearner';
import { useLearner as viaIndex } from '../../src/store';
import { buildSession } from '../../src/engine/session';
import { freshStreak } from '../../src/engine/streak';
import { makeLesson, makeQuestion, seeded } from '../engine/fixtures';

describe('migrate', () => {
  it('garbage input → fresh state', () => {
    expect(migrate('nope')).toEqual(createInitialState());
    expect(migrate(42)).toEqual(createInitialState());
    expect(migrate({ version: 1, xp: 'x' })).toEqual(createInitialState());
  });
  it('null → fresh state', () => {
    expect(migrate(null)).toEqual(createInitialState());
    expect(migrate(undefined)).toEqual(createInitialState());
  });
  it('unknown version → fresh state', () => {
    expect(migrate({ ...createInitialState(), version: 99 })).toEqual(createInitialState());
  });
  it('valid v1 state is kept', () => {
    const s = { ...createInitialState(), xp: 120, achievements: ['first-lesson'] };
    expect(migrate(s)).toEqual(s);
  });
});

describe('createSafeStorage', () => {
  const throwing = (): Storage =>
    new Proxy({} as Storage, {
      get() {
        return () => {
          throw new Error('denied');
        };
      },
    });

  it('falls back to memory when storage throws', () => {
    const st = createSafeStorage(() => throwing());
    expect(st.getItem('k')).toBeNull();
    st.setItem('k', { state: createInitialState(), version: 1 });
    expect(st.getItem('k')?.version).toBe(1);
    st.removeItem('k');
    expect(st.getItem('k')).toBeNull();
  });
  it('falls back to memory when storage is unavailable', () => {
    const st = createSafeStorage(() => {
      throw new Error('no storage');
    });
    st.setItem('k', { state: createInitialState(), version: 1 });
    expect(st.getItem('k')?.state.xp).toBe(0);
  });
  it('corrupt JSON reads as null', () => {
    const mem = new Map<string, string>([['k', '{not json']]);
    const fake = {
      getItem: (k: string) => mem.get(k) ?? null,
      setItem: (k: string, v: string) => void mem.set(k, v),
      removeItem: (k: string) => void mem.delete(k),
    } as Storage;
    const st = createSafeStorage(() => fake);
    expect(st.getItem('k')).toBeNull();
    st.setItem('k', { state: createInitialState(), version: 1 });
    expect(JSON.parse(mem.get('k')!).version).toBe(1);
  });
});

describe('useLearner', () => {
  beforeEach(() => {
    localStorage.clear();
    useLearner.getState().resetAll();
  });

  it('is exported from the store index and uses the permis-pocket key', () => {
    expect(viaIndex).toBe(useLearner);
    expect(STORE_KEY).toBe('permis-pocket');
  });
  it('answerQuestion grades, updates box and loses a heart on a wrong answer', () => {
    const q = makeQuestion('c.0.1', 'mcq');
    const now = 1_000_000;
    expect(useLearner.getState().answerQuestion(q, 1, now)).toBe(true);
    expect(useLearner.getState().boxes['c.0.1']).toBe(2);
    expect(useLearner.getState().lastSeen['c.0.1']).toBe(now);
    useLearner.getState().startSession(); // new session: the box can move again
    expect(useLearner.getState().answerQuestion(q, 0, now)).toBe(false);
    expect(useLearner.getState().boxes['c.0.1']).toBe(1);
    expect(useLearner.getState().hearts.count).toBe(4);
  });
  it('practice/review answers never cost a heart, but a wrong one still demotes to box 1', () => {
    const q = makeQuestion('c.0.1', 'mcq');
    useLearner.setState({ boxes: { 'c.0.1': 4 } });
    expect(useLearner.getState().answerQuestion(q, 0, 1_000, true)).toBe(false);
    expect(useLearner.getState().hearts.count).toBe(5);
    expect(useLearner.getState().boxes['c.0.1']).toBe(1);
    expect(useLearner.getState().lastSeen['c.0.1']).toBe(1_000);
  });
  it('completeLesson awards xp, streak, lessonDone, achievements', () => {
    const now = Date.parse('2026-05-01T10:00:00Z');
    const xp = useLearner.getState().completeLesson(
      { lessonId: 'c.0', correct: 8, total: 8, practice: false },
      now,
      'Europe/Paris',
    );
    const s = useLearner.getState();
    expect(xp).toBe(10 + 16 + 5 + 1); // effective streak after today's touch is 1
    expect(s.xp).toBe(xp);
    expect(s.streak.count).toBe(1);
    expect(s.lessonDone['c.0']).toEqual({ score: 1, at: now });
    expect(s.achievements).toContain('first-lesson');
    expect(s.achievements).toContain('perfect-lesson');
  });
  it('practice lessons give no xp but restore hearts', () => {
    const q = makeQuestion('c.0.1', 'mcq');
    for (let i = 0; i < 3; i += 1) useLearner.getState().answerQuestion(q, 0, 1);
    expect(useLearner.getState().hearts.count).toBe(2);
    const xp = useLearner
      .getState()
      .completeLesson({ lessonId: 'c.0', correct: 5, total: 8, practice: true }, 2, 'UTC');
    expect(xp).toBe(0);
    expect(useLearner.getState().hearts.count).toBe(3);
  });
  it('keeps the best lesson score', () => {
    const st = useLearner.getState();
    st.completeLesson({ lessonId: 'c.0', correct: 8, total: 8, practice: false }, 1, 'UTC');
    st.completeLesson({ lessonId: 'c.0', correct: 4, total: 8, practice: false }, 2, 'UTC');
    expect(useLearner.getState().lessonDone['c.0']?.score).toBe(1);
  });
  it('markCoursePassed records score and unlocks first-course', () => {
    useLearner.getState().markCoursePassed('api-101', 85);
    expect(useLearner.getState().coursePassed['api-101']).toBe(85);
    expect(useLearner.getState().achievements).toContain('first-course');
  });
  it('resetAll returns to fresh state', () => {
    useLearner.getState().markCoursePassed('x', 1);
    useLearner.getState().resetAll();
    expect(useLearner.getState().coursePassed).toEqual({});
  });
  it('regen action refills hearts over time', () => {
    const q = makeQuestion('c.0.1', 'mcq');
    useLearner.getState().answerQuestion(q, 0, 0);
    useLearner.getState().regen(31 * 60_000);
    expect(useLearner.getState().hearts.count).toBe(5);
  });
  it('persists under the permis-pocket key', () => {
    useLearner.getState().markCoursePassed('p', 10);
    const raw = localStorage.getItem('permis-pocket');
    expect(raw).toBeTruthy();
    expect(JSON.parse(raw!).version).toBe(1);
  });

  it('broken streak earns a bonus of 1, not the old count', () => {
    useLearner.setState({
      streak: { ...freshStreak(), count: 9, best: 9, lastDay: '2026-04-01' },
    });
    const now = Date.parse('2026-04-20T10:00:00Z');
    const xp = useLearner
      .getState()
      .completeLesson({ lessonId: 'c.0', correct: 0, total: 8, practice: false }, now, 'UTC');
    expect(xp).toBe(10 + 1);
    expect(useLearner.getState().streak.count).toBe(1);
  });
  it('continuing streak earns count+1, capped at 10', () => {
    const now = Date.parse('2026-04-20T10:00:00Z');
    useLearner.setState({ streak: { ...freshStreak(), count: 3, best: 3, lastDay: '2026-04-19' } });
    expect(
      useLearner.getState().completeLesson({ lessonId: 'a', correct: 0, total: 8, practice: false }, now, 'UTC'),
    ).toBe(10 + 4);
    useLearner.setState({ streak: { ...freshStreak(), count: 9, best: 9, lastDay: '2026-04-19' } });
    expect(
      useLearner.getState().completeLesson({ lessonId: 'b', correct: 0, total: 8, practice: false }, now, 'UTC'),
    ).toBe(10 + 10);
    useLearner.setState({ streak: { ...freshStreak(), count: 20, best: 20, lastDay: '2026-04-19' } });
    expect(
      useLearner.getState().completeLesson({ lessonId: 'c', correct: 0, total: 8, practice: false }, now, 'UTC'),
    ).toBe(10 + 10);
  });
  it('invalid timezone falls back to UTC instead of crashing', () => {
    const now = Date.parse('2026-04-20T10:00:00Z');
    expect(() =>
      useLearner
        .getState()
        .completeLesson({ lessonId: 'c.0', correct: 1, total: 8, practice: false }, now, 'Not/AZone'),
    ).not.toThrow();
    expect(useLearner.getState().streak.lastDay).toBe('2026-04-20');
  });
  it('practice does not write lessonDone nor unlock first-lesson/perfect-lesson', () => {
    useLearner
      .getState()
      .completeLesson({ lessonId: 'c.0', correct: 8, total: 8, practice: true }, 1, 'UTC');
    const s = useLearner.getState();
    expect(s.lessonDone).toEqual({});
    expect(s.achievements).not.toContain('first-lesson');
    expect(s.achievements).not.toContain('perfect-lesson');
  });
  it('a repeated question changes its box at most once per session', () => {
    const lesson = makeLesson('c.0', 5);
    const session = buildSession(lesson, {}, seeded(5));
    expect(session).toHaveLength(5);
    useLearner.getState().startSession();
    for (const q of session) useLearner.getState().answerQuestion(q, q.type === 'mcq' ? 1 : q.type === 'truefalse' ? true : q.type === 'blank' ? 0 : q.type === 'order' ? q.items : q.type === 'multi' ? q.answerIndexes : q.type === 'match' ? Object.fromEntries(q.pairs.map((p) => [p.left, p.right])) : 0);
    const boxes = useLearner.getState().boxes;
    expect(Object.keys(boxes)).toHaveLength(5);
    expect(Object.values(boxes).every((b) => b === 2)).toBe(true);
  });
  it('a wrong repeat does not demote a first correct answer', () => {
    const q = makeQuestion('c.0.1', 'mcq');
    useLearner.getState().answerQuestion(q, 1, 1);
    useLearner.getState().answerQuestion(q, 0, 2);
    expect(useLearner.getState().boxes['c.0.1']).toBe(2);
  });
});
