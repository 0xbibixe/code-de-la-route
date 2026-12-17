import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { FeedbackBar, type Verdict } from './FeedbackBar';

afterEach(cleanup);

const bar = (verdict: Verdict) =>
  render(
    <FeedbackBar
      verdict={verdict}
      explanation="Explication."
      correctText="Réponse"
      canCheck
      animate={false}
      onCheck={vi.fn()}
      onContinue={vi.fn()}
    />,
  );

describe('FeedbackBar', () => {
  it('makes a shown verdict keyboard-scrollable (it is height-capped on small screens)', () => {
    bar('wrong');
    const live = screen.getByTestId('feedback-live');
    expect(live).toHaveAttribute('tabindex', '0');
    expect(live).toHaveAccessibleName('Correction');
  });

  it('adds no tab stop while answering', () => {
    bar('idle');
    expect(screen.getByTestId('feedback-live')).not.toHaveAttribute('tabindex');
  });
});
