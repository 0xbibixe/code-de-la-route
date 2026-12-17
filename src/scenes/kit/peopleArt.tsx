import type { ReactNode } from 'react';
import { Piece, type Art } from './elementArt';

/**
 * Personnages et signaux lumineux dessinés dans Figma (fichier « Permis Pocket — Décor »),
 * mêmes conventions que `elementArt.tsx` : cadre centré sur `(cx, cy)`, teintes #FF00FF / #E000E0 / #C000C0
 * remplacées à l'affichage. Chaînes statiques du dépôt, jamais de l'utilisateur.
 */
const INK = '#2B2F36';

/** Cheval et cavalier vus de dessus, cap à l'est (échelle 1, cadre 50 x 20, centre = selle). */
const HORSE: Art = {
  cx: 24,
  cy: 10,
  svg:
    '<ellipse cx="26" cy="11.8" rx="14.5" ry="6.6" fill="black" fill-opacity="0.14"/>' +
    '<path d="M12 10C7.5 9.4 4.6 12.4 2.6 18" fill="none" stroke="#C000C0" stroke-width="2.6" stroke-linecap="round"/>' +
    '<path d="M12 10C8.6 11.4 6.6 13.6 6 17" fill="none" stroke="#C000C0" stroke-opacity="0.7" stroke-width="1.4" stroke-linecap="round"/>' +
    '<ellipse cx="24" cy="10" rx="13" ry="5.8" fill="#FF00FF" stroke="#C000C0" stroke-width="0.9"/>' +
    '<ellipse cx="19" cy="8" rx="6.2" ry="2" fill="white" fill-opacity="0.14"/>' +
    '<rect x="31" y="7.2" width="9.5" height="5.6" rx="2.8" fill="#FF00FF" stroke="#C000C0" stroke-width="0.9"/>' +
    `<path d="M32 10H39.5" fill="none" stroke="${INK}" stroke-opacity="0.55" stroke-width="1.6" stroke-linecap="round"/>` +
    '<ellipse cx="43" cy="10" rx="4.8" ry="2.6" fill="#E000E0" stroke="#C000C0" stroke-width="0.9"/>' +
    '<ellipse cx="46.4" cy="10" rx="1.8" ry="1.6" fill="#C000C0"/>' +
    '<circle cx="40.2" cy="7.2" r="1" fill="#C000C0"/><circle cx="40.2" cy="12.8" r="1" fill="#C000C0"/>' +
    '<ellipse cx="23" cy="10" rx="4.2" ry="5.2" fill="#1CB0F6" stroke="#1899D6" stroke-width="0.8"/>' +
    '<path d="M25 6.4L31 8.4M25 13.6L31 11.6" fill="none" stroke="#FF4B4B" stroke-width="1.8" stroke-linecap="round"/>' +
    '<ellipse cx="23.2" cy="10" rx="3" ry="5.4" fill="#FF4B4B" stroke="#D33A3A" stroke-width="0.8"/>' +
    '<circle cx="23.4" cy="10" r="3" fill="#3A3F48"/><circle cx="22.6" cy="9" r="1" fill="white" fill-opacity="0.35"/>',
};

/** Agent de la circulation, bras tendus (cadre 68 x 30, centre = torse). */
const AGENT: Art = {
  cx: 34,
  cy: 15,
  svg:
    '<ellipse cx="34" cy="16.5" rx="30" ry="11" fill="black" fill-opacity="0.12"/>' +
    '<path d="M25 15H7M43 15H61" fill="none" stroke="#2F5FB3" stroke-width="5.6" stroke-linecap="round"/>' +
    '<path d="M17 15H13M51 15H55" fill="none" stroke="white" stroke-width="5.8"/>' +
    '<path d="M17 12.1V17.9M51 12.1V17.9" fill="none" stroke="#C9CED6" stroke-width="0.6"/>' +
    '<circle cx="6" cy="15" r="3.5" fill="white" stroke="#C9CED6" stroke-width="0.8"/><circle cx="62" cy="15" r="3.5" fill="white" stroke="#C9CED6" stroke-width="0.8"/>' +
    '<ellipse cx="34" cy="15" rx="11" ry="6.6" fill="#2F5FB3" stroke="#244A8C" stroke-width="1.2"/>' +
    '<ellipse cx="31" cy="12.6" rx="6" ry="1.8" fill="white" fill-opacity="0.16"/>' +
    '<path d="M27.6 18.4H40.4" fill="none" stroke="white" stroke-opacity="0.8" stroke-linecap="round"/>' +
    '<circle cx="34" cy="15" r="5.4" fill="#244A8C"/><circle cx="34" cy="14.8" r="4.4" fill="#2F5FB3"/>' +
    '<path d="M29.6 14.8A4.4 4.4 0 0 1 38.4 14.8" fill="none" stroke="white" stroke-width="1.2"/>' +
    '<rect x="32.6" y="17.6" width="2.8" height="3.4" rx="1.2" fill="#1B2F5C"/><circle cx="34" cy="14.6" r="1.1" fill="#FFC800"/>',
};

/** Gilet jaune haute visibilité à bandes réfléchissantes (cadre 12 x 12). */
const VEST: Art = {
  cx: 6,
  cy: 6,
  svg:
    '<path d="M2.4 2.2L4.8 1.6L6.4 3.4L8 1.6L10.4 2.2L11 11.4H1.8Z" fill="black" fill-opacity="0.14"/>' +
    '<path d="M1.8 1.2L4.4 0.8L6 2.8L7.6 0.8L10.2 1.2L10.8 10.6H1.2Z" fill="#FFE600" stroke="#C2AE00" stroke-width="0.8" stroke-linejoin="round"/>' +
    '<path d="M4.4 0.8L6 3.2L7.6 0.8" fill="none" stroke="#C2AE00" stroke-width="0.8" stroke-linejoin="round"/>' +
    '<rect x="1.4" y="5.4" width="9.2" height="1.3" fill="white"/><rect x="1.3" y="8.2" width="9.4" height="1.3" fill="white"/>' +
    '<rect x="3.5" y="1.8" width="1.2" height="8.4" fill="white" fill-opacity="0.9"/><rect x="7.3" y="1.8" width="1.2" height="8.4" fill="white" fill-opacity="0.9"/>',
};

/** Gyrophare allumé avec ondes de sirène (cadre 26 x 26) ; teinte = couleur du voyant. */
const BEACON: Art = {
  cx: 13,
  cy: 13,
  svg:
    '<circle cx="13" cy="13" r="11.4" fill="none" stroke="#FF00FF" stroke-opacity="0.22" stroke-width="1"/>' +
    '<circle cx="13" cy="13" r="8.6" fill="none" stroke="#FF00FF" stroke-opacity="0.45" stroke-width="1.2"/>' +
    '<circle cx="13" cy="13" r="6" fill="#FF00FF" fill-opacity="0.32"/>' +
    `<circle cx="13" cy="13" r="3.8" fill="${INK}"/>` +
    '<circle cx="13" cy="13" r="2.8" fill="#FF00FF" stroke="#C000C0" stroke-width="0.6"/>' +
    '<circle cx="12.2" cy="12.2" r="0.9" fill="white" fill-opacity="0.65"/>',
};

/** Cheval et cavalier à l'échelle 1 (à agrandir avec `scale`), cap à l'est ; `color` = robe. */
export const RiderArt = ({ color }: { color: string }): ReactNode => <Piece art={HORSE} color={color} />;
/** Agent de la circulation à l'échelle 1 (à agrandir avec `scale`), bras en croix. */
export const TrafficOfficerArt = (): ReactNode => <Piece art={AGENT} />;
/** Gilet jaune (≈ 10 x 10), centré sur l'origine. */
export const VestArt = (): ReactNode => <Piece art={VEST} />;
/** Gyrophare allumé (voyant r ≈ 2,8 + ondes), centré sur l'origine ; `color` = orange ou bleu. */
export const BeaconArt = ({ color }: { color: string }): ReactNode => <Piece art={BEACON} color={color} />;
