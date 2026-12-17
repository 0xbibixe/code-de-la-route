import { useEffect, useId, useRef, type ReactNode } from 'react';

interface OverlayProps {
  title: string;
  /** Visually hide the title (the content already shows it). */
  hideTitle?: boolean;
  closeLabel?: string;
  onClose: () => void;
  children: ReactNode;
}

const FOCUSABLE = 'button, [href], input, select, textarea, video[controls], [tabindex]:not([tabindex="-1"])';

/** Full-screen modal: Escape and the close button leave it, Tab stays inside, focus returns to the opener. */
export function Overlay({ title, hideTitle = false, closeLabel = 'Fermer', onClose, children }: OverlayProps) {
  const titleId = useId();
  const panel = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    panel.current?.querySelector<HTMLElement>('[data-overlay-close]')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeRef.current();
      if (e.key !== 'Tab' || !panel.current) return;
      const items = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      previous?.focus();
    };
  }, []);

  return (
    <div className="gallery__overlay" role="dialog" aria-modal="true" aria-labelledby={titleId} ref={panel}>
      <div className="gallery__overlay-bar">
        <h2 id={titleId} className={hideTitle ? 'gallery__sr' : 'gallery__overlay-title'}>
          {title}
        </h2>
        <button type="button" className="gallery__overlay-close" data-overlay-close onClick={onClose}>
          {closeLabel}
        </button>
      </div>
      <div className="gallery__overlay-body">{children}</div>
    </div>
  );
}
