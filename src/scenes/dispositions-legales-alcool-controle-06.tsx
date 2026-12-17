import type { ReactNode } from 'react';
import { Actor, at, blink, drive, fade, laneCoord, par, polyline, Road, SceneFrame, seq, set, Tree, useTimeline, useValue, Vehicle, wait } from './kit';
import { BeaconGlow, Caption, NightOverlay, Officer, Person, Tag, useAmbient } from './dispositions-legales/shared';
import type { SceneProps } from './types';

const TITLE = "Contrôle d'alcoolémie à 0,6 g/l";
const DESC = "Vue de dessus d'un contrôle routier de nuit : un gendarme tend un éthylomètre à un conducteur sorti de sa voiture ; l'écran affiche 0,6.";

const CAR_Y = laneCoord('E');
const PEOPLE_Y = 108;
const DRIVER_X = 200;
const OFFICER_X = 250;
const PERSON = 1.9;
const HAND = { x: OFFICER_X - 16.5, y: PEOPLE_Y - 2.5 };
const TOTAL_MS = 7600;
const BLOW_START = 1000;
const PUFF_STEP = 640;

const deviceIn = polyline([[HAND.x, HAND.y], [DRIVER_X + 15, PEOPLE_Y - 0.5]]);
const deviceHome = polyline([[HAND.x, HAND.y], [HAND.x, HAND.y]]);
const puffPath = polyline([[DRIVER_X + 9, PEOPLE_Y], [DRIVER_X + 18, PEOPLE_Y]]);

const PUFFS = [0, 1, 2, 3, 4].map((k) =>
  at(BLOW_START + k * PUFF_STEP, par(drive(`puff${k}`, puffPath, 700, 'linear'), seq(fade(`puff${k}`, 1, 150), wait(350), fade(`puff${k}`, 0, 200)))),
);

const STEPS = [
  at(0, blink('police', 'beacon', TOTAL_MS)),
  at(400, drive('device', deviceIn, 600, 'easeOut')),
  ...PUFFS,
  at(4800, set('reading', true)),
  at(TOTAL_MS, wait(0)),
] as const;

function Device(): ReactNode {
  return (
    <g data-testid="ethylometer">
      <rect x={-5} y={-3} width={10} height={6} rx={1.6} fill="#2b2f36" stroke="#afafaf" strokeWidth={0.8} />
      <rect x={-3.4} y={-1.7} width={4} height={3.4} rx={0.6} fill="#58cc02" />
      <rect x={4} y={-1.1} width={4} height={2.2} rx={1} fill="#e5e5e5" />
    </g>
  );
}

/** Night checkpoint: the driver blows, then the screen reads 0.6 g/l. */
export default function DispositionsLegalesAlcoolControle06({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const reading = useValue(tl, 'reading', false);
  const glow = useAmbient(playing);
  return (
    <SceneFrame title={TITLE} desc={DESC} timeline={tl} background="#7da35a">
      <Tree x={40} y={200} />
      <Tree x={300} y={196} size={0.9} />
      <Tree x={110} y={50} size={0.9} />
      <Road layout="straight" />
      <NightOverlay />
      <BeaconGlow x={96} y={CAR_Y} active={glow} />
      <Actor id="police" initial={{ x: 96, y: CAR_Y, angle: 0 }}>
        <Vehicle kind="car" color="#2b4a8a" signals={{ beacon: false }} />
      </Actor>
      <Actor id="grey" initial={{ x: 212, y: CAR_Y, angle: 0 }}>
        <Vehicle kind="car" color="#9aa1ab" />
      </Actor>
      <Actor id="driver" initial={{ x: DRIVER_X, y: PEOPLE_Y, angle: 0 }}>
        <Person color="#1cb0f6" scale={PERSON} />
      </Actor>
      <Actor id="officer" initial={{ x: OFFICER_X, y: PEOPLE_Y, angle: 180 }}>
        <Officer size={PERSON} />
      </Actor>
      {[0, 1, 2, 3, 4].map((k) => (
        <Actor key={k} id={`puff${k}`} initial={{ x: DRIVER_X + 9, y: PEOPLE_Y, angle: 0 }} initialOpacity={0}>
          <circle r={2.6} fill="#e6f3ff" opacity={0.9} />
        </Actor>
      ))}
      <Actor id="device" initial={{ ...deviceHome.points[0]!, angle: 0 }}>
        <Device />
      </Actor>
      <Tag x={226} y={52} lines={['0,6 g/l']} fontSize={26} fill="#2b2f36" stroke="#58cc02" textColor="#58cc02" minWidth={130} visible={reading} />
      <Caption text="Conducteur ordinaire, permis de 5 ans" />
    </SceneFrame>
  );
}
