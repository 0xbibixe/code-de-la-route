import { useEffect, useMemo, useRef, useState } from 'react';
import type { Match } from '../../../content/schema';
import { shuffleNeverEqual } from '../shuffle';
import styles from './exercises.module.css';
import type { ExerciseProps } from './shared';

const FLASH_MS = 650;

interface Flash {
  readonly left: number;
  readonly right: number;
}

/**
 * When mistakes were made the submitted map is deliberately wrong (two right values swapped,
 * or one blanked) so the engine grades the question wrong; the feedback bar shows the real pairs.
 */
export function buildSubmission(match: Match, mistakes: number): Record<string, string> {
  const map = Object.fromEntries(match.pairs.map((p) => [p.left, p.right]));
  if (mistakes === 0) return map;
  const [a, b] = match.pairs;
  if (a && b && a.right !== b.right) return { ...map, [a.left]: b.right, [b.left]: a.right };
  return a ? { ...map, [a.left]: '' } : map;
}

/** Items are tracked by pair index, never by text, so duplicate texts cannot collide. */
export function MatchExercise({ question, onAnswer, disabled }: ExerciseProps<Match>) {
  const order = useMemo(
    () => shuffleNeverEqual(question.pairs.map((_, i) => i)),
    [question.pairs],
  );
  const [locked, setLocked] = useState<readonly number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [flash, setFlash] = useState<Flash | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const tryPair = (left: number, right: number) => {
    setSelected(null);
    if (left !== right) {
      setMistakes((m) => m + 1);
      setFlash({ left, right });
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setFlash(null), FLASH_MS);
      return;
    }
    const next = [...locked, left];
    setLocked(next);
    onAnswer(next.length === question.pairs.length ? buildSubmission(question, mistakes) : null);
  };

  const clickLeft = (i: number) => {
    if (disabled || locked.includes(i)) return;
    setSelected((cur) => (cur === i ? null : i));
  };
  const clickRight = (i: number) => {
    if (disabled || locked.includes(i) || selected === null) return;
    tryPair(selected, i);
  };

  const cell = (i: number, side: 'left' | 'right') => {
    const text = question.pairs[i]![side];
    const isLocked = locked.includes(i);
    const pair = isLocked ? i + 1 : undefined;
    return (
      <button
        key={`${side}-${i}`}
        type="button"
        className={styles.matchItem}
        data-pair={pair}
        data-locked={isLocked ? 'true' : undefined}
        data-selected={side === 'left' && selected === i ? 'true' : undefined}
        data-wrong={flash?.[side] === i ? 'true' : undefined}
        aria-pressed={side === 'left' ? selected === i : undefined}
        aria-disabled={disabled || isLocked || (side === 'right' && selected === null) || undefined}
        aria-label={`${side === 'left' ? 'Terme' : 'Définition'} : ${text}`}
        onClick={() => (side === 'left' ? clickLeft(i) : clickRight(i))}
      >
        {pair ? <span className={styles.pairNum} aria-hidden="true">{pair}</span> : null}
        <span className={styles.optionText}>{text}</span>
      </button>
    );
  };

  return (
    <div>
      <h2 className={styles.prompt}>{question.prompt}</h2>
      <p className={styles.hint}>Touchez un terme, puis sa définition.</p>
      <div className={styles.matchGrid}>
        <div className={styles.matchCol}>{question.pairs.map((_, i) => cell(i, 'left'))}</div>
        <div className={styles.matchCol}>{order.map((i) => cell(i, 'right'))}</div>
      </div>
    </div>
  );
}
