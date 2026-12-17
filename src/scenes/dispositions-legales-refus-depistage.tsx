import { Actor, drive, laneCoord, par, polyline, Road, SceneFrame, set, Tree, useTimeline, useValue, Vehicle, wait, Bubble } from './kit';
import { BeaconGlow, Caption, Officer, Person, useAmbient } from './dispositions-legales/shared';
import type { SceneProps } from './types';

const TITLE = 'Refus de souffler';
const DESC = "Vue de dessus d'un contrôle routier : un conducteur sorti de sa voiture écarte l'éthylotest que lui tend un policier.";

const CAR_Y = laneCoord('E');
const PEOPLE_Y = 108;
const DRIVER_X = 200;
const OFFICER_X = 250;
const PERSON = 1.9;
const driverBack = polyline([[DRIVER_X, PEOPLE_Y], [DRIVER_X - 28, PEOPLE_Y]]);

const STEPS = [
  wait(700),
  par(set('no', true), drive('driver', driverBack, 2000, 'easeInOut')),
  wait(2400),
] as const;

/** The driver shakes his head and steps back from the breath test. */
export default function DispositionsLegalesRefusDepistage({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const no = useValue(tl, 'no', false);
  const glow = useAmbient(playing);
  return (
    <SceneFrame title={TITLE} desc={DESC} timeline={tl}>
      <Tree x={40} y={200} />
      <Tree x={300} y={196} size={0.9} />
      <Tree x={110} y={50} size={0.9} />
      <Road layout="straight" />
      <BeaconGlow x={96} y={CAR_Y} active={glow} />
      <Actor id="police" initial={{ x: 96, y: CAR_Y, angle: 0 }}>
        <Vehicle kind="car" color="#e8eef5" signals={{ beacon: false }} />
      </Actor>
      <Actor id="blue" initial={{ x: 212, y: CAR_Y, angle: 0 }}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <Actor id="officer" initial={{ x: OFFICER_X, y: PEOPLE_Y, angle: 180 }}>
        <Officer size={PERSON} />
        <rect x={16} y={-1} width={10} height={6} rx={1.6} fill="#ffc800" stroke="#d9a900" strokeWidth={0.8} />
      </Actor>
      <Actor id="driver" initial={{ x: DRIVER_X, y: PEOPLE_Y, angle: 0 }}>
        <g transform="rotate(180)">
          <Person color="#1cb0f6" scale={PERSON} swing={no} />
        </g>
      </Actor>
      <Bubble x={DRIVER_X - 6} y={90} lines={['Non !']} width={48} visible={no} />
      <Caption text="Le conducteur refuse de souffler" />
    </SceneFrame>
  );
}
