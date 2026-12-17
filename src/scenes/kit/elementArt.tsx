import { useMemo, type ReactNode } from 'react';
import { shade } from './theme';

/**
 * Éléments graphiques réutilisables dessinés dans Figma (fichier « Permis Pocket — Scènes »,
 * page « Éléments »), exportés en SVG. Chaque cadre est centré sur son origine `(cx, cy)` ;
 * les couleurs paramétrables (#FF00FF, #E000E0, #C000C0) sont remplacées à l'affichage.
 * Les chaînes viennent du dépôt, jamais de l'utilisateur.
 */
export interface Art {
  readonly cx: number;
  readonly cy: number;
  readonly svg: string;
}

const TREE: Art = {
  cx: 14,
  cy: 14,
  svg:
    '<circle cx="16" cy="17.5" r="11.5" fill="#6FA83F" fill-opacity="0.5"/>' +
    '<circle cx="14" cy="14" r="10" fill="#3FA34D" stroke-width="0.8" stroke="#2F8A3E"/>' +
    '<circle cx="9.5" cy="11" r="6" fill="#4FBF5C"/><circle cx="19" cy="9.5" r="4.6" fill="#46B455"/>' +
    '<circle cx="18" cy="18" r="5" fill="#35913F"/><circle cx="10" cy="19" r="4.2" fill="#3A9A45"/>' +
    '<circle cx="8.5" cy="9" r="2.4" fill="white" fill-opacity="0.22"/><circle cx="19.5" cy="8.2" r="1.4" fill="white" fill-opacity="0.18"/>',
};

const lampWell = (cx: number, cy: number, r: number): string => {
  const hood = `M${cx - r - 1.2} ${cy - 1.6} A${r + 1.2} ${r + 1.2} 0 0 1 ${cx + r + 1.2} ${cy - 1.6}`;
  return `<circle cx="${cx}" cy="${cy}" r="${r + 1.2}" fill="#1B1E23"/><path d="${hood}" fill="none" stroke-width="1.6" stroke-linecap="round" stroke="#14161A"/>`;
};
const HOUSING = (x: number, y: number, w: number, h: number, r: number): string =>
  `<rect x="${x + 1}" y="${y + 1.5}" width="${w}" height="${h}" rx="${r}" fill="black" fill-opacity="0.14"/>` +
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#2B2F36" stroke="#4A4F58" stroke-width="0.9"/>` +
  `<rect x="${x + 1.3}" y="${y + 1.3}" width="2" height="${h - 2.6}" rx="1" fill="white" fill-opacity="0.12"/>`;

/** Feu véhicule : boîtier + trois alvéoles éteintes avec visières (cadre 25 x 46, centre du boîtier). */
const LIGHT_VEHICLE: Art = {
  cx: 12.5,
  cy: 23,
  svg:
    HOUSING(6, 6, 13, 34, 4.5) +
    [13, 23, 33].map((y) => lampWell(12.5, y, 4) + `<circle cx="12.5" cy="${y}" r="4" fill="#3D4148"/><circle cx="11.3" cy="${y - 1.3}" r="1" fill="white" fill-opacity="0.18"/>`).join(''),
};

/** Feu piéton : boîtier + deux alvéoles (cadre 28 x 42). Les voyants sont dessinés par le kit. */
const LIGHT_PED: Art = {
  cx: 14,
  cy: 21,
  svg: HOUSING(6, 6, 16, 30, 5) + lampWell(14, 14, 4.8) + lampWell(14, 28, 4.8),
};

/** Piéton vu de dessus (échelle 1, cap à l'est) : épaules, bras, tête. Teinte = vêtement. */
const PEDESTRIAN: Art = {
  cx: 10,
  cy: 10,
  svg:
    '<ellipse cx="10.6" cy="11.2" rx="4" ry="6.6" fill="black" fill-opacity="0.14"/>' +
    '<ellipse cx="10.3" cy="4.2" rx="2.2" ry="1.5" fill="#E000E0" stroke-width="0.7" stroke="#C000C0"/>' +
    '<ellipse cx="10.3" cy="15.8" rx="2.2" ry="1.5" fill="#E000E0" stroke-width="0.7" stroke="#C000C0"/>' +
    '<circle cx="11.4" cy="3.4" r="1.1" fill="#E8B58A"/><circle cx="11.4" cy="16.6" r="1.1" fill="#E8B58A"/>' +
    '<ellipse cx="10" cy="10" rx="3.4" ry="6" fill="#FF00FF" stroke-width="0.9" stroke="#C000C0"/>' +
    '<ellipse cx="9.2" cy="10" rx="1.6" ry="4.2" fill="white" fill-opacity="0.16"/>' +
    '<circle cx="11.2" cy="10" r="3.2" fill="#7A4B2A" stroke-width="0.8" stroke="#5A3519"/>' +
    '<circle cx="10.6" cy="10" r="2.2" fill="#8F5C37"/><circle cx="12.2" cy="8.9" r="0.8" fill="white" fill-opacity="0.2"/>',
};

/** Triangle de présignalisation, sommet vers le haut (cadre 28 x 26, centre du triangle). */
const TRIANGLE: Art = {
  cx: 14,
  cy: 13,
  svg:
    '<path d="M14.6 5.6L24.2 21.4H5L14.6 5.6Z" fill="black" fill-opacity="0.14"/>' +
    '<path d="M14 4L23.6 20.2H4.4L14 4Z" fill="#FF4B4B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke="#D33A3A"/>' +
    '<path d="M14 9L19.4 18H8.6L14 9Z" fill="white"/>',
};

function tint(svg: string, color: string | undefined): string {
  if (!color) return svg;
  return svg
    .replaceAll('#FF00FF', color)
    .replaceAll('#E000E0', shade(color, 0.12))
    .replaceAll('#C000C0', shade(color, 0.25));
}

export function Piece({ art, color }: { art: Art; color?: string }): ReactNode {
  const html = useMemo(() => tint(art.svg, color), [art.svg, color]);
  return <g transform={`translate(${-art.cx} ${-art.cy})`} dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Houppier d'arbre (≈ 22 unités de diamètre), centré sur l'origine. */
export const TreeArt = (): ReactNode => <Piece art={TREE} />;
/** Boîtier de feu tricolore (13 x 34), centré sur l'origine. */
export const TrafficLightHousing = ({ kind }: { kind: 'vehicle' | 'pedestrian' }): ReactNode => (
  <Piece art={kind === 'vehicle' ? LIGHT_VEHICLE : LIGHT_PED} />
);
/** Corps de piéton à l'échelle 1 (à agrandir avec un `scale`), cap à l'est. */
export const PedestrianBody = ({ color }: { color: string }): ReactNode => <Piece art={PEDESTRIAN} color={color} />;
/** Triangle de panne (≈ 19 x 16), sommet au nord ; tourner avec `rotate`. */
export const WarningTriangleArt = (): ReactNode => <Piece art={TRIANGLE} />;
