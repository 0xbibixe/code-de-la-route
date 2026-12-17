import { LazyMount } from './LazyMount';
import { SceneView } from '../player/media/SceneView';
import { SCENE_ITEMS } from './galleryData';

/** Twelve top-down animated situations. Each scene loads when it nears the screen and waits for "Lecture". */
export function SceneDemos() {
  return (
    <ul className="gallery__grid gallery__grid--scenes" aria-label="Scènes animées">
      {SCENE_ITEMS.map((scene) => (
        <li key={scene.ref} className="gallery__card" data-testid="gallery-scene">
          <h3 className="gallery__h3">{scene.title}</h3>
          <LazyMount className="gallery__scene-box" fallback={<div className="gallery__scene-ph" aria-hidden="true" />}>
            <SceneView sceneRef={scene.ref} alt={scene.alt} autoPlay={false} />
          </LazyMount>
          <p className="gallery__question">{scene.prompt}</p>
        </li>
      ))}
    </ul>
  );
}
