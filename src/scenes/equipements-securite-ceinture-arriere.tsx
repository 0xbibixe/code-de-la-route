import { blink, drive, par, SceneFrame, seq, set, useTimeline, useValue, wait } from './kit';
import { Belt, CabinCar, CabinRoad, Caption, Flasher, Occupant, SaloonSeats, SEAT, ScrollDashes, scrollPath } from './equip-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Passager arrière non attaché',
  desc: 'Vue de dessus : une berline roule de jour en ligne droite avec quatre adultes ; le conducteur, le passager avant et un passager arrière extérieur sont attachés, le passager arrière central ne l\'est pas.',
} as const;

const STEPS = [
  par(
    drive('road', scrollPath(72, 432), 7000, 'linear'),
    seq(wait(500), set('b', 1), wait(700), set('b', 2), wait(700), set('b', 3), wait(800), set('warn', true), wait(300), set('cap', true)),
    seq(wait(2900), blink('warn', 'beacon', 3600)),
  ),
] as const;

/** Rear centre passenger without seat belt while the three others are belted. */
export default function CeintureArriere({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const b = useValue(tl, 'b', 0);
  const warn = useValue(tl, 'warn', false);
  const cap = useValue(tl, 'cap', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <CabinRoad dashes={false} />
      <ScrollDashes id="road" x={72} />
      <CabinCar>
        <SaloonSeats />
        <Occupant x={SEAT.left} y={SEAT.front} shirt="#1cb0f6" />
        <Occupant x={SEAT.right} y={SEAT.front} shirt="#ff9600" />
        <Occupant x={SEAT.right} y={SEAT.rear} shirt="#ce82ff" />
        <Occupant x={SEAT.center} y={SEAT.rear} shirt="#2bb0a3" />
        <Belt x={SEAT.left} y={SEAT.front} side="left" visible={b >= 1} />
        <Belt x={SEAT.right} y={SEAT.front} side="right" visible={b >= 2} />
        <Belt x={SEAT.right} y={SEAT.rear} side="right" visible={b >= 3} />
        <Belt x={SEAT.center} y={SEAT.rear} side="right" color="#ff4b4b" loose visible={warn} />
        <Flasher id="warn">
          <rect x={SEAT.center - 20} y={SEAT.rear - 19} width={40} height={38} rx={9} fill="#ff4b4b" opacity={0.3} stroke="#ff4b4b" strokeWidth={3} />
        </Flasher>
      </CabinCar>
      <Caption lines={['Place équipée, ceinture non attachée']} visible={cap} />
    </SceneFrame>
  );
}
