import { fireEvent, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { CONTINUE_GUARD_MS } from './FeedbackBar';
import type { Question } from '../../content/schema';

/** Clicks "Continuer" once the double-tap guard has elapsed (moves the mocked clock forward). */
export function clickContinue(): void {
  vi.setSystemTime(Date.now() + CONTINUE_GUARD_MS);
  fireEvent.click(screen.getByRole('button', { name: 'Continuer' }));
}

/** Test-only helpers: drive the DOM like a user would. */
export function answerRight(q: Question): void {
  switch (q.type) {
    case 'mcq':
      fireEvent.click(screen.getByRole('button', { name: new RegExp(escape(q.choices[q.answerIndex]!)) }));
      break;
    case 'multi':
      for (const i of q.answerIndexes) fireEvent.click(screen.getByRole('checkbox', { name: new RegExp(escape(q.choices[i]!)) }));
      break;
    case 'blank':
      fireEvent.click(screen.getByRole('button', { name: new RegExp(`^\\d?\\s*${escape(q.options[q.answerIndex]!)}$`) }));
      break;
    case 'truefalse':
      fireEvent.click(screen.getByRole('button', { name: q.answer ? /Vrai/ : /Faux/ }));
      break;
    case 'order':
      for (const item of q.items) fireEvent.click(screen.getByRole('button', { name: `Ajouter : ${item}` }));
      break;
    case 'match':
      for (const p of q.pairs) {
        fireEvent.click(screen.getByRole('button', { name: `Terme : ${p.left}` }));
        fireEvent.click(screen.getByRole('button', { name: `Définition : ${p.right}` }));
      }
      break;
  }
}

export function answerWrong(q: Question): void {
  switch (q.type) {
    case 'mcq':
      fireEvent.click(screen.getByRole('button', { name: new RegExp(escape(q.choices[(q.answerIndex + 1) % q.choices.length]!)) }));
      break;
    case 'blank':
      fireEvent.click(screen.getByRole('button', { name: new RegExp(`^\\d?\\s*${escape(q.options[(q.answerIndex + 1) % q.options.length]!)}$`) }));
      break;
    case 'multi': {
      // Ticking only the first right choice is a partial, therefore wrong, answer.
      fireEvent.click(screen.getByRole('checkbox', { name: new RegExp(escape(q.choices[q.answerIndexes[0]!]!)) }));
      break;
    }
    case 'truefalse':
      fireEvent.click(screen.getByRole('button', { name: q.answer ? /Faux/ : /Vrai/ }));
      break;
    default:
      throw new Error('answerWrong: type non pris en charge');
  }
}

function escape(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
