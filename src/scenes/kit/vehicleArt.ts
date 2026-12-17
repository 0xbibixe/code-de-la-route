import type { VehicleKind } from './vehicleSpecs';

/**
 * Corps de véhicules dessinés dans Figma (fichier « Permis Pocket — Scènes », page « Véhicules »),
 * exportés en SVG. Chaque entrée est le contenu d'un cadre de (L + 6) x (W + 6) : le véhicule est
 * centré, avec 3 unités de marge pour l'ombre et les roues.
 * Couleurs de carrosserie paramétrables : #FF00FF (teinte), #E000E0 (toit, -12 %), #C000C0 (contour, -25 %).
 */
export interface VehicleArt {
  readonly width: number;
  readonly height: number;
  readonly svg: string;
}

/** Roue vue de dessus : pneu + bande de roulement ; `treadDy` place la bande côté extérieur. */
const wheel = (x: number, y: number, width: number, treadDy: number): string =>
  `<rect x="${x}" y="${y}" width="${width}" height="3" rx="1.2" fill="#2B2F36"/>` +
  `<rect x="${x + 1}" y="${y + treadDy}" width="${width - 2}" height="1" rx="0.5" fill="#4F555E"/>`;
const wheelPair = (x: number, top: number, bottom: number, width: number): string =>
  wheel(x, top, width, 0.8) + wheel(x, bottom, width, 1.2);

const SHADOW = (x: number, y: number, w: number, h: number, rx: number): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="black" fill-opacity="0.16"/>`;
const GLASS = '#D4EFFC';
const SHEEN = (d: string): string => `<path d="${d}" fill="white" fill-opacity="0.55"/>`;
const HI = (x: number, y: number, w: number, h: number, o: number): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="white" fill-opacity="${o}"/>`;
const MIRROR = (x: number, top: number, bottom: number, w = 2.8, h = 2): string =>
  `<rect x="${x}" y="${top}" width="${w}" height="${h}" rx="1" fill="#C000C0"/><rect x="${x}" y="${bottom}" width="${w}" height="${h}" rx="1" fill="#C000C0"/>`;
const BODY = (d: string, stroke = '#C000C0'): string =>
  `<path d="${d}" fill="#FF00FF" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" stroke="${stroke}"/>`;

const CAR =
  SHADOW(3.6, 4.2, 35.6, 18, 6.84) +
  wheelPair(7, 1.7, 19.3, 6.4) + wheelPair(28.6, 1.7, 19.3, 6.4) +
  BODY('M7 3H29C35 3 39 5.5 39 9V15C39 18.5 35 21 29 21H7C4 21 3 18.5 3 15V9C3 5.5 4 3 7 3Z') +
  '<path d="M30 4.4H31C34 4.4 36.6 6.4 37 9V15C36.6 17.6 34 19.6 31 19.6H30V4.4Z" fill="white" fill-opacity="0.16"/>' +
  MIRROR(26, 1.7, 20.3) +
  '<rect x="11" y="5.2" width="15.5" height="13.6" rx="4.5" fill="#E000E0"/>' +
  `<path d="M26 5.3L31.5 6.7V17.3L26 18.7V5.3Z" fill="${GLASS}"/>` + SHEEN('M27.4 6.8L30.2 7.5V9.8L27.4 9.2V6.8Z') +
  `<path d="M11 6.1L7.2 7.3V16.7L11 17.9V6.1Z" fill="${GLASS}"/>` +
  HI(13, 7.6, 10, 2, 0.18) + HI(13, 14.4, 10, 2, 0.1);

const VAN =
  SHADOW(3.6, 4.2, 41.6, 20, 7.6) +
  wheelPair(9, 1.7, 21.3, 6.4) + wheelPair(33.4, 1.7, 21.3, 6.4) +
  BODY('M7 3H35C41 3 45 6 45 9.5V16.5C45 20 41 23 35 23H7C4 23 3 21 3 18V8C3 5 4 3 7 3Z') +
  '<rect x="4.5" y="4.6" width="26" height="16.8" rx="2.5" fill="#E000E0"/>' +
  [11, 17.5, 24].map((x) => `<rect x="${x}" y="4.6" width="0.9" height="16.8" rx="0.4" fill="#C000C0" fill-opacity="0.6"/>`).join('') +
  HI(6, 6, 22, 2.2, 0.16) + MIRROR(32.6, 1.7, 22.3) +
  `<path d="M33 5L40 7V19L33 21V5Z" fill="${GLASS}"/>` + SHEEN('M34.5 6.6L38 7.6V10.6L34.5 9.6V6.6Z') +
  '<path d="M41.5 6C43 6.5 44 8 44 10V16C44 18 43 19.5 41.5 20V6Z" fill="white" fill-opacity="0.14"/>';

const TRUCK =
  SHADOW(3.6, 4.2, 65.6, 21, 7.98) +
  wheelPair(11.8, 1.7, 22.3, 6.4) + wheelPair(20.8, 1.7, 22.3, 6.4) + wheelPair(52.6, 1.7, 22.3, 6.4) +
  '<rect x="3" y="3.5" width="47" height="20" rx="2.5" fill="#E5E5E5" stroke-width="0.9" stroke="#AFAFAF"/>' +
  '<rect x="5" y="5.5" width="43" height="16" rx="1.5" fill="white" fill-opacity="0.85"/>' +
  [12, 21, 30, 39].map((x) => `<rect x="${x}" y="5.5" width="0.9" height="16" rx="0.4" fill="#AFAFAF" fill-opacity="0.7"/>`).join('') +
  '<rect x="3" y="3.5" width="2" height="20" rx="1" fill="#AFAFAF" fill-opacity="0.5"/>' +
  '<rect x="49" y="10.5" width="5" height="6" rx="1.5" fill="#2B2F36"/>' +
  BODY('M53 3H63C67 3 69 5.5 69 8.5V18.5C69 21.5 67 24 63 24H53V3Z') +
  '<path d="M62 4.5H64C66.5 4.5 67.5 6.5 67.5 8.5V18.5C67.5 20.5 66.5 22.5 64 22.5H62V4.5Z" fill="white" fill-opacity="0.16"/>' +
  '<rect x="54.5" y="5.1" width="6" height="16.8" rx="2" fill="#E000E0"/>' +
  `<path d="M60.6 5.1L65.4 6.5V20.5L60.6 21.9V5.1Z" fill="${GLASS}"/>` + SHEEN('M62 6.9L64.2 7.6V10.5L62 9.9V6.9Z') +
  MIRROR(60, 1.3, 23.5, 2.6, 2.2);

const BUS =
  SHADOW(3.6, 4.2, 71.6, 22, 8.36) +
  wheelPair(13.9, 1.7, 23.3, 7) + wheelPair(57.1, 1.7, 23.3, 7) +
  BODY('M8 3H70C73 3 75 6 75 9V19C75 22 73 25 70 25H8C5 25 3 22 3 19V9C3 6 5 3 8 3Z') +
  '<rect x="7" y="5" width="57" height="18" rx="3" fill="#E000E0"/>' +
  [11, 23, 35, 47].map((x) => `<rect x="${x}" y="10" width="8" height="8" rx="2" fill="#C000C0" fill-opacity="0.7"/>` + HI(x + 1, 11, 6, 2, 0.25)).join('') +
  HI(9, 6, 56, 1.6, 0.16) +
  `<path d="M65 4.8L72.5 6.6V21.4L65 23.2V4.8Z" fill="${GLASS}"/>` + SHEEN('M67 6.4L70.6 7.3V11L67 10V6.4Z') +
  MIRROR(64, 0.8, 24.8, 2.8, 2.4) +
  '<rect x="4" y="8" width="1.6" height="12" rx="0.8" fill="#2B2F36" fill-opacity="0.45"/>';

const AMBULANCE =
  SHADOW(3.6, 4.2, 43.6, 20, 7.6) +
  wheelPair(9.5, 1.7, 21.3, 6.4) + wheelPair(35, 1.7, 21.3, 6.4) +
  BODY('M7 3H37C43 3 47 6 47 9.5V16.5C47 20 43 23 37 23H7C4 23 3 21 3 18V8C3 5 4 3 7 3Z', '#AFAFAF') +
  '<rect x="3.5" y="11.3" width="31" height="3.4" fill="#FF4B4B"/>' +
  '<rect x="5.5" y="4.6" width="26" height="16.8" rx="2.5" fill="#E000E0" fill-opacity="0.35"/>' +
  '<circle cx="18.5" cy="14" r="6.5" fill="#FF4B4B"/>' +
  '<path d="M11 12H16V7H20V12H25V16H20V21H16V16H11V12Z" fill="white"/>' +
  '<rect x="24" y="5.6" width="6" height="14.8" rx="2.5" fill="#2B2F36" fill-opacity="0.85"/>' + HI(25, 6.4, 1.6, 13.2, 0.2) +
  MIRROR(34.4, 1.7, 22.3) +
  `<path d="M35 5L42 7V19L35 21V5Z" fill="${GLASS}"/>` + SHEEN('M36.4 6.6L40 7.6V10.6L36.4 9.6V6.6Z') +
  '<rect x="3.6" y="4" width="1.6" height="2" rx="0.8" fill="#FF4B4B"/><rect x="3.6" y="20" width="1.6" height="2" rx="0.8" fill="#FF4B4B"/>';

const TRAM =
  SHADOW(3.6, 4.2, 83.6, 22, 8.36) +
  '<rect x="3" y="3" width="41" height="22" rx="6" fill="#FF00FF" stroke-width="0.9" stroke="#C000C0"/>' +
  '<rect x="46" y="3" width="41" height="22" rx="6" fill="#FF00FF" stroke-width="0.9" stroke="#C000C0"/>' +
  '<rect x="42" y="8" width="6" height="12" rx="2" fill="#2B2F36" fill-opacity="0.85"/>' + HI(42, 8, 6, 1.4, 0.2) +
  '<rect x="6" y="5.4" width="78" height="17.2" rx="3.5" fill="#E000E0"/>' +
  '<rect x="3" y="12.5" width="84" height="3" fill="#1CB0F6"/>' +
  [9, 21, 32, 50, 61].map((x) => `<rect x="${x}" y="9" width="8" height="10" rx="2" fill="#C000C0" fill-opacity="0.55"/>`).join('') +
  HI(7, 6, 76, 1.4, 0.18) +
  `<path d="M78 4.6L85.4 6.4V21.6L78 23.4V4.6Z" fill="${GLASS}"/>` + SHEEN('M80 6.2L83.4 7V10.8L80 9.8V6.2Z') +
  `<path d="M12 4.6L4.6 6.4V21.6L12 23.4V4.6Z" fill="${GLASS}" fill-opacity="0.7"/>` +
  '<path d="M35 9L43 14L35 19" fill="none" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke="#2B2F36"/>' +
  '<rect x="44" y="13" width="2" height="2" rx="1" fill="#2B2F36"/>';

const TRACTOR =
  SHADOW(3.6, 4.2, 33.6, 21, 7.98) +
  '<rect x="5.7" y="3" width="9.4" height="5" rx="2.4" fill="#2B2F36"/><rect x="5.7" y="19" width="9.4" height="5" rx="2.4" fill="#2B2F36"/>' +
  [7, 9, 11, 13, 14.6].map((x) => `<rect x="${x}" y="3" width="0.7" height="5" rx="0.3" fill="#4F555E"/><rect x="${x}" y="19" width="0.7" height="5" rx="0.3" fill="#4F555E"/>`).join('') +
  '<rect x="26.8" y="5.3" width="5.8" height="3.4" rx="1.6" fill="#2B2F36"/><rect x="26.8" y="18.3" width="5.8" height="3.4" rx="1.6" fill="#2B2F36"/>' +
  BODY('M11 6.5H25C32 6.5 37 9 37 11V16C37 18 32 20.5 25 20.5H11V6.5Z') +
  '<path d="M25 8C31 8 34.5 9.9 35 11.5V15.5C34.5 17.1 31 19 25 19V8Z" fill="white" fill-opacity="0.16"/>' +
  `<rect x="9" y="7.9" width="11.5" height="11.2" rx="2.6" fill="${GLASS}" stroke-width="0.9" stroke="#C000C0"/>` +
  '<rect x="10" y="8.9" width="9.5" height="9.2" rx="2" fill="#E000E0"/>' + HI(11, 9.9, 5, 2, 0.35) +
  '<circle cx="23.4" cy="9.9" r="1" fill="#2B2F36"/>' +
  '<rect x="3" y="4.5" width="4" height="2.2" rx="1" fill="#C000C0"/><rect x="3" y="20.3" width="4" height="2.2" rx="1" fill="#C000C0"/>';

const RIDER = (x: number, helmet: string): string =>
  `<ellipse cx="${x}" cy="7" rx="3" ry="4.2" fill="#2B2F36"/>` +
  `<rect x="${x - 1}" y="2.6" width="5" height="1.6" rx="0.8" fill="#2B2F36"/><rect x="${x - 1}" y="9.8" width="5" height="1.6" rx="0.8" fill="#2B2F36"/>` +
  `<circle cx="${x + 1.2}" cy="7" r="2.6" fill="${helmet}"/><ellipse cx="${x + 2.4}" cy="7" rx="1.2" ry="1.5" fill="#2B2F36" fill-opacity="0.5"/>` +
  `<circle cx="${x + 0.4}" cy="6.2" r="0.9" fill="white" fill-opacity="0.5"/>`;

const MOTO =
  '<rect x="3.5" y="3.4" width="22" height="8" rx="3.6" fill="black" fill-opacity="0.12"/>' +
  '<rect x="3" y="5.7" width="4.2" height="2.6" rx="1" fill="#2B2F36"/><rect x="20.8" y="5.7" width="4.2" height="2.6" rx="1" fill="#2B2F36"/>' +
  '<rect x="6" y="4" width="13" height="6" rx="2.8" fill="#FF00FF" stroke-width="0.9" stroke="#C000C0"/>' + HI(8, 5, 7, 1.2, 0.3) +
  '<rect x="18" y="5.5" width="3" height="3" rx="1.2" fill="#C000C0"/>' +
  '<rect x="19.6" y="3" width="1.6" height="8" rx="0.8" fill="#2B2F36"/><rect x="20.4" y="2.6" width="1.2" height="1.4" rx="0.6" fill="#2B2F36"/><rect x="20.4" y="10" width="1.2" height="1.4" rx="0.6" fill="#2B2F36"/>' +
  RIDER(13, 'white');

const SCOOTER =
  '<rect x="3.5" y="3.4" width="20" height="8" rx="3.6" fill="black" fill-opacity="0.12"/>' +
  '<rect x="3" y="5.7" width="3.8" height="2.6" rx="1" fill="#2B2F36"/><rect x="19.2" y="5.7" width="3.8" height="2.6" rx="1" fill="#2B2F36"/>' +
  '<rect x="6" y="3.8" width="11" height="6.4" rx="3" fill="#FF00FF" stroke-width="0.9" stroke="#C000C0"/>' + HI(8, 4.8, 6, 1.2, 0.3) +
  '<rect x="14.5" y="5" width="6" height="4" rx="2" fill="#E000E0"/>' +
  '<rect x="18" y="3" width="1.6" height="8" rx="0.8" fill="#2B2F36"/>' +
  RIDER(11.5, 'white');

const BIKE =
  '<rect x="3.5" y="3.5" width="20" height="7" rx="3.2" fill="black" fill-opacity="0.1"/>' +
  '<rect x="3" y="5.8" width="3.6" height="1.4" rx="0.7" fill="#2B2F36"/><rect x="19.4" y="5.8" width="3.6" height="1.4" rx="0.7" fill="#2B2F36"/>' +
  '<rect x="5" y="5.8" width="16" height="1.4" rx="0.7" fill="#FF00FF"/><rect x="10" y="5.5" width="8" height="2" rx="1" fill="#C000C0"/>' +
  '<rect x="18" y="3" width="1.4" height="7" rx="0.7" fill="#2B2F36"/><rect x="4.5" y="4.9" width="3" height="3.2" rx="1" fill="#2B2F36" fill-opacity="0.8"/>' +
  '<ellipse cx="12.5" cy="6.5" rx="3" ry="4" fill="#2B2F36"/><circle cx="13.8" cy="6.5" r="2.5" fill="#FFC800"/><circle cx="13" cy="5.7" r="0.8" fill="white" fill-opacity="0.5"/>' +
  '<rect x="13" y="2.1" width="5.5" height="1.4" rx="0.7" fill="#2B2F36"/><rect x="13" y="9.5" width="5.5" height="1.4" rx="0.7" fill="#2B2F36"/>';

/** Voiture de train (automotrice) vue de dessus, cap à l'est : toit, climatisations, pantographe, cabines vitrées aux deux bouts. */
const TRAIN =
  SHADOW(3.6, 4.2, 84, 22, 8) +
  '<rect x="10" y="1.8" width="14" height="3" rx="1.2" fill="#2B2F36"/><rect x="66" y="1.8" width="14" height="3" rx="1.2" fill="#2B2F36"/>' +
  '<rect x="10" y="23.2" width="14" height="3" rx="1.2" fill="#2B2F36"/><rect x="66" y="23.2" width="14" height="3" rx="1.2" fill="#2B2F36"/>' +
  '<rect x="3" y="3" width="84" height="22" rx="7.5" fill="#FF00FF" stroke-width="0.9" stroke="#C000C0"/>' +
  '<rect x="14" y="5.6" width="62" height="16.8" rx="4.2" fill="#E000E0"/>' +
  [29, 45, 61].map((x) => `<rect x="${x}" y="5.6" width="0.9" height="16.8" fill="#C000C0" fill-opacity="0.55"/>`).join('') +
  '<rect x="18" y="11.2" width="9" height="5.6" rx="1.5" fill="white" fill-opacity="0.24"/><rect x="63" y="11.2" width="9" height="5.6" rx="1.5" fill="white" fill-opacity="0.24"/>' +
  [34, 50].map((x) => `<rect x="${x}" y="9.6" width="7" height="8.8" rx="1.2" fill="none" stroke-width="1" stroke="#2B2F36"/><path d="M${x} 9.6L${x + 7} 18.4M${x + 7} 9.6L${x} 18.4" fill="none" stroke-width="0.7" stroke="#2B2F36"/>`).join('') +
  HI(16, 6.6, 58, 1.5, 0.2) +
  `<path d="M78 5.2L84.4 7.8V20.2L78 22.8V5.2Z" fill="${GLASS}"/>` + SHEEN('M79.4 6.8L82.8 8.2V11L79.4 10.2V6.8Z') +
  `<path d="M12 5.2L5.6 7.8V20.2L12 22.8V5.2Z" fill="${GLASS}" fill-opacity="0.85"/>` +
  '<rect x="84.8" y="8.6" width="1.6" height="10.8" rx="0.8" fill="white" fill-opacity="0.5"/>' +
  '<circle cx="85.4" cy="6.4" r="1.2" fill="#FFC800"/><circle cx="85.4" cy="21.6" r="1.2" fill="#FFC800"/>' +
  '<circle cx="4.6" cy="6.4" r="1.1" fill="#FF4B4B"/><circle cx="4.6" cy="21.6" r="1.1" fill="#FF4B4B"/>';

export const VEHICLE_ART: Readonly<Record<VehicleKind, VehicleArt>> = {
  car: { width: 42, height: 24, svg: CAR },
  van: { width: 48, height: 26, svg: VAN },
  truck: { width: 72, height: 27, svg: TRUCK },
  bus: { width: 78, height: 28, svg: BUS },
  ambulance: { width: 50, height: 26, svg: AMBULANCE },
  tram: { width: 90, height: 28, svg: TRAM },
  train: { width: 90, height: 28, svg: TRAIN },
  tractor: { width: 40, height: 27, svg: TRACTOR },
  moto: { width: 28, height: 14, svg: MOTO },
  scooter: { width: 26, height: 14, svg: SCOOTER },
  bike: { width: 26, height: 13, svg: BIKE },
};
