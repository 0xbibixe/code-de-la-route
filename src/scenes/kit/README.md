# Kit de scènes (src/scenes/kit)

Primitives SVG vues de dessus + moteur d'animation déclaratif. Contrat d'une scène : voir `../README.md`
(`export default` d'un composant `SceneProps`, `viewBox 0 0 360 240`, 4-8 s). Import : `from './kit'`.

## Écrire une scène en 20 lignes

```tsx
import { Actor, Road, SceneFrame, Vehicle, NumberArrow, drive, lamp, laneCoord, par, polyline, set,
  startPose, useTimeline, useValue, wait } from './kit';
import type { SceneProps } from './types';

const approach = polyline([[-40, laneCoord('E')], [120, laneCoord('E')]]);
const STEPS = [                                   // constante de module : doit être stable
  par(drive('car', approach, 1500, 'easeOut'), lamp('car', 'brake', 1500)),
  wait(300), set('step', 1), wait(600),
] as const;

export default function Demo({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  return (
    <SceneFrame title="Arrêt" desc="Une voiture freine avant le carrefour." timeline={tl}>
      <Road layout="cross" />
      <Actor id="car" initial={startPose(approach)}><Vehicle kind="car" /></Actor>
      <NumberArrow x={90} y={170} n={1} visible={step >= 1} />
    </SceneFrame>
  );
}
```

## API

- **Repère** : x vers la droite, y vers le bas, angles en degrés (0 = est, 90 = sud). Circulation à droite.
  Voies (1 file) : `laneCoord('E'|'W'|'N'|'S', voie?)` donne le y (E/W) ou le x (N/S) du centre de voie.
- **Chemins** (`path.ts`) : `pathFrom(x,y).line().arc(cx,cy,r,deg0,deg1).curve(...).build()`, `polyline([[x,y],...])`,
  `poseAt(path, distance)`, `startPose(path)`. Purs, sans DOM (jsdom OK). `path.d` = tracé SVG.
- **Étapes** (`timeline.ts`) : `drive(acteur, chemin, ms, easing)`, `wait(ms)`, `blink(acteur, 'left'|'right'|'hazard'|'beacon', ms)`,
  `lamp(acteur, 'brake', ms)` (allumé fixe), `fade(acteur, opacité, ms)`, `set(clé, valeur)` (instantané), `par(...)`, `seq(...)`,
  `at(ms, étape)` (temps absolu). Le tableau de premier niveau est une `seq`. Easings : `linear | easeIn | easeOut | easeInOut | (t)=>t`.
- **Hooks** : `useTimeline(steps, {playing, onEnd})` -> handle ; `useValue(handle, clé, initial)` lit une valeur `set` (re-rendu au changement seulement).
  L'horloge est une `MotionValue` : les `<Actor>` écrivent `transform`/`opacity` directement dans le DOM, sans re-rendu par image.
- **`playing`** : `true` lance (ou reprend), `false` met en pause. `false -> true` après la fin rejoue depuis 0 (bouton Rejouer côté parent).
- **Reduced motion** : horloge placée à la fin, image finale statique (légendes comprises), `onEnd` appelé aussitôt. Concevoir les scènes
  pour que leur dernière image soit lisible (véhicules encore dans le cadre, `set` des légendes).
- **Primitives** : `Road` (`layout` straight/t/cross/roundabout, `arms`, `lanes`, `centerLine`), `Crosswalk`, `StopLine`, `YieldLine`, `StopText`,
  `Zebra`, `BikeBox`, `RoadArrow`, `LaneLine`, `Vehicle` (car, van, truck, bus, moto, bike, scooter, ambulance, tram, tractor ; `signals`
  statiques ou lampes animées par `blink`/`lamp` dans un `<Actor>`), `Pedestrian` (adult, child, cane, wheelchair), `TrafficLight`
  (red/orange/green/blinking, `kind='pedestrian'`), `Sign` (disc/triangle/octagon/square, vrais panneaux dans `public/signs/`),
  `Tree`, `Building`, `NumberArrow` (badge 1, 2, 3 + flèche), `Bubble`.
- **Accessibilité** : `SceneFrame` impose `title` et `desc` (SVG `<title>`/`<desc>`, `role="img"`).
- `theme.ts` : palette, dimensions, `BLINK_PERIOD_MS`. `Gallery.tsx` : catalogue de test (aucune route).

Exemples complets : `../priorite-droite-croisement.tsx`, `../rond-point-cedez.tsx`, `../feu-pieton-tourne.tsx`.
