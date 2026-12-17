import {
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from 'react';
import type { Order } from '../../../content/schema';
import { shuffleNeverEqual } from '../shuffle';
import styles from './exercises.module.css';
import { dropIndex, insertAt, isDrag, moveItem } from './orderDrag';
import type { ExerciseProps } from './shared';

type Source = 'row' | 'bank';

interface Drag {
  readonly idx: number;
  readonly source: Source;
  readonly dx: number;
  readonly dy: number;
  readonly active: boolean;
  /** Pointer is over the answer row. */
  readonly over: boolean;
  /** Slot (among the other row items) the item would land in. */
  readonly at: number;
}

interface Press {
  readonly idx: number;
  readonly source: Source;
  readonly x: number;
  readonly y: number;
}

/** Items are tracked by index (never by text) so duplicate texts cannot collide. */
export function OrderExercise({ question, onAnswer, disabled }: ExerciseProps<Order>) {
  const { items } = question;
  const shuffled = useMemo(() => shuffleNeverEqual(items.map((_, i) => i)), [items]);
  const [placed, setPlaced] = useState<readonly number[]>([]);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [announce, setAnnounce] = useState('');
  const bank = shuffled.filter((i) => !placed.includes(i));

  const rowRef = useRef<HTMLOListElement>(null);
  const bankRef = useRef<HTMLUListElement>(null);
  const press = useRef<Press | null>(null);
  const swallowClick = useRef(false);
  /** Where keyboard focus goes once a focused step has moved to the other list (it unmounts). */
  const refocus = useRef<{ list: 'row' | 'bank'; pos: number } | null>(null);
  /** Placed step that must keep focus after a keyboard move. */
  const keepFocus = useRef<number | null>(null);

  useLayoutEffect(() => {
    const kept = keepFocus.current;
    keepFocus.current = null;
    if (kept !== null) {
      rowRef.current?.querySelector<HTMLElement>(`[data-idx="${kept}"]`)?.focus();
      return;
    }
    const target = refocus.current;
    refocus.current = null;
    if (!target) return;
    const buttons = (el: HTMLElement | null) => [...(el?.querySelectorAll('button') ?? [])];
    const same = buttons(target.list === 'bank' ? bankRef.current : rowRef.current);
    const next = same[Math.min(target.pos, same.length - 1)];
    // Bank emptied: land on "Votre ordre" so Enter checks the answer. Row emptied: back to the bank.
    (next ?? (target.list === 'bank' ? rowRef.current : buttons(bankRef.current)[0]))?.focus();
  }, [placed]);

  const commit = (next: readonly number[]) => {
    setPlaced(next);
    onAnswer(next.length === items.length ? next.map((i) => items[i]!) : null);
  };
  const update = (next: readonly number[], e: MouseEvent<HTMLButtonElement>, list: Source) => {
    if (document.activeElement === e.currentTarget) {
      const li = e.currentTarget.closest('li');
      refocus.current = { list, pos: li ? [...(li.parentElement?.children ?? [])].indexOf(li) : 0 };
    }
    commit(next);
  };
  const click = (fn: () => void) => () => {
    if (swallowClick.current) {
      swallowClick.current = false;
      return;
    }
    if (!disabled) fn();
  };
  const add = (i: number, e: MouseEvent<HTMLButtonElement>) => click(() => update([...placed, i], e, 'bank'))();
  const remove = (i: number, e: MouseEvent<HTMLButtonElement>) =>
    click(() => update(placed.filter((p) => p !== i), e, 'row'))();

  /** Keyboard: arrow up / down moves a placed step one slot. */
  const moveByKey = (idx: number, e: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return;
    e.preventDefault();
    const from = placed.indexOf(idx);
    const to = from + (e.key === 'ArrowUp' ? -1 : 1);
    if (to < 0 || to >= placed.length) return;
    keepFocus.current = idx;
    commit(moveItem(placed, from, to));
    setAnnounce(`${items[idx]} : position ${to + 1} sur ${placed.length}`);
  };

  const rowCenters = (skip: number | null): number[] =>
    [...(rowRef.current?.querySelectorAll<HTMLElement>('[data-idx]') ?? [])]
      .filter((el) => Number(el.dataset.idx) !== skip)
      .map((el) => {
        const r = el.getBoundingClientRect();
        return r.top + r.height / 2;
      });

  const onPointerDown = (idx: number, source: Source) => (e: PointerEvent<HTMLButtonElement>) => {
    if (disabled || (e.pointerType === 'mouse' && e.button !== 0)) return;
    press.current = { idx, source, x: e.clientX, y: e.clientY };
  };
  const onPointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    const p = press.current;
    if (!p || disabled) return;
    const dx = e.clientX - p.x;
    const dy = e.clientY - p.y;
    if (!drag?.active && !isDrag(dx, dy)) return;
    if (!drag?.active) e.currentTarget.setPointerCapture?.(e.pointerId);
    const rect = rowRef.current?.getBoundingClientRect();
    const over = !!rect && e.clientY >= rect.top - 24 && e.clientY <= rect.bottom + 24;
    const at = dropIndex(rowCenters(p.source === 'row' ? p.idx : null), e.clientY);
    setDrag({ idx: p.idx, source: p.source, dx, dy, active: true, over, at });
  };
  const endPress = (e: PointerEvent<HTMLButtonElement>, cancelled: boolean) => {
    const p = press.current;
    press.current = null;
    const d = drag;
    setDrag(null);
    if (!p || !d?.active) return;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    swallowClick.current = true;
    setTimeout(() => {
      swallowClick.current = false;
    }, 0);
    if (cancelled || disabled) return;
    if (p.source === 'row') {
      const from = placed.indexOf(p.idx);
      keepFocus.current = null;
      commit(moveItem(placed, from, d.at));
      setAnnounce(`${items[p.idx]} : position ${Math.min(d.at, placed.length - 1) + 1} sur ${placed.length}`);
    } else if (d.over) {
      commit(insertAt(placed, p.idx, d.at));
    }
  };

  const dragProps = (idx: number, source: Source) => ({
    'data-idx': idx,
    'data-dragging': drag?.active && drag.idx === idx ? 'true' : undefined,
    style:
      drag?.active && drag.idx === idx
        ? ({ '--dx': `${drag.dx}px`, '--dy': `${drag.dy}px` } as CSSProperties)
        : undefined,
    onPointerDown: onPointerDown(idx, source),
    onPointerMove,
    onPointerUp: (e: PointerEvent<HTMLButtonElement>) => endPress(e, false),
    onPointerCancel: (e: PointerEvent<HTMLButtonElement>) => endPress(e, true),
  });

  const gapAt = drag?.active && drag.over ? drag.at : null;
  const others = drag?.active && drag.source === 'row' ? placed.filter((p) => p !== drag.idx) : placed;
  const gap = (key: string) => <li key={key} className={styles.orderGap} data-gap="true" aria-hidden="true" />;
  const rowItems = placed.flatMap((idx, pos) => {
    const ok = items[pos] === items[idx];
    const label = disabled
      ? `${pos + 1}. ${items[idx]} (${ok ? 'bien placée' : 'mal placée'})`
      : `Retirer : ${items[idx]}`;
    return [
      ...(gapAt !== null && others.indexOf(idx) === gapAt ? [gap(`gap-${idx}`)] : []),
      <li key={idx}>
        <button
          type="button"
          className={styles.orderItem}
          data-state={disabled ? (ok ? 'correct' : 'wrong') : 'selected'}
          aria-disabled={disabled || undefined}
          aria-label={label}
          onClick={(e) => remove(idx, e)}
          onKeyDown={(e) => moveByKey(idx, e)}
          {...dragProps(idx, 'row')}
        >
          <span className={styles.orderNum} aria-hidden="true">{pos + 1}</span>
          <span className={styles.optionText}>{items[idx]}</span>
          {disabled ? <span className={styles.mark} aria-hidden="true">{ok ? '✓' : '✗'}</span> : <span className={styles.grip} aria-hidden="true" />}
        </button>
      </li>,
    ];
  });
  const tailGap = gapAt !== null && gapAt >= others.length ? [gap('gap-end')] : [];

  return (
    <div>
      <h2 className={styles.prompt}>{question.prompt}</h2>
      <p className={styles.hint}>Touchez les étapes dans le bon ordre, ou faites-les glisser. Touchez une étape placée pour la retirer.</p>
      <ol
        ref={rowRef}
        tabIndex={-1}
        className={styles.orderRow}
        aria-label="Votre ordre"
        data-empty={placed.length === 0}
        data-over={drag?.active && drag.over ? 'true' : undefined}
      >
        {placed.length === 0 ? <li className={styles.orderEmpty}>Votre ordre apparaît ici</li> : null}
        {rowItems}
        {tailGap}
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
              {...dragProps(idx, 'bank')}
            >
              <span className={styles.optionText}>{items[idx]}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className={styles.orderKeys}>Au clavier : flèches haut et bas pour déplacer une étape placée.</p>
      <p className={styles.srOnly} role="status" aria-live="polite">{announce}</p>
    </div>
  );
}
