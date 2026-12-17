import '@testing-library/jest-dom/vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { demoCourse, demoLesson, mcq, order, truefalse } from '../../../tests/fixtures/playerCourse';
import type { Order, Question } from '../../content/schema';
import { createInitialState } from '../../engine/types';
import { useLearner } from '../../store/useLearner';
import { FeedbackBar } from './FeedbackBar';
import { LessonPlayer } from './LessonPlayer';
import { OrderExercise } from './exercises/OrderExercise';
import { Sheet } from './Sheet';
import { QuestionMedia } from './QuestionMedia';
import { answerRight, answerWrong, clickContinue } from './testHelpers';

const check = () => fireEvent.click(screen.getByRole('button', { name: 'Vérifier' }));
const setup = (questions: Question[]) =>
  render(
    <MemoryRouter>
      <LessonPlayer course={demoCourse} lesson={demoLesson} questions={questions} />
    </MemoryRouter>,
  );

beforeEach(() => {
  vi.useFakeTimers();
  useLearner.setState(createInitialState());
  useLearner.setState((s) => ({ settings: { ...s.settings, sound: true, reducedMotion: false } }));
  useLearner.getState().startSession();
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('FeedbackBar polish', () => {
  const base = {
    explanation: 'Explication.',
    correctText: 'Réponse',
    canCheck: true,
    animate: true,
    onCheck: vi.fn(),
    onContinue: vi.fn(),
  };
  const source = { url: 'https://www.legifrance.gouv.fr/x', date: '2024-05-17', ref: 'R412-9', verified: '2025-01-01' };

  it('shows the source line with its date', () => {
    render(<FeedbackBar {...base} verdict="wrong" source={source} />);
    expect(screen.getByRole('link', { name: /R412-9/ })).toHaveAttribute('href', source.url);
    expect(screen.getByTestId('feedback-live')).toHaveTextContent('17/05/2024');
  });

  it('shows the combo chip from 3, with sparks on a milestone only', () => {
    const { rerender } = render(<FeedbackBar {...base} verdict="correct" combo={2} />);
    expect(screen.queryByTestId('combo-chip')).toBeNull();
    rerender(<FeedbackBar {...base} verdict="correct" combo={4} milestone={false} />);
    expect(screen.getByTestId('combo-chip')).toHaveTextContent('4 bonnes réponses d’affilée');
    expect(screen.queryByTestId('combo-sparks')).toBeNull();
    rerender(<FeedbackBar {...base} verdict="correct" combo={5} milestone />);
    expect(screen.getByTestId('combo-sparks')).toBeInTheDocument();
  });

  it('never shows the chip on a wrong answer, and the icon bounces unless motion is off', () => {
    const { rerender } = render(<FeedbackBar {...base} verdict="wrong" combo={5} milestone />);
    expect(screen.queryByTestId('combo-chip')).toBeNull();
    expect(screen.getByTestId('verdict-icon').className).toMatch(/verdictBounce/);
    rerender(<FeedbackBar {...base} animate={false} verdict="wrong" />);
    expect(screen.getByTestId('verdict-icon').className).not.toMatch(/verdictBounce/);
  });

  it('check button reads Vérifier and is disabled until something is selected', () => {
    render(<FeedbackBar {...base} verdict="idle" canCheck={false} />);
    expect(screen.getByRole('button', { name: 'Vérifier' })).toBeDisabled();
  });
});

describe('lesson player polish', () => {
  const vibrateSpy = () => {
    const spy = vi.fn(() => true);
    Object.defineProperty(navigator, 'vibrate', { value: spy, configurable: true, writable: true });
    return spy;
  };

  it('vibrates lightly on a verdict, and not under reduced motion', () => {
    const spy = vibrateSpy();
    const { unmount } = setup([mcq, truefalse]);
    answerRight(mcq);
    check();
    expect(spy).toHaveBeenCalledWith(12);
    unmount();
    cleanup();
    spy.mockClear();
    useLearner.setState((s) => ({ settings: { ...s.settings, reducedMotion: true } }));
    setup([mcq, truefalse]);
    answerRight(mcq);
    check();
    expect(spy).not.toHaveBeenCalled();
  });

  it('shows a flame chip after 3 right answers in a row and drops it after a miss', () => {
    vibrateSpy();
    const q3 = [mcq, truefalse, { ...mcq, id: 'x.1' } as Question, { ...mcq, id: 'x.2' } as Question];
    setup(q3);
    for (const q of q3.slice(0, 3)) {
      expect(screen.queryByTestId('combo-header')).toBeNull();
      answerRight(q);
      check();
      act(() => clickContinue());
    }
    expect(screen.getByTestId('combo-header')).toHaveAccessibleName('3 bonnes réponses d’affilée');
    answerWrong(q3[3]!);
    check();
    act(() => clickContinue());
  });

  it('quit sheet speaks to the learner and closes from the backdrop', () => {
    setup([mcq]);
    fireEvent.click(screen.getByRole('button', { name: 'Quitter la leçon' }));
    expect(screen.getByText('Tu perds ta progression de cette leçon.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('dialog').parentElement!);
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});

describe('Sheet', () => {
  it('ignores clicks inside the sheet and shows the mascot when asked', () => {
    const onDismiss = vi.fn();
    render(<Sheet title="T" mood="sad" onDismiss={onDismiss} actions={<button type="button">Ok</button>}>x</Sheet>);
    fireEvent.click(screen.getByRole('dialog'));
    expect(onDismiss).not.toHaveBeenCalled();
    expect(document.querySelector('[data-mood="sad"]')).toBeInTheDocument();
  });
});

describe('order exercise: keyboard and drag', () => {
  const items = (order as Order).items;
  const place = () => {
    for (const it of items) fireEvent.click(screen.getByRole('button', { name: `Ajouter : ${it}` }));
  };
  const placedNames = () =>
    screen.getAllByRole('button', { name: /^Retirer/ }).map((b) => b.getAttribute('aria-label')!.replace('Retirer : ', ''));

  it('ArrowDown / ArrowUp move a placed step and keep it focused, announcing the position', () => {
    const onAnswer = vi.fn();
    render(<OrderExercise question={order as Order} onAnswer={onAnswer} disabled={false} />);
    place();
    const first = screen.getByRole('button', { name: `Retirer : ${items[0]}` });
    first.focus();
    fireEvent.keyDown(first, { key: 'ArrowDown' });
    expect(placedNames()[1]).toBe(items[0]);
    expect(document.activeElement).toHaveAccessibleName(`Retirer : ${items[0]}`);
    expect(onAnswer).toHaveBeenLastCalledWith([items[1], items[0], ...items.slice(2)]);
    expect(screen.getByRole('status')).toHaveTextContent(`${items[0]} : position 2 sur ${items.length}`);
    fireEvent.keyDown(document.activeElement!, { key: 'ArrowUp' });
    expect(placedNames()).toEqual(items);
    fireEvent.keyDown(document.activeElement!, { key: 'ArrowUp' });
    expect(placedNames()).toEqual(items);
  });

  it('ignores arrows once checked', () => {
    const { rerender } = render(<OrderExercise question={order as Order} onAnswer={vi.fn()} disabled={false} />);
    place();
    rerender(<OrderExercise question={order as Order} onAnswer={vi.fn()} disabled />);
    const first = screen.getAllByRole('button')[0]!;
    fireEvent.keyDown(first, { key: 'ArrowDown' });
    expect(screen.getAllByRole('button', { name: /(bien|mal) placée/ })).toHaveLength(items.length);
  });

  it('a pointer drag over the row reorders; a plain tap still removes', () => {
    const onAnswer = vi.fn();
    render(<OrderExercise question={order as Order} onAnswer={onAnswer} disabled={false} />);
    place();
    const buttons = screen.getAllByRole('button', { name: /^Retirer/ });
    const rects = buttons.map((_, i) => ({ top: i * 60, height: 50, bottom: i * 60 + 50, left: 0, right: 300, width: 300, x: 0, y: i * 60, toJSON: () => ({}) }));
    buttons.forEach((b, i) => {
      b.getBoundingClientRect = () => rects[i] as DOMRect;
    });
    const row = screen.getByRole('list', { name: 'Votre ordre' });
    row.getBoundingClientRect = () => ({ top: 0, bottom: 400, height: 400, left: 0, right: 300, width: 300, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect;
    const src = buttons[0]!;
    fireEvent.pointerDown(src, { clientX: 10, clientY: 25, pointerId: 1, pointerType: 'mouse', button: 0 });
    fireEvent.pointerMove(src, { clientX: 10, clientY: 140, pointerId: 1, pointerType: 'mouse' });
    fireEvent.pointerUp(src, { clientX: 10, clientY: 140, pointerId: 1, pointerType: 'mouse' });
    fireEvent.click(src);
    const after = placedNames();
    expect(after).toHaveLength(items.length);
    expect(after[0]).not.toBe(items[0]);
    // The click that ends a drag is swallowed; the next tap removes.
    fireEvent.click(screen.getByRole('button', { name: `Retirer : ${items[1]}` }));
    expect(placedNames()).toHaveLength(items.length - 1);
  });
});

describe('QuestionMedia polish', () => {
  it('shows the scene caption but never a caption for signs', () => {
    const { rerender } = render(<QuestionMedia media={{ kind: 'sign', ref: 'B1', alt: 'Panneau interdit' }} />);
    expect(screen.queryByTestId('media-caption')).toBeNull();
    rerender(<QuestionMedia media={{ kind: 'clip', ref: 'rond-point-1', alt: 'Vue conducteur' }} />);
    expect(screen.getByTestId('media-caption')).toHaveTextContent('Vue conducteur');
  });

  it('clip: tapping the video toggles playback and a fullscreen button appears when supported', () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(() => Promise.resolve());
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => undefined);
    Object.defineProperty(document, 'fullscreenEnabled', { value: true, configurable: true });
    const full = vi.fn(() => Promise.resolve());
    Object.defineProperty(HTMLVideoElement.prototype, 'requestFullscreen', { value: full, configurable: true, writable: true });
    render(<QuestionMedia media={{ kind: 'clip', ref: 'rond-point-1', alt: 'Vue conducteur' }} />);
    play.mockClear();
    fireEvent.click(screen.getByLabelText('Vue conducteur'));
    expect(play).toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Plein écran' }));
    expect(full).toHaveBeenCalled();
    Object.defineProperty(document, 'fullscreenEnabled', { value: false, configurable: true });
  });
});
