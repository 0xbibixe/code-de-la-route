import { useEffect, useId, useRef, type ReactNode } from 'react';
import { Mascot, type MascotMood } from '../components/Mascot';
import styles from './player.module.css';

export interface SheetProps {
  title: string;
  children: ReactNode;
  actions: ReactNode;
  /** Small decorative mascot above the title. */
  mood?: MascotMood;
  /** Tap on the dimmed backdrop (not the sheet) calls this. */
  onDismiss?: () => void;
}

/** Non-blocking bottom sheet (modal dialog). First action button takes focus; Tab is kept inside. */
export function Sheet({ title, children, actions, mood, onDismiss }: SheetProps) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLElement>('button, a')?.focus();
    return () => previous?.focus?.();
  }, []);

  const trapTab = (e: React.KeyboardEvent) => {
    if (e.key !== 'Tab') return;
    const nodes = ref.current?.querySelectorAll<HTMLElement>('button, a');
    if (!nodes || nodes.length === 0) return;
    const first = nodes[0]!;
    const last = nodes[nodes.length - 1]!;
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <div
      className={styles.scrim}
      onClick={(e) => {
        if (e.target === e.currentTarget) onDismiss?.();
      }}
    >
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={id}
        className={styles.sheet}
        onKeyDown={trapTab}
      >
        {mood ? <Mascot mood={mood} size={72} className={styles.sheetMascot} /> : null}
        <h2 id={id} className={styles.sheetTitle}>{title}</h2>
        <div className={styles.sheetBody}>{children}</div>
        <div className={styles.sheetActions}>{actions}</div>
      </div>
    </div>
  );
}
