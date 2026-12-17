import { useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import '../../styles/gallery.css';
import { Icon } from '../components/Icon';
import { AssetBoard } from '../gallery/AssetBoard';
import { ClipGrid } from '../gallery/ClipGrid';
import { ExerciseDemos } from '../gallery/ExerciseDemos';
import { GallerySection } from '../gallery/GallerySection';
import { RewardPreviews } from '../gallery/RewardPreviews';
import { SceneDemos } from '../gallery/SceneDemos';
import { SignGrid } from '../gallery/SignGrid';
import { SIGNS } from '../gallery/signs';
import { CLIP_ITEMS, SCENE_ITEMS } from '../gallery/galleryData';

const SECTIONS = [
  { id: 'exercices', label: 'Exercices' },
  { id: 'scenes', label: 'Scènes' },
  { id: 'clips', label: 'Clips' },
  { id: 'panneaux', label: 'Panneaux' },
  { id: 'planche', label: 'Planche' },
  { id: 'recompenses', label: 'Récompenses' },
] as const;

const FALLBACK_BAR_PX = 58;

/** Sticky headings sit under the app bar; its height is read once so a restyled bar needs no change here. */
function useStickyOffset(): void {
  useLayoutEffect(() => {
    const bar = document.querySelector('.topbar');
    const height = bar ? Math.round(bar.getBoundingClientRect().height) : 0;
    document.documentElement.style.setProperty('--gallery-sticky-top', `${height > 0 ? height : FALLBACK_BAR_PX}px`);
    return () => {
      document.documentElement.style.removeProperty('--gallery-sticky-top');
    };
  }, []);
}

const jumpTo = (id: string) => {
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
};

/** Everything the app can show a learner, playable without touching the progression. Route: GALLERY. */
export default function Gallery() {
  useStickyOffset();
  return (
    <div className="page gallery" data-testid="gallery">
      <Link to="/reglages" className="back-link">
        <Icon name="back" size={20} />
        Réglages
      </Link>
      <h1 className="display">Galerie des exercices</h1>
      <p className="muted">
        Les types de questions, les animations et les visuels de Permis Pocket. Tout se joue ici sans toucher à ta progression.
      </p>
      <nav className="gallery__jump" aria-label="Sections de la galerie">
        {SECTIONS.map((s) => (
          <button key={s.id} type="button" className="gallery__chip" onClick={() => jumpTo(s.id)}>
            {s.label}
          </button>
        ))}
      </nav>

      <GallerySection id="exercices" title="Les 6 types d’exercices" hint="Une vraie question de chaque type : réponds, vérifie, lis la correction.">
        <ExerciseDemos />
      </GallerySection>
      <GallerySection id="scenes" title={`Scènes animées (${SCENE_ITEMS.length})`} hint="Vues de dessus dessinées avec le kit de scènes. Appuie sur Lecture.">
        <SceneDemos />
      </GallerySection>
      <GallerySection id="clips" title={`Clips du conducteur (${CLIP_ITEMS.length})`} hint="Rendus Blender. Rien n’est chargé avant ton appui sur une vignette.">
        <ClipGrid />
      </GallerySection>
      <GallerySection id="panneaux" title={`Panneaux (${SIGNS.length})`} hint="Filtre par famille ou cherche un code. Touche un panneau pour l’agrandir.">
        <SignGrid />
      </GallerySection>
      <GallerySection id="planche" title="Planche d’illustrations" hint="Mascotte, emblèmes, médailles, icônes animées et véhicules.">
        <AssetBoard />
      </GallerySection>
      <GallerySection id="recompenses" title="Écrans de récompense" hint="Fin de leçon, série et coffre, en aperçu animé.">
        <RewardPreviews />
      </GallerySection>
    </div>
  );
}

