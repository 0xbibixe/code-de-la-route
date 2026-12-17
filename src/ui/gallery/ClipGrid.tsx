import { useState } from 'react';
import { CLIP_REF } from '../player/media/ClipView';
import { CLIP_ITEMS, type ClipItem } from './galleryData';
import { Overlay } from './Overlay';

/** Clip files live in public/clips: <ref>.mp4 plus a <ref>.jpg poster. */
export const clipFileUrl = (ref: string, ext: 'mp4' | 'jpg'): string =>
  `${import.meta.env.BASE_URL}clips/${ref}.${ext}`;

/** Short title for a thumbnail button: the question statement, cut at the first sentence. */
export function clipLabel(item: ClipItem): string {
  const first = item.caption.split(/(?<=[.?!])\s/)[0] ?? item.caption;
  return first.length > 90 ? `${first.slice(0, 87)}…` : first;
}

function ClipPlayer({ item, onClose }: { item: ClipItem; onClose: () => void }) {
  return (
    <Overlay title="Clip du conducteur" hideTitle onClose={onClose}>
      <video
        className="gallery__video"
        src={clipFileUrl(item.ref, 'mp4')}
        poster={clipFileUrl(item.ref, 'jpg')}
        aria-label={item.alt}
        controls
        muted
        playsInline
        preload="none"
        data-testid="gallery-video"
      />
      <p className="gallery__overlay-caption">{item.caption}</p>
    </Overlay>
  );
}

/** Thumbnails only (lazy posters, no video preloaded); a tap opens the full-screen player. */
export function ClipGrid() {
  const [open, setOpen] = useState<ClipItem | null>(null);
  const clips = CLIP_ITEMS.filter((c) => CLIP_REF.test(c.ref));
  return (
    <>
      <ul className="gallery__grid gallery__grid--clips" aria-label="Clips du conducteur">
        {clips.map((clip) => (
          <li key={clip.ref}>
            <button type="button" className="gallery__clip" onClick={() => setOpen(clip)}>
              <span className="gallery__clip-thumb">
                <img
                  src={clipFileUrl(clip.ref, 'jpg')}
                  alt=""
                  width={540}
                  height={960}
                  loading="lazy"
                  decoding="async"
                />
                <span className="gallery__clip-play" aria-hidden="true">
                  ▶
                </span>
              </span>
              <span className="gallery__clip-caption">
                <span className="gallery__sr">Lire le clip : </span>
                {clipLabel(clip)}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {open ? <ClipPlayer item={open} onClose={() => setOpen(null)} /> : null}
    </>
  );
}
