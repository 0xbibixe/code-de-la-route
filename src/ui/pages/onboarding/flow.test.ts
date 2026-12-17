import { describe, expect, it } from 'vitest';
import {
  canContinue,
  canGoBack,
  flowReducer,
  initialFlow,
  isAnswered,
  nextStep,
  previousStep,
  progressPercent,
  STEPS,
  SUGGESTED_GOAL,
  GOAL_CHOICES,
  type FlowAction,
  type FlowState,
} from './flow';

const run = (actions: FlowAction[], from: FlowState = initialFlow) => actions.reduce(flowReducer, from);
const answered = run([
  { type: 'answer', patch: { examWhen: 'month', level: 'notions', goal: 30 } },
]);

describe('flowReducer', () => {
  it('starts on the welcome screen, which needs no answer', () => {
    expect(initialFlow.step).toBe('welcome');
    expect(canContinue('welcome', initialFlow.answers)).toBe(true);
  });

  it('blocks required steps until answered, optional steps never block', () => {
    const atExam = run([{ type: 'next' }]);
    expect(atExam.step).toBe('exam');
    expect(run([{ type: 'next' }], atExam).step).toBe('exam');
    const next = run([{ type: 'answer', patch: { examWhen: 'week' } }, { type: 'next' }], atExam);
    expect(next.step).toBe('level');
    expect(canContinue('reasons', initialFlow.answers)).toBe(true);
    expect(canContinue('name', initialFlow.answers)).toBe(true);
    expect(canContinue('goal', initialFlow.answers)).toBe(false);
  });

  it('walks the whole sequence forward with dir 1, and back with dir -1', () => {
    let s: FlowState = answered;
    for (let i = 0; i < STEPS.length - 1; i += 1) s = flowReducer(s, { type: 'next' });
    expect(s.step).toBe('ready');
    expect(s.dir).toBe(1);
    expect(flowReducer(s, { type: 'next' })).toBe(s);
    const back = flowReducer(s, { type: 'back' });
    expect(back).toMatchObject({ step: 'goal', dir: -1 });
  });

  it('cannot go back from welcome or the transient preparation screen', () => {
    expect(flowReducer(initialFlow, { type: 'back' })).toBe(initialFlow);
    const prep: FlowState = { ...answered, step: 'prepare' };
    expect(canGoBack('prepare')).toBe(false);
    expect(flowReducer(prep, { type: 'back' })).toBe(prep);
    expect(flowReducer(prep, { type: 'next' }).step).toBe('ready');
  });

  it('previousStep skips preparation and nextStep ends at ready', () => {
    expect(previousStep('ready')).toBe('goal');
    expect(previousStep('welcome')).toBeNull();
    expect(nextStep('ready')).toBeNull();
  });

  it('toggles reasons in canonical order', () => {
    const s = run([
      { type: 'toggleReason', reason: 'family' },
      { type: 'toggleReason', reason: 'job' },
    ]);
    expect(s.answers.reasons).toEqual(['job', 'family']);
    expect(flowReducer(s, { type: 'toggleReason', reason: 'job' }).answers.reasons).toEqual(['family']);
  });

  it('progress grows from the first question to 100 % on the recap', () => {
    const values = STEPS.map(progressPercent);
    expect([...values].sort((a, b) => a - b)).toEqual(values);
    expect(progressPercent('ready')).toBe(100);
  });

  it('isAnswered needs exam, level and goal', () => {
    expect(isAnswered(initialFlow.answers)).toBe(false);
    expect(isAnswered(answered.answers)).toBe(true);
  });

  it('every suggested goal is one of the offered goals', () => {
    for (const g of Object.values(SUGGESTED_GOAL)) expect(GOAL_CHOICES.some((c) => c.value === g)).toBe(true);
  });
});
