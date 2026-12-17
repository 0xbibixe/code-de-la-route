import type { Media } from '../../content/schema';
import { ClipView } from './media/ClipView';
import { SceneView } from './media/SceneView';
import { SignImage } from './media/SignImage';
import styles from './media/media.module.css';

/** Visual shown above the question statement: a sign, an animated scene or a clip. `alt` is required by the schema. */
export function QuestionMedia({ media }: { media: Media }) {
  return (
    <figure className={styles.media} data-kind={media.kind}>
      {media.kind === 'sign' ? <SignImage code={media.ref} alt={media.alt} /> : null}
      {media.kind === 'scene' ? <SceneView sceneRef={media.ref} alt={media.alt} /> : null}
      {media.kind === 'clip' ? <ClipView clipRef={media.ref} alt={media.alt} /> : null}
      {/* Visible caption (the scene / clip is already named for assistive tech): never for signs, whose alt can give the answer away. */}
      {media.kind !== 'sign' ? (
        <figcaption className={styles.caption} aria-hidden="true" data-testid="media-caption">
          {media.alt}
        </figcaption>
      ) : null}
    </figure>
  );
}
