import { useEffect, useRef } from 'react';
import type { Phase, SheetKind } from './useLessonSession';

interface KeyDeps {
  phase: Phase;
  canCheck: boolean;
  sheet: SheetKind;
  check: () => void;
  next: () => void;
  setSheet: (s: SheetKind) => void;
}

/**
 * Enter checks/continues (unless a plain button or a non-selected option has focus),
 * Escape toggles the quit sheet.
 */
export function useSessionKeys(deps: KeyDeps): void {
  const ref = useRef(deps);
  ref.current = deps;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const d = ref.current;
      if (d.phase === 'done') return;
      if (e.key === 'Escape') {
        d.setSheet(d.sheet === 'none' ? 'quit' : 'none');
        return;
      }
      if (e.key !== 'Enter' || e.repeat || d.sheet !== 'none') return;
      const target = e.target instanceof Element ? e.target : null;
      const option = target?.closest('[data-option]') ?? null;
      const onPlainControl = target?.closest('button, a, input, select, textarea') && option === null;
      if (onPlainControl) return;
      // Enter on an option other than the current selection activates that option (native
      // button click) instead of grading the earlier selection.
      if (option !== null && d.phase === 'answering' && (option.getAttribute('role') === 'radio' ? option.getAttribute('aria-checked') : option.getAttribute('aria-pressed')) !== 'true') return;
      if (d.phase === 'answering' && d.canCheck) d.check();
      else if (d.phase === 'checked') d.next();
      else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
}
