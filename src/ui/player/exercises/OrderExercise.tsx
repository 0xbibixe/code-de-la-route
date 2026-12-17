import { useLayoutEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import type { Order } from '../../../content/schema';
import { shuffleNeverEqual } from '../shuffle';
import styles from './exercises.module.css';
import type { ExerciseProps } from './shared';

/** Items are tracked by index (never by text) so duplicate texts cannot collide. */
export function OrderExercise({ question, onAnswer, disabled }: ExerciseProps<Order>) {
  const { items } = question;
  const shuffled = useMemo(() => shuffleNeverEqual(items.map((_, i) => i)), [items]);
  const [placed, setPlaced] = useState<readonly number[]>([]);
  const bank = shuffled.filter((i) => !placed.includes(i));

  const rowRef = useRef<HTMLOListElement>(null);
  const bankRef = useRef<HTMLUListElement>(null);
  /** Where keyboard focus goes once a focused step has moved to the other list (it unmounts). */
  const refocus = useRef<{ list: 'row' | 'bank'; pos: number } | null>(null);

  useLayoutEffect(() => {
    const target = refocus.current;
    refocus.current = null;
    if (!target) return;
    const buttons = (el: HTMLElement | null) => [...(el?.querySelectorAll('button') ?? [])];
    const same = buttons(target.list === 'bank' ? bankRef.current : rowRef.current);
    const next = same[Math.min(target.pos, same.length - 1)];
    // Bank emptied: land on "Votre ordre" so Enter checks the answer. Row emptied: back to the bank.
    (next ?? (target.list === 'bank' ? rowRef.current : buttons(bankRef.current)[0]))?.focus();
  }, [placed]);

  const update = (next: readonly number[], e: MouseEvent<HTMLButtonElement>, list: 'row' | 'bank') => {
    if (document.activeElement === e.currentTarget) {
      const li = e.currentTarget.closest('li');
      refocus.current = { list, pos: li ? [...(li.parentElement?.children ?? [])].indexOf(li) : 0 };
    }
    setPlaced(next);
    onAnswer(next.length === items.length ? next.map((i) => items[i]!) : null);
  };
  const add = (i: number, e: MouseEvent<HTMLButtonElement>) => !disabled && update([...placed, i], e, 'bank');
  const remove = (i: number, e: MouseEvent<HTMLButtonElement>) =>
    !disabled && update(placed.filter((p) => p !== i), e, 'row');

  return (
    <div>
      <h2 className={styles.prompt}>{question.prompt}</h2>
      <p className={styles.hint}>Touchez les étapes dans le bon ordre. Touchez une étape placée pour la retirer.</p>
      <ol ref={rowRef} tabIndex={-1} className={styles.orderRow} aria-label="Votre ordre" data-empty={placed.length === 0}>
        {placed.length === 0 ? <li className={styles.orderEmpty}>Votre ordre apparaît ici</li> : null}
        {placed.map((idx, pos) => {
          const ok = items[pos] === items[idx];
          const label = disabled
            ? `${pos + 1}. ${items[idx]} (${ok ? 'bien placée' : 'mal placée'})`
            : `Retirer : ${items[idx]}`;
          return (
            <li key={idx}>
              <button
                type="button"
                className={styles.orderItem}
                data-state={disabled ? (ok ? 'correct' : 'wrong') : 'selected'}
                aria-disabled={disabled || undefined}
                aria-label={label}
                onClick={(e) => remove(idx, e)}
              >
                <span className={styles.orderNum} aria-hidden="true">{pos + 1}</span>
                <span className={styles.optionText}>{items[idx]}</span>
                {disabled ? <span className={styles.mark} aria-hidden="true">{ok ? '✓' : '✗'}</span> : null}
              </button>
            </li>
          );
        })}
      </ol>
      <ul ref={bankRef} className={styles.orderBank} aria-label="Étapes disponibles">
        {bank.map((idx) => (
          <li key={idx}>
            <button
              type="button"
              className={styles.orderItem}
              data-state="idle"
              aria-disabled={disabled || undefined}
              aria-label={`Ajouter : ${items[idx]}`}
              onClick={(e) => add(idx, e)}
            >
              <span className={styles.optionText}>{items[idx]}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
