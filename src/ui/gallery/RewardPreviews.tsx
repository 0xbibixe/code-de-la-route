import { useMemo, useState, type ReactNode } from 'react';
import { MOTION_ASSET_URLS } from '../../assets/motion';
import { ChestArt } from '../components/path/ChestArt';
import { Mascot } from '../components/Mascot';
import { useReducedMotion } from '../motion/hooks';
import { ChestStep } from '../player/result/ChestStep';
import { CompleteStep } from '../player/result/CompleteStep';
import { StreakStep } from '../player/result/StreakStep';
import type { StepContext } from '../player/result/StepLayout';
import { Overlay } from './Overlay';

type PreviewId = 'lesson' | 'streak' | 'chest';

const PREVIEWS: readonly { id: PreviewId; title: string; text: string; art: ReactNode }[] = [
  { id: 'lesson', title: 'Fin de leçon', text: 'La mascotte fête la leçon, confettis à la clé.', art: <Mascot mood="celebrate" size={72} /> },
  { id: 'streak', title: 'Série', text: 'Allume la flamme en glissant vers le haut.', art: <img src={MOTION_ASSET_URLS.flame} width={64} height={64} alt="" /> },
  { id: 'chest', title: 'Coffre', text: 'Ouvre le coffre de fin d’unité.', art: <ChestArt size={64} /> },
];

/** Each reward screen runs with inert callbacks: no sound, no XP, nothing written to the store. */
function PreviewScreen({ id, onClose }: { id: PreviewId; onClose: () => void }) {
  const reduced = useReducedMotion();
  const ctx = useMemo<StepContext>(() => ({ reduced, announce: () => undefined, sfx: () => undefined }), [reduced]);
  const cta = { label: 'Fermer l’aperçu', onClick: onClose };
  const title = PREVIEWS.find((p) => p.id === id)?.title ?? '';
  return (
    <Overlay title={`Aperçu : ${title}`} hideTitle closeLabel="Fermer" onClose={onClose}>
      {id === 'lesson' ? <CompleteStep ctx={ctx} practice={false} pct={100} hearts={5} cta={cta} /> : null}
      {id === 'streak' ? <StreakStep ctx={ctx} streak={7} cta={cta} /> : null}
      {id === 'chest' ? <ChestStep ctx={ctx} onOpen={() => undefined} cta={cta} /> : null}
    </Overlay>
  );
}

export function RewardPreviews() {
  const [open, setOpen] = useState<PreviewId | null>(null);
  return (
    <>
      <ul className="gallery__grid gallery__grid--rewards" aria-label="Écrans de récompense">
        {PREVIEWS.map((p) => (
          <li key={p.id} className="gallery__card gallery__reward">
            <div className="gallery__reward-art">{p.art}</div>
            <h3 className="gallery__h3">{p.title}</h3>
            <p className="gallery__question">{p.text}</p>
            <button type="button" className="gallery__btn" onClick={() => setOpen(p.id)}>
              Voir l’aperçu animé<span className="gallery__sr"> : {p.title}</span>
            </button>
          </li>
        ))}
      </ul>
      {open ? <PreviewScreen id={open} onClose={() => setOpen(null)} /> : null}
    </>
  );
}
