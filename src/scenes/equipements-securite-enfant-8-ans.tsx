import { SceneFrame, seq, set, useTimeline, useValue, wait, palette } from './kit';
import { ApprovalMark, Belt, Booster, CabinCar, CabinRoad, Caption, Label, Occupant, SaloonSeats, SEAT } from './equip-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Enfant de 8 ans à l\u2019arrière',
  desc: 'Vue de dessus : un adulte attache un enfant de 8 ans sur la banquette arrière d\'une voiture.',
} as const;

const STEPS = [seq(wait(400), set('seat', true), wait(900), set('logo', true), wait(1000), set('cap', true), wait(2000))] as const;

/** Adult driver, 8 year old on the rear bench in an approved seat, belt over the shoulder. */
export default function Enfant8Ans({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const seat = useValue(tl, 'seat', false);
  const logo = useValue(tl, 'logo', false);
  const cap = useValue(tl, 'cap', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <CabinRoad />
      <CabinCar>
        <SaloonSeats skip={['fr']} />
        <Occupant x={SEAT.left} y={SEAT.front} shirt="#1cb0f6" />
        <Belt x={SEAT.left} y={SEAT.front} side="left" />
        <rect x={SEAT.right - 16} y={SEAT.front - 15} width={32} height={30} rx={7} fill="#6c7a89" stroke="#55616d" strokeWidth={1.4} />
        <Booster x={SEAT.right} y={SEAT.rear} s={0.85} visible={seat} />
        <Label x={SEAT.right} y={187} text="8 ans" size={11.5} pad={8} visible={seat} />
      </CabinCar>
      <g opacity={logo ? 1 : 0}>
        <line x1={246} y1={SEAT.rear} x2={288} y2={SEAT.rear} stroke={palette.ink} strokeWidth={2} strokeDasharray="4 3" />
        <ApprovalMark x={316} y={SEAT.rear - 6} />
        <Label x={316} y={SEAT.rear + 18} text="Homologué" size={11.5} pad={8} />
      </g>
      <Caption lines={['Moins de 10 ans']} visible={cap} />
    </SceneFrame>
  );
}
