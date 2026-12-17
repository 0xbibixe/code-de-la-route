import { beforeEach, describe, expect, it } from 'vitest';
import { EXAM_HISTORY_MAX, EXAM_PASS_SCORE, type ExamGrade, type ExamRecord } from '../../src/engine/exam';
import { createInitialState } from '../../src/engine/types';
import { migrate, migrateWithReport } from '../../src/store/migrate';
import { useLearner } from '../../src/store/useLearner';

const NOW = Date.parse('2026-12-17T10:00:00Z');
const TZ = 'Europe/Paris';

const grade = (score: number, wrongIds: string[] = []): ExamGrade => ({
  score,
  total: 40,
  passed: score >= EXAM_PASS_SCORE,
  faultsByTheme: wrongIds.length > 0 ? { conducteur: wrongIds.length } : {},
  askedByTheme: { conducteur: 40 },
  wrongIds,
});

beforeEach(() => useLearner.setState(createInitialState()));

describe('completeExam', () => {
  it('records the attempt, awards XP and starts the streak', () => {
    const xp = useLearner.getState().completeExam(grade(30, ['conducteur.0.1']), NOW, TZ);
    const s = useLearner.getState();
    expect(xp).toBeGreaterThan(0);
    expect(s.xp).toBe(xp);
    expect(s.streak.count).toBe(1);
    expect(s.exams).toHaveLength(1);
    expect(s.exams[0]).toMatchObject({ at: NOW, score: 30, total: 40, passed: false, secondsPerQuestion: 30 });
  });

  it('uses the chosen timer in the record', () => {
    useLearner.setState((s) => ({ settings: { ...s.settings, examSeconds: 20 } }));
    useLearner.getState().completeExam(grade(36), NOW, TZ);
    expect(useLearner.getState().exams[0]!.secondsPerQuestion).toBe(20);
  });

  it('sends missed questions to box 1, due for review now', () => {
    useLearner.setState({ boxes: { 'conducteur.0.1': 4 } });
    useLearner.getState().completeExam(grade(38, ['conducteur.0.1', 'conducteur.0.2']), NOW, TZ);
    const s = useLearner.getState();
    expect(s.boxes).toMatchObject({ 'conducteur.0.1': 1, 'conducteur.0.2': 1 });
    expect(s.lastSeen['conducteur.0.2']).toBe(NOW);
    expect(useLearner.getState().dueIds(NOW)).toEqual(['conducteur.0.1', 'conducteur.0.2']);
  });

  it('unlocks "first exam" on any attempt, "35/40" only from 35', () => {
    useLearner.getState().completeExam(grade(34), NOW, TZ);
    expect(useLearner.getState().achievements).toContain('first-exam');
    expect(useLearner.getState().achievements).not.toContain('exam-35');
    useLearner.getState().completeExam(grade(35), NOW + 1000, TZ);
    expect(useLearner.getState().achievements).toContain('exam-35');
  });

  it('keeps the last 30 attempts', () => {
    for (let i = 0; i < EXAM_HISTORY_MAX + 5; i++) useLearner.getState().completeExam(grade(i % 41), NOW + i, TZ);
    const { exams } = useLearner.getState();
    expect(exams).toHaveLength(EXAM_HISTORY_MAX);
    expect(exams[0]!.at).toBe(NOW + 5);
  });
});

describe('migrate with exams', () => {
  const record: ExamRecord = { at: 1, score: 36, total: 40, passed: true, secondsPerQuestion: 30, faultsByTheme: {} };

  it('a blob written before exams existed loads without loss', () => {
    const { exams: _exams, ...legacy } = createInitialState();
    const { state, lossy } = migrateWithReport(legacy);
    expect(lossy).toBe(false);
    expect(state.exams).toEqual([]);
  });

  it('keeps valid records and the exam timer setting', () => {
    const blob = { ...createInitialState(), exams: [record], settings: { ...createInitialState().settings, examSeconds: 45 } };
    const state = migrate(blob);
    expect(state.exams).toEqual([record]);
    expect(state.settings.examSeconds).toBe(45);
  });

  it('drops a corrupt record and an invalid timer, reports the loss', () => {
    const blob = { ...createInitialState(), exams: [record, { at: 'x' }], settings: { dailyGoalXp: 30, sound: true, reducedMotion: false, examSeconds: 7 } };
    const { state, lossy } = migrateWithReport(blob);
    expect(lossy).toBe(true);
    expect(state.exams).toEqual([record]);
    expect(state.settings.examSeconds).toBeUndefined();
  });

  it('caps an oversized history', () => {
    const many = Array.from({ length: 50 }, (_, i) => ({ ...record, at: i }));
    expect(migrate({ ...createInitialState(), exams: many }).exams).toHaveLength(EXAM_HISTORY_MAX);
  });
});
