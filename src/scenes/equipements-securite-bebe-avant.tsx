import { blink, par, SceneFrame, seq, set, useTimeline, useValue, wait } from './kit';
import { AirbagIcon, BabySeat, Belt, CabinCar, CabinRoad, Caption, Flasher, Occupant, SaloonSeats, SEAT } from './equip-parts';
import { palette } from './kit';
import type { SceneProps } from './types';

export const meta = {
  title: 'Bébé dos à la route à l\u2019avant',
  desc: 'Vue de dessus : un bébé dans un siège auto dos à la route sur le siège passager avant ; l\'airbag passager est signalé comme désactivé.',
} as const;

const STEPS = [
  par(
    seq(wait(600), set('air', true), wait(1100), set('cap', true), wait(2400)),
    seq(wait(800), blink('air', 'beacon', 2400)),
  ),
] as const;

/** Rear-facing baby seat on the front passenger seat, passenger airbag switched off. */
export default function BebeAvant({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const air = useValue(tl, 'air', false);
  const cap = useValue(tl, 'cap', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <CabinRoad />
      <CabinCar>
        <SaloonSeats skip={['fr']} />
        <Occupant x={SEAT.left} y={SEAT.front} shirt="#1cb0f6" />
        <Belt x={SEAT.left} y={SEAT.front} side="left" />
        <rect x={SEAT.right - 16} y={SEAT.front - 15} width={32} height={30} rx={7} fill="#6c7a89" stroke="#55616d" strokeWidth={1.4} />
        <BabySeat x={SEAT.right} y={SEAT.front} />
      </CabinCar>
      <line x1={246} y1={SEAT.front} x2={282} y2={SEAT.front} stroke={palette.green} strokeWidth={2.5} strokeDasharray="4 3" opacity={air ? 1 : 0} />
      <AirbagIcon x={318} y={SEAT.front} visible={air} />
      <Flasher id="air">
        <rect x={278} y={SEAT.front - 30} width={80} height={60} rx={12} fill={palette.green} opacity={0.3} />
      </Flasher>
      <Caption lines={['Dos à la route à l\u2019avant = airbag désactivé']} visible={cap} />
    </SceneFrame>
  );
}
