import { drive, par, SceneFrame, seq, set, useTimeline, useValue, wait } from './kit';
import { Belt, Booster, CabinCar, CabinRoad, ChildSeat, Label, Occupant, Seat, SaloonSeats, SEAT, ScrollDashes, scrollPath } from './equip-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Trois enfants de 2, 7 et 11 ans',
  desc: 'Vue de dessus : une berline avec deux adultes à l\'avant et trois enfants à l\'arrière, de 2, 7 et 11 ans, chacun sur sa place.',
} as const;

const STEPS = [
  par(
    seq(wait(3000), drive('road', scrollPath(72, 108), 3000, 'easeIn')),
    seq(wait(300), set('front', true), wait(700), set('k', 1), wait(800), set('k', 2), wait(800), set('k', 3), wait(700)),
  ),
] as const;

/** Two adults in front; 2 year old in a harness seat, 7 year old on a booster, 11 year old with the belt. */
export default function TroisEnfants({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const front = useValue(tl, 'front', false);
  const k = useValue(tl, 'k', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <CabinRoad dashes={false} />
      <ScrollDashes id="road" x={72} />
      <CabinCar>
        <SaloonSeats skip={['rl', 'rc']} />
        <Occupant x={SEAT.left} y={SEAT.front} shirt="#1cb0f6" />
        <Occupant x={SEAT.right} y={SEAT.front} shirt="#ff9600" />
        <Belt x={SEAT.left} y={SEAT.front} side="left" visible={front} />
        <Belt x={SEAT.right} y={SEAT.front} side="right" visible={front} />
        <Seat x={SEAT.left} y={SEAT.rear} />
        <Seat x={SEAT.center} y={SEAT.rear} />
        <ChildSeat x={SEAT.left} y={SEAT.rear} s={0.62} visible={k >= 1} />
        <Booster x={SEAT.center} y={SEAT.rear} s={0.8} visible={k >= 2} />
        <g opacity={k >= 3 ? 1 : 0}>
          <Occupant x={SEAT.right} y={SEAT.rear} s={0.95} shirt="#58cc02" />
        </g>
        <Belt x={SEAT.right} y={SEAT.rear} s={0.95} side="right" visible={k >= 3} />
        <Label x={SEAT.left} y={187} text="2 ans" size={11.5} pad={8} visible={k >= 1} />
        <Label x={SEAT.center} y={187} text="7 ans" size={11.5} pad={8} visible={k >= 2} />
        <Label x={SEAT.right} y={187} text="11 ans" size={11.5} pad={8} visible={k >= 3} />
      </CabinCar>
    </SceneFrame>
  );
}
