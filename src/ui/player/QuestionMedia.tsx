import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Media } from '../../content/schema';
import { Icon } from '../components/Icon';
import { ClipView } from './media/ClipView';
import { SceneView } from './media/SceneView';
import { SignImage } from './media/SignImage';
import styles from './media/media.module.css';

function MediaBody({ media }: { media: Media }) {
  return (
    <>
      {media.kind === 'sign' ? <SignImage code={media.ref} alt={media.alt} /> : null}
      {media.kind === 'scene' ? <SceneView sceneRef={media.ref} alt={media.alt} /> : null}
      {media.kind === 'clip' ? <ClipView clipRef={media.ref} alt={media.alt} /> : null}
    </>
  );
}

/** Full-screen view of the media (as on the exam apps). Escape or the close button leaves it. */
function ZoomDialog({ media, onClose }: { media: Media; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    // Capture phase: Escape closes the zoom only, it must not also open the "quit" sheet behind.
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      onClose();
    };
    window.addEventListener('keydown', onKey, true);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      previous?.focus?.();
    };
  }, [onClose]);
  // Portal: an animated ancestor (the stage) would otherwise confine the "fixed" overlay.
  return createPortal(
    <div className={styles.zoomScrim} role="dialog" aria-modal="true" aria-label="Média en plein écran" data-testid="media-zoom">
      <button ref={closeRef} type="button" className={styles.zoomClose} aria-label="Fermer l’agrandissement" onClick={onClose}>
        <Icon name="close" size={24} />
      </button>
      <div className={styles.zoomBody} data-kind={media.kind}>
        <MediaBody media={media} />
      </div>
    </div>,
    document.body,
  );
}

/** Visual shown above the question statement: a sign, an animated scene or a clip. `alt` is required by the schema. */
export function QuestionMedia({ media }: { media: Media }) {
  const [zoomed, setZoomed] = useState(false);
  return (
    <figure className={styles.media} data-kind={media.kind}>
      <div className={styles.mediaBox}>
        <MediaBody media={media} />
        <button
          type="button"
          className={styles.zoomButton}
          aria-label="Agrandir en plein écran"
          title="Agrandir"
          data-testid="media-zoom-button"
          onClick={() => setZoomed(true)}
        >
          <Icon name="search" size={22} />
        </button>
      </div>
      {/* Visible caption (the scene / clip is already named for assistive tech): never for signs, whose alt can give the answer away. */}
      {media.kind !== 'sign' ? (
        <figcaption className={styles.caption} aria-hidden="true" data-testid="media-caption">
          {media.alt}
        </figcaption>
      ) : null}
      {zoomed ? <ZoomDialog media={media} onClose={() => setZoomed(false)} /> : null}
    </figure>
  );
}
