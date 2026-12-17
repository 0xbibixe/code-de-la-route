/** Palette and dimensions shared by every scene primitive (Duolingo-like flat look). */

export const SCENE_WIDTH = 360;
export const SCENE_HEIGHT = 240;
export const CENTER_X = SCENE_WIDTH / 2;
export const CENTER_Y = SCENE_HEIGHT / 2;

export const palette = {
  green: '#58cc02',
  greenDark: '#43a302',
  blue: '#1cb0f6',
  blueDark: '#1899d6',
  red: '#ff4b4b',
  redDark: '#d33a3a',
  gold: '#ffc800',
  goldDark: '#d9a900',
  orange: '#ff9600',
  purple: '#ce82ff',
  white: '#ffffff',
  grayLight: '#e5e5e5',
  gray: '#afafaf',
  text: '#4b4b4b',
  asphalt: '#5f6670',
  asphaltDark: '#515761',
  grass: '#bdeb7e',
  grassDark: '#a4d85f',
  sidewalk: '#d9d9d9',
  roof: '#c9c3bb',
  ink: '#2b2f36',
} as const;

export type PaletteColor = keyof typeof palette;

/** Road geometry. One lane is LANE_WIDTH wide; right-hand traffic (France). */
export const LANE_WIDTH = 30;
export const MARKING_WIDTH = 2;
export const ROUNDABOUT_RING_WIDTH = 28;

/** Blink period for turn signals and beacons, in milliseconds (about 1.4 Hz). */
export const BLINK_PERIOD_MS = 700;

/** Darken a #rrggbb colour by a factor in 0..1 (0 = unchanged, 1 = black). */
export function shade(hex: string, amount: number): string {
  const value = hex.replace('#', '');
  const channel = (offset: number): number =>
    Math.round(parseInt(value.slice(offset, offset + 2), 16) * (1 - amount));
  const toHex = (n: number): string => n.toString(16).padStart(2, '0');
  return `#${toHex(channel(0))}${toHex(channel(2))}${toHex(channel(4))}`;
}

export const FONT_FAMILY = "'Atkinson Hyperlegible', 'Segoe UI', system-ui, sans-serif";
