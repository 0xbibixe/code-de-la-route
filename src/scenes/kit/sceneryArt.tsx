import { useMemo, type ReactNode } from 'react';
import { Piece, type Art } from './elementArt';
import { shade } from './theme';

/**
 * Décor dessiné dans Figma (fichier « Permis Pocket — Décor ») : bâtiments, cône, passage à niveau.
 * Les éléments de taille variable (toit, barrière, voie) sont générés par les mêmes règles que dans Figma.
 * Chaînes statiques du dépôt, jamais de l'utilisateur.
 */
const INK = '#2B2F36';
const round = (n: number): number => Math.round(n * 100) / 100;

const CONE: Art = {
  cx: 7,
  cy: 7,
  svg:
    '<rect x="2.6" y="2.8" width="10" height="10" rx="2.4" fill="black" fill-opacity="0.16"/>' +
    `<rect x="2" y="2" width="10" height="10" rx="2.4" fill="${INK}"/>` +
    '<circle cx="7" cy="7" r="4.3" fill="#FF9600" stroke="#D97C00" stroke-width="0.8"/>' +
    '<circle cx="7" cy="7" r="3" fill="white"/><circle cx="7" cy="7" r="1.7" fill="#FF9600"/>' +
    '<circle cx="5.9" cy="5.9" r="0.7" fill="white" fill-opacity="0.55"/>',
};

const CROSS: Art = {
  cx: 16,
  cy: 16,
  svg:
    '<rect x="14.8" y="21" width="2.4" height="11" rx="1" fill="#AFAFAF"/>' +
    '<g transform="translate(17 17.5) rotate(45)"><rect x="-14" y="-3.4" width="28" height="7" rx="1.2" fill="black" fill-opacity="0.14"/></g>' +
    [45, -45].map((a) => `<g transform="translate(16 16) rotate(${a})"><rect x="-14.5" y="-3.6" width="29" height="7.2" rx="1.2" fill="#FF4B4B" stroke="#D33A3A" stroke-width="0.8"/><rect x="-13" y="-1.7" width="26" height="3.4" rx="0.6" fill="white"/></g>`).join('') +
    `<circle cx="16" cy="16" r="1.5" fill="${INK}"/><circle cx="15.6" cy="15.6" r="0.5" fill="white" fill-opacity="0.5"/>`,
};

const lampWell = (cx: number): string =>
  `<circle cx="${cx}" cy="11" r="6.8" fill="#1B1E23"/><path d="M${cx - 7.6} 9.6A7.6 7.6 0 0 1 ${cx + 7.6} 9.6" fill="none" stroke="#14161A" stroke-width="1.6" stroke-linecap="round"/>` +
  `<circle cx="${cx}" cy="11" r="5.5" fill="#3D4148"/><circle cx="${cx - 1.6}" cy="9.2" r="1.1" fill="white" fill-opacity="0.18"/>`;

/** Boîtier de feux de passage à niveau : deux alvéoles (les voyants rouges sont dessinés par la scène). */
const RAIL_LIGHTS: Art = {
  cx: 19,
  cy: 11,
  svg:
    '<rect x="2.8" y="3.4" width="34" height="18" rx="6.4" fill="black" fill-opacity="0.14"/>' +
    '<rect x="2" y="2" width="34" height="18" rx="6.4" fill="#2B2F36" stroke="#4A4F58" stroke-width="0.9"/>' +
    '<rect x="5" y="3.3" width="28" height="1.6" rx="0.8" fill="white" fill-opacity="0.12"/>' +
    lampWell(11) + lampWell(27) + '<rect x="17.4" y="8" width="3.2" height="6" rx="1" fill="#4A4F58"/>',
};

function buildingSvg(w: number, h: number, color: string): string {
  const mid = h / 2;
  let s = `<rect x="3" y="3" width="${w}" height="${h}" rx="4" fill="black" fill-opacity="0.12"/>`;
  s += `<rect x="0.75" y="0.75" width="${w - 1.5}" height="${h - 1.5}" rx="3.4" fill="${color}" stroke="${shade(color, 0.2)}" stroke-width="1.5"/>`;
  s += `<rect x="3" y="3" width="${w - 6}" height="${round(mid - 3.5)}" rx="2" fill="white" fill-opacity="0.2"/>`;
  s += `<rect x="3" y="${round(mid + 0.5)}" width="${w - 6}" height="${round(mid - 3.5)}" rx="2" fill="black" fill-opacity="0.06"/>`;
  if (h >= 24) {
    for (let x = 9; x < w - 6; x += 7) {
      s += `<path d="M${x} 5.5V${round(mid - 2.5)}M${x} ${round(mid + 3)}V${round(h - 5.5)}" fill="none" stroke="black" stroke-opacity="0.07"/>`;
    }
  }
  s += `<path d="M4 ${mid}H${w - 4}" fill="none" stroke="${shade(color, 0.18)}" stroke-width="2" stroke-linecap="round"/>`;
  if (w >= 60 && h >= 28) {
    s += `<rect x="${w - 22}" y="5.5" width="8" height="7" rx="1.5" fill="${shade(color, 0.3)}"/><rect x="${w - 21}" y="6.3" width="6" height="1.6" rx="0.8" fill="white" fill-opacity="0.3"/>`;
  }
  return s;
}

/** Barrière : bras blanc et rouge de longueur `length`, pivot en (6, 7). */
function barrierSvg(length: number): string {
  let s = `<rect x="6.5" y="5.4" width="${length}" height="4.8" rx="2.4" fill="black" fill-opacity="0.14"/>`;
  s += `<rect x="6" y="4.6" width="${length}" height="4.8" rx="2.4" fill="white" stroke="#D6D6D6" stroke-width="0.6"/>`;
  for (let a = 7; a < length; a += 14) {
    const b = Math.min(a + 7, length);
    s +=
      b >= length - 2.4
        ? `<path d="M${6 + a} 4.6H${6 + length - 2.4}A2.4 2.4 0 0 1 ${6 + length - 2.4} 9.4H${6 + a}Z" fill="#FF4B4B"/>`
        : `<rect x="${6 + a}" y="4.6" width="${b - a}" height="4.8" fill="#FF4B4B"/>`;
  }
  s += `<circle cx="6" cy="7" r="4.5" fill="${INK}"/><circle cx="6" cy="7" r="2.2" fill="#4F555E"/><circle cx="5.2" cy="6.2" r="0.8" fill="white" fill-opacity="0.45"/>`;
  return s;
}

/** Ballast, traverses en bois et deux rails (38 de large), hauteur `height`. */
function railwaySvg(height: number): string {
  let s = `<rect width="38" height="${height}" fill="#BDB5A8"/><rect width="3" height="${height}" fill="#A9A195"/><rect x="35" width="3" height="${height}" fill="#A9A195"/>`;
  for (let i = 0; i < height / 10; i += 1) {
    s += `<rect x="2" y="${i * 10 + 3}" width="34" height="3.4" rx="0.8" fill="#8A6D4B"/><rect x="2" y="${i * 10 + 3}" width="34" height="0.9" rx="0.4" fill="white" fill-opacity="0.16"/>`;
  }
  for (const x of [11, 27]) {
    s += `<path d="M${x} 0V${height}" fill="none" stroke="#6B7078" stroke-width="2.6"/><path d="M${x - 0.5} 0V${height}" fill="none" stroke="#9AA0A8" stroke-width="0.8"/>`;
  }
  return s;
}

function Html({ html, transform }: { html: string; transform?: string }): ReactNode {
  return <g transform={transform} dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Cône de signalisation vu de dessus (≈ 10 x 10), centré sur l'origine. */
export const TrafficConeArt = (): ReactNode => <Piece art={CONE} />;
/** Croix de Saint-André (≈ 29 x 29 + piquet), centrée sur le croisement des planches. */
export const SaintAndrewCrossArt = (): ReactNode => <Piece art={CROSS} />;
/** Boîtier de feux de PN (34 x 18), centré sur l'origine. */
export const RailLightsArt = (): ReactNode => <Piece art={RAIL_LIGHTS} />;

/** Toit vu de dessus : `width` x `height` à partir de (x, y), ombre portée de 3 unités comprise. */
export function BuildingArt({ x, y, width, height, color }: { x: number; y: number; width: number; height: number; color: string }): ReactNode {
  const html = useMemo(() => buildingSvg(width, height, color), [width, height, color]);
  return <Html html={html} transform={`translate(${x} ${y})`} />;
}

/** Bras de barrière : pivot à l'origine, orienté vers +x, longueur `length`. */
export function BarrierArmArt({ length }: { length: number }): ReactNode {
  const html = useMemo(() => barrierSvg(length), [length]);
  return <Html html={html} transform="translate(-6 -7)" />;
}

/** Voie ferrée nord-sud centrée sur `x`, 38 de large. */
export function RailwayArt({ x, height = 240 }: { x: number; height?: number }): ReactNode {
  const html = useMemo(() => railwaySvg(height), [height]);
  return <Html html={html} transform={`translate(${x - 19} 0)`} />;
}
