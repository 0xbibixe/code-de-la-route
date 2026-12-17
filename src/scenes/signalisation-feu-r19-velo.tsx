import { Actor, Building, drive, lamp, par, pathFrom, Pedestrian, polyline, Crosswalk, SceneFrame, seq, set, startPose, StopLine, TrafficLight, Tree, useTimeline, useValue, Vehicle, wait } from './kit';
import { BikeArrowSignal, BikeLane, Leader, Streets, Tag } from './signa-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Cédez-le-passage cycliste au feu rouge (R19)',
  desc: 'Un feu rouge est surmonté d’un petit signal jaune clignotant avec vélo et flèche à droite. Le cycliste cède au piéton puis tourne à droite ; la voiture reste arrêtée.',
} as const;

const R = 12;
const BIKE_X = 208;
const bikeToCorner = pathFrom(BIKE_X, 190).line(BIKE_X, 135 + R).arc(BIKE_X + R, 135 + R, R, 180, 270).build();
const bikeTurn = polyline([[BIKE_X + R, 135], [330, 135]]);
const walk = polyline([[238, 94], [238, 154]]);

const STEPS = [
  par(
    lamp('car', 'brake', 7000),
    seq(drive('bike', bikeToCorner, 1800, 'easeOut'), set('yield', true), wait(2400), set('yield', false), drive('bike', bikeTurn, 2300, 'easeIn')),
    drive('ped', walk, 4300, 'linear'),
  ),
  wait(0),
] as const;

/** Red for the car; the cyclist's flashing R19 lets him turn right after giving way to the pedestrian. */
export default function SignalisationFeuR19Velo({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const yieldNote = useValue(tl, 'yield', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={18} y={8} width={100} height={52} color="#d8c9b8" />
      <Building x={18} y={176} width={100} height={52} />
      <Building x={246} y={186} width={90} height={46} color="#cfd6dc" />
      <Tree x={326} y={30} size={0.9} />
      <Streets v={{ at: 180, hw: 36, center: 'dashed' }} h={{ at: 120, hw: 30, center: 'dashed' }} />
      <BikeLane x={202.5} width={11} y0={150} y1={240} />
      <Crosswalk x={238} y={120} angle={0} />
      <StopLine x={190} y={172} angle={-90} width={20} />
      <TrafficLight x={234} y={176} state="red" />
      <BikeArrowSignal x={234} y={204} />
      <TrafficLight x={238} y={76} state="green" kind="pedestrian" />
      <Actor id="car" initial={{ x: 190, y: 194, angle: -90 }}>
        <Vehicle kind="car" color="#1cb0f6" signals={{ brake: true }} />
      </Actor>
      <Actor id="ped" initial={startPose(walk)}>
        <Pedestrian kind="adult" />
      </Actor>
      <Actor id="bike" initial={startPose(bikeToCorner)}>
        <Vehicle kind="bike" color="#ff9600" />
      </Actor>
      <Tag x={304} y={206} lines={['Jaune', 'clignotant', 'vélo + flèche']} />
      <Leader from={[80, 150]} to={[190, 168]} />
      <Tag x={58} y={148} lines={['Voiture :', 'rouge']} />
      <Tag x={296} y={112} lines={['Je cède au', 'piéton']} visible={yieldNote} />
    </SceneFrame>
  );
}
