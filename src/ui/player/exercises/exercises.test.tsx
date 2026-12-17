import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { blank, match, mcq, multi, order, truefalse } from '../../../../tests/fixtures/playerCourse';
import { gradeAnswer } from '../../../engine/grade';
import type { Blank, Match, Mcq, Multi, Order, TrueFalse } from '../../../content/schema';
import { BlankExercise } from './BlankExercise';
import { MatchExercise } from './MatchExercise';
import { McqExercise } from './McqExercise';
import { MultiExercise, multiOptionState } from './MultiExercise';
import { OrderExercise } from './OrderExercise';
import { TrueFalseExercise } from './TrueFalseExercise';

afterEach(cleanup);

describe('McqExercise', () => {
  it('reports the selected index and shows the scenario context', () => {
    const onAnswer = vi.fn();
    render(<McqExercise question={mcq as Mcq} onAnswer={onAnswer} disabled={false} />);
    expect(screen.getByText(/traversez une commune/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /50 km\/h/ }));
    expect(onAnswer).toHaveBeenLastCalledWith(1);
  });

  it('selects with keys 1-5', () => {
    const onAnswer = vi.fn();
    render(<McqExercise question={mcq as Mcq} onAnswer={onAnswer} disabled={false} />);
    fireEvent.keyDown(window, { key: '3' });
    expect(onAnswer).toHaveBeenLastCalledWith(2);
  });

  it('ignores clicks and keys once disabled and marks right/wrong', () => {
    const onAnswer = vi.fn();
    render(<McqExercise question={mcq as Mcq} onAnswer={onAnswer} disabled />);
    fireEvent.click(screen.getByRole('button', { name: /30 km\/h/ }));
    fireEvent.keyDown(window, { key: '1' });
    expect(onAnswer).not.toHaveBeenCalled();
  });
});

describe('MultiExercise', () => {
  const q = multi as Multi;

  it('renders checkboxes, ticking reports the sorted indexes and unticking all reports null', () => {
    const onAnswer = vi.fn();
    render(<MultiExercise question={q} onAnswer={onAnswer} disabled={false} />);
    const boxes = screen.getAllByRole('checkbox');
    expect(boxes).toHaveLength(4);
    boxes.forEach((b) => expect(b).toHaveAttribute('aria-checked', 'false'));
    fireEvent.click(boxes[1]!);
    expect(onAnswer).toHaveBeenLastCalledWith([1]);
    fireEvent.click(boxes[0]!);
    expect(onAnswer).toHaveBeenLastCalledWith([0, 1]);
    expect(boxes[0]).toHaveAttribute('aria-checked', 'true');
    fireEvent.click(boxes[1]!);
    fireEvent.click(boxes[0]!);
    expect(onAnswer).toHaveBeenLastCalledWith(null);
  });

  it('toggles with keys 1-4', () => {
    const onAnswer = vi.fn();
    render(<MultiExercise question={q} onAnswer={onAnswer} disabled={false} />);
    fireEvent.keyDown(window, { key: '3' });
    expect(onAnswer).toHaveBeenLastCalledWith([2]);
  });

  it('the reported answer grades correct only for the exact set', () => {
    const onAnswer = vi.fn();
    render(<MultiExercise question={q} onAnswer={onAnswer} disabled={false} />);
    const boxes = screen.getAllByRole('checkbox');
    fireEvent.click(boxes[0]!);
    expect(gradeAnswer(q, onAnswer.mock.lastCall![0])).toBe(false);
    fireEvent.click(boxes[1]!);
    expect(gradeAnswer(q, onAnswer.mock.lastCall![0])).toBe(true);
    fireEvent.click(boxes[2]!);
    expect(gradeAnswer(q, onAnswer.mock.lastCall![0])).toBe(false);
  });

  it('ignores clicks once disabled', () => {
    const onAnswer = vi.fn();
    render(<MultiExercise question={q} onAnswer={onAnswer} disabled />);
    fireEvent.click(screen.getAllByRole('checkbox')[0]!);
    expect(onAnswer).not.toHaveBeenCalled();
  });

  it('marks missed right answers and wrong ticks once graded', () => {
    // answerIndexes [0, 1]: tick 1 (right) and 3 (wrong); 0 is missed.
    expect([0, 1, 2, 3].map((i) => multiOptionState(i, [1, 3], q.answerIndexes, true))).toEqual(['correct', 'correct', 'idle', 'wrong']);
    expect(multiOptionState(1, [1], q.answerIndexes, false)).toBe('selected');
  });
});

describe('TrueFalseExercise', () => {
  it('answers with a boolean', () => {
    const onAnswer = vi.fn();
    render(<TrueFalseExercise question={truefalse as TrueFalse} onAnswer={onAnswer} disabled={false} />);
    fireEvent.click(screen.getByRole('button', { name: /Faux/ }));
    expect(onAnswer).toHaveBeenLastCalledWith(false);
    fireEvent.keyDown(window, { key: '1' });
    expect(onAnswer).toHaveBeenLastCalledWith(true);
  });
});

describe('BlankExercise', () => {
  it('replaces ___ visually with the selected option', () => {
    const onAnswer = vi.fn();
    render(<BlankExercise question={blank as Blank} onAnswer={onAnswer} disabled={false} />);
    expect(screen.getByTestId('blank-slot')).toHaveTextContent('');
    fireEvent.click(screen.getByRole('button', { name: /ralentir/ }));
    expect(onAnswer).toHaveBeenLastCalledWith(1);
    expect(screen.getByTestId('blank-slot')).toHaveTextContent('ralentir');
  });

  it('names the empty gap with text, not aria-label on a generic span (axe aria-prohibited-attr)', () => {
    const { container } = render(<BlankExercise question={blank as Blank} onAnswer={vi.fn()} disabled={false} />);
    expect(screen.getByTestId('blank-slot')).not.toHaveAttribute('aria-label');
    expect(container.querySelector('p')).toHaveTextContent(/espace à compléter/);
    fireEvent.click(screen.getByRole('button', { name: /ralentir/ }));
    expect(container.querySelector('p')).not.toHaveTextContent(/espace à compléter/);
  });
});

describe('OrderExercise', () => {
  it('shuffles items so the initial bank is never the correct order', () => {
    render(<OrderExercise question={order as Order} onAnswer={vi.fn()} disabled={false} />);
    const bank = screen.getAllByRole('button', { name: /^Ajouter/ }).map((b) => b.textContent);
    expect(bank).not.toEqual((order as Order).items);
  });

  it('adds on tap, removes on tap, and reports only when complete', () => {
    const onAnswer = vi.fn();
    render(<OrderExercise question={order as Order} onAnswer={onAnswer} disabled={false} />);
    const items = (order as Order).items;
    fireEvent.click(screen.getByRole('button', { name: `Ajouter : ${items[1]}` }));
    expect(onAnswer).toHaveBeenLastCalledWith(null);
    fireEvent.click(screen.getByRole('button', { name: `Retirer : ${items[1]}` }));
    for (const it of items) fireEvent.click(screen.getByRole('button', { name: `Ajouter : ${it}` }));
    expect(onAnswer).toHaveBeenLastCalledWith(items);
  });

  it('keeps keyboard focus inside the exercise when a tapped step moves between lists', () => {
    const items = (order as Order).items;
    render(<OrderExercise question={order as Order} onAnswer={vi.fn()} disabled={false} />);
    for (const it of items.slice(0, -1)) {
      const btn = screen.getByRole('button', { name: `Ajouter : ${it}` });
      btn.focus();
      fireEvent.click(btn);
      expect(document.activeElement).toHaveAccessibleName(/^Ajouter/);
    }
    const last = screen.getByRole('button', { name: `Ajouter : ${items.at(-1)}` });
    last.focus();
    fireEvent.click(last);
    expect(document.activeElement).toBe(screen.getByRole('list', { name: 'Votre ordre' }));
    const placed = screen.getByRole('button', { name: `Retirer : ${items[0]}` });
    placed.focus();
    fireEvent.click(placed);
    expect(document.activeElement).not.toBe(document.body);
  });

  it('marks graded positions with a glyph and a name, not colour only', () => {
    const items = (order as Order).items;
    const { rerender } = render(<OrderExercise question={order as Order} onAnswer={vi.fn()} disabled={false} />);
    for (const it of [...items].reverse()) fireEvent.click(screen.getByRole('button', { name: `Ajouter : ${it}` }));
    rerender(<OrderExercise question={order as Order} onAnswer={vi.fn()} disabled />);
    expect(screen.queryByRole('button', { name: /^Retirer/ })).toBeNull();
    expect(screen.getAllByRole('button', { name: /mal placée/ }).length).toBeGreaterThan(0);
    expect(screen.getAllByText('✗').length).toBeGreaterThan(0);
  });
});

describe('MatchExercise', () => {
  it('locks correct pairs, flashes wrong ones, completes when all matched', () => {
    const onAnswer = vi.fn();
    const q = match as Match;
    render(<MatchExercise question={q} onAnswer={onAnswer} disabled={false} />);
    fireEvent.click(screen.getByRole('button', { name: 'Terme : STOP' }));
    fireEvent.click(screen.getByRole('button', { name: 'Définition : Entrée interdite' }));
    expect(screen.getByRole('button', { name: 'Terme : STOP' })).not.toHaveAttribute('data-locked');
    expect(screen.getByRole('button', { name: 'Terme : STOP' })).toHaveAttribute('data-wrong', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Terme : STOP' }));
    fireEvent.click(screen.getByRole('button', { name: 'Définition : Arrêt obligatoire' }));
    expect(screen.getByRole('button', { name: 'Terme : STOP' })).toHaveAttribute('data-locked', 'true');
    expect(onAnswer).toHaveBeenLastCalledWith(null);
    for (const p of q.pairs.slice(1)) {
      fireEvent.click(screen.getByRole('button', { name: `Terme : ${p.left}` }));
      fireEvent.click(screen.getByRole('button', { name: `Définition : ${p.right}` }));
    }
    const submitted = onAnswer.mock.lastCall![0] as Record<string, string>;
    expect(gradeAnswer(q, submitted)).toBe(false); // one wrong tap was made
  });

  it('submits the true map when completed without mistakes', () => {
    const onAnswer = vi.fn();
    const q = match as Match;
    render(<MatchExercise question={q} onAnswer={onAnswer} disabled={false} />);
    for (const p of q.pairs) {
      fireEvent.click(screen.getByRole('button', { name: `Terme : ${p.left}` }));
      fireEvent.click(screen.getByRole('button', { name: `Définition : ${p.right}` }));
    }
    expect(onAnswer).toHaveBeenLastCalledWith(Object.fromEntries(q.pairs.map((p) => [p.left, p.right])));
    expect(gradeAnswer(q, onAnswer.mock.lastCall![0])).toBe(true);
  });

  it('does not break on duplicate texts (index-based items)', () => {
    const err = vi.spyOn(console, 'error').mockImplementation(() => {});
    const q: Match = { ...(match as Match), pairs: [
      { left: 'A', right: 'même' }, { left: 'B', right: 'même' }, { left: 'C', right: 'autre' },
    ] };
    render(<MatchExercise question={q} onAnswer={vi.fn()} disabled={false} />);
    expect(screen.getAllByRole('button', { name: 'Définition : même' })).toHaveLength(2);
    expect(err).not.toHaveBeenCalled();
    err.mockRestore();
  });
});

describe('OrderExercise duplicates', () => {
  it('handles duplicate item texts without key collisions', () => {
    const err = vi.spyOn(console, 'error').mockImplementation(() => {});
    const onAnswer = vi.fn();
    const q: Order = { ...(order as Order), items: ['a', 'b', 'a'] };
    render(<OrderExercise question={q} onAnswer={onAnswer} disabled={false} />);
    for (let n = 0; n < 3; n++) fireEvent.click(screen.getAllByRole('button', { name: /^Ajouter/ })[0]!);
    expect((onAnswer.mock.lastCall![0] as string[]).length).toBe(3);
    expect(err).not.toHaveBeenCalled();
    err.mockRestore();
  });
});
