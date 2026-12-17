import { drive, par, SceneFrame, seq, set, useTimeline, useValue, wait } from './kit';
import { Belt, Booster, CabinRoad, CabinVan, Caption, Label, Occupant, ScrollDashes, scrollPath } from './equip-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Utilitaire sans siège arrière',
  desc: 'Vue de dessus : un utilitaire à deux places avec un adulte conducteur et un enfant de 6 ans dans un siège auto à l\'avant ; pas de banquette arrière.',
} as const;

const DRIVER = { x: 150, y: 90 } as const;
const CHILD = { x: 210, y: 90 } as const;

const STEPS = [
  par(
    drive('road', scrollPath(72, 108), 5200, 'easeInOut'),
    seq(wait(400), set('child', true), wait(1000), set('cap', true)),
  ),
  wait(500),
] as const;

/** Two-seat van: adult driver and a 6 year old in an approved seat; cargo area, no rear bench. */
export default function Utilitaire2Places({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const child = useValue(tl, 'child', false);
  const cap = useValue(tl, 'cap', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <CabinRoad dashes={false} />
      <ScrollDashes id="road" x={72} />
      <CabinVan>
        <rect x={DRIVER.x - 17} y={DRIVER.y - 15} width={34} height={30} rx={7} fill="#6c7a89" stroke="#55616d" strokeWidth={1.4} />
        <rect x={CHILD.x - 17} y={CHILD.y - 15} width={34} height={30} rx={7} fill="#6c7a89" stroke="#55616d" strokeWidth={1.4} />
        <Occupant x={DRIVER.x} y={DRIVER.y} shirt="#1cb0f6" />
        <Belt x={DRIVER.x} y={DRIVER.y} side="left" />
        <Booster x={CHILD.x} y={CHILD.y} s={0.78} visible={child} />
        <Label x={CHILD.x} y={116} text="6 ans" size={11.5} pad={8} visible={child} />
        <text x={180} y={158} textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={800} fill="#6d747c">
          Chargement
        </text>
      </CabinVan>
      <Caption lines={['Pas de siège arrière']} visible={cap} />
    </SceneFrame>
  );
}
