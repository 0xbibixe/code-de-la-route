import { par, SceneFrame, seq, set, useTimeline, useValue, wait, palette } from './kit';
import { AirbagIcon, Belt, BeltStub, CabinCar, CabinRoad, Caption, ChildSeat, Label, Occupant, Seat, SaloonSeats, SEAT } from './equip-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Enfant de 5 ans face à la route à l\u2019avant',
  desc: 'Vue de dessus : un enfant de 5 ans installé face à la route sur le siège passager avant, airbag désactivé, banquette arrière libre.',
} as const;

const STEPS = [par(seq(wait(500), set('air', true), wait(1000), set('cap', true), wait(2800)))] as const;

/** Front passenger child in a forward-facing seat while the rear bench is free. */
export default function EnfantFaceRouteAvant({ playing, onEnd }: SceneProps) {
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
        <Seat x={SEAT.right} y={SEAT.front} />
        <ChildSeat x={SEAT.right} y={SEAT.front} s={0.85} />
        <BeltStub x={SEAT.left} y={SEAT.rear} side="left" />
        <BeltStub x={SEAT.center} y={SEAT.rear} side="right" />
        <BeltStub x={SEAT.right} y={SEAT.rear} side="right" />
        <Label x={SEAT.right} y={124} text="5 ans" size={11.5} pad={8} />
      </CabinCar>
      <line x1={246} y1={SEAT.front} x2={282} y2={SEAT.front} stroke={palette.green} strokeWidth={2.5} strokeDasharray="4 3" opacity={air ? 1 : 0} />
      <AirbagIcon x={318} y={SEAT.front} visible={air} />
      <Caption lines={['Place arrière libre']} visible={cap} />
    </SceneFrame>
  );
}
