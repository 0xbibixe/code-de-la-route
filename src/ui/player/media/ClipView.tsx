import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../motion';
import { MediaPlaceholder } from './SignImage';
import styles from './media.module.css';

declare global {
  interface HTMLVideoElement {
    /** iOS Safari: native fullscreen for a <video>. */
    webkitEnterFullscreen?: () => void;
  }
}

export const CLIP_REF = /^[A-Za-z0-9][A-Za-z0-9_-]*$/;

const clipUrl = (ref: string, ext: string): string => `${import.meta.env.BASE_URL}clips/${ref}.${ext}`;

/** A rendered driver-view clip: muted, looping, no autoplay under reduced motion, Play / Pause button. */
export function ClipView({ clipRef, alt }: { clipRef: string; alt: string }) {
  const reduced = useReducedMotion();
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (reduced) return;
    // Autoplay can be refused (data saver, background tab): the Play button stays available.
    void video.current?.play?.()?.catch(() => undefined);
  }, [reduced, clipRef]);

  if (!CLIP_REF.test(clipRef) || failed) {
    return <MediaPlaceholder label={alt} detail={`Vidéo ${clipRef} indisponible`} />;
  }

  const canFullscreen =
    typeof document !== 'undefined' &&
    (document.fullscreenEnabled === true || typeof video.current?.webkitEnterFullscreen === 'function');

  const fullscreen = () => {
    const el = video.current;
    if (!el) return;
    if (typeof el.requestFullscreen === 'function') void el.requestFullscreen().catch(() => undefined);
    else el.webkitEnterFullscreen?.();
  };

  const toggle = () => {
    const el = video.current;
    if (!el) return;
    if (el.paused) void el.play?.()?.catch(() => undefined);
    else el.pause();
  };

  return (
    <div className={styles.frame}>
      <video
        ref={video}
        className={styles.clip}
        src={clipUrl(clipRef, 'mp4')}
        poster={clipUrl(clipRef, 'jpg')}
        aria-label={alt}
        muted
        playsInline
        loop
        preload="metadata"
        onClick={toggle}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      <div className={styles.controls}>
        <button type="button" className={styles.control} onClick={toggle} aria-pressed={playing}>
          {playing ? 'Pause' : 'Lecture'}
        </button>
        {canFullscreen ? (
          <button type="button" className={styles.control} onClick={fullscreen} aria-label="Plein écran">
            Plein écran
          </button>
        ) : null}
      </div>
    </div>
  );
}
