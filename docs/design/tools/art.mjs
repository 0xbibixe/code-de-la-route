// Permis Pocket art source of truth. Pure functions returning SVG strings.
// Used by build-assets.mjs (writes src/assets/**) and pasted into Figma (createNodeFromSvg).
// No <text>, no raster, no external refs. Gradient ids are prefixed per asset so inlined SVGs never collide.

export const INK = '#3C3C3C';
export const MOODS = ['idle', 'happy', 'sad', 'celebrate', 'thinking', 'sleepy', 'proud'];
export const TRACKS = ['regles', 'conducteur', 'route', 'usagers', 'vehicule', 'secours'];
export const EMBLEM_STATES = ['unlocked', 'locked', 'gold'];
export const ACHIEVEMENTS = ['first-lesson', 'perfect-lesson', 'streak-3', 'streak-7', 'streak-30', 'first-course', 'questions-100'];

const f = (n) => Math.round(n * 100) / 100;
/** Concave four-point sparkle centred on (cx, cy). */
export const star4 = (cx, cy, r) =>
  `M${f(cx)} ${f(cy - r)}Q${f(cx)} ${f(cy)} ${f(cx + r)} ${f(cy)}Q${f(cx)} ${f(cy)} ${f(cx)} ${f(cy + r)}Q${f(cx)} ${f(cy)} ${f(cx - r)} ${f(cy)}Q${f(cx)} ${f(cy)} ${f(cx)} ${f(cy - r)}Z`;
/** Five-point star. */
export const star5 = (cx, cy, R, r) => {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 ? r : R;
    d += `${i ? 'L' : 'M'}${f(cx + rad * Math.cos(a))} ${f(cy + rad * Math.sin(a))}`;
  }
  return d + 'Z';
};
/** Flame drawn in a 24x28 box, placed with translate/scale. */
const FLAME_OUT = 'M12 0C13 6 22 9 22 17A10 10 0 0 1 2 17C2 12 5 9 7 6C8 9 10 10 11 9C12 6 11 3 12 0Z';
const FLAME_IN = 'M12 12C13 15 17 16 17 20A5 5 0 0 1 7 20C7 17 10 16 12 12Z';
export const flameG = (x, y, s, outer, inner) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="${FLAME_OUT}" fill="${outer}"/><path d="${FLAME_IN}" fill="${inner}"/></g>`;

const svg = (w, h, body, extra = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"${extra}>${body}</svg>`;

/* ------------------------------------------------------------------ Mascot (little car) */

// [light, deep, windshield] body colours per mood.
const BODY = {
  idle: ['#89E219', '#58CC02', '#DDF4FF'],
  happy: ['#A3EC3A', '#58CC02', '#DDF4FF'],
  sad: ['#9AD94D', '#58A700', '#DDF4FF'],
  celebrate: ['#A3EC3A', '#4FC000', '#DDF4FF'],
  thinking: ['#89E219', '#58CC02', '#DDF4FF'],
  sleepy: ['#B6D98A', '#8FB85C', '#E8F1F6'],
  proud: ['#FFE066', '#FFC800', '#FFF6CF'],
};
const EYE_Y = 47;
const eyesOpen = (dx = 0, dy = 0) =>
  `<ellipse cx="${50 + dx}" cy="${EYE_Y + dy}" rx="3.8" ry="5" fill="${INK}"/><ellipse cx="${70 + dx}" cy="${EYE_Y + dy}" rx="3.8" ry="5" fill="${INK}"/>` +
  `<circle cx="${51.4 + dx}" cy="${EYE_Y - 1.8 + dy}" r="1.3" fill="#fff"/><circle cx="${71.4 + dx}" cy="${EYE_Y - 1.8 + dy}" r="1.3" fill="#fff"/>`;
const stroke = (d, w = 3.4, fill = 'none') =>
  `<path d="${d}" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="${fill}"/>`;
const MOUTH_OPEN = 'M50 81Q60 94 70 81Z';
const tongue = '<path d="M55 86.5Q60 89.5 65 86.5Q60 84.5 55 86.5Z" fill="#FF6B8B"/>';

const FACES = {
  idle: () => eyesOpen() + stroke('M53 83Q60 88.5 67 83', 3.2),
  happy: () => stroke('M45 48Q50 41.5 55 48M65 48Q70 41.5 75 48') + stroke(MOUTH_OPEN, 3, INK) + tongue,
  // Encouraging, never mocking: soft raised inner brows, open kind eyes, small reassuring smile.
  sad: () => stroke('M44 39L52.5 36.5M76 39L67.5 36.5', 2.8) + eyesOpen(0, 1) + stroke('M54 85Q60 88 66 85', 3),
  celebrate: () => stroke('M44 47Q50 40 56 47M64 47Q70 40 76 47', 3.6) + stroke('M48 80Q60 97 72 80Z', 3, INK) + '<path d="M54 86Q60 90 66 86Q60 84 54 86Z" fill="#FF6B8B"/>',
  thinking: () => eyesOpen(2.5, -2.5) + stroke('M44 37L53 38.5', 2.6) + stroke('M55 85Q59 83 66 85.5', 3),
  sleepy: () => stroke('M45 48Q50 51.5 55 48M65 48Q70 51.5 75 48', 3.2) + `<ellipse cx="60" cy="85" rx="3.2" ry="3.6" fill="${INK}"/>`,
  proud: () => stroke('M45 48Q50 43 55 48M65 48Q70 43 75 48', 3.4) + stroke('M50 82Q60 91 70 82', 3.4),
};

/** Wheels, grille and lights: the same car for every mood. */
const carParts = (p, light, deep, glass) =>
  `<rect x="22" y="92" width="18" height="14" rx="5" fill="#3C3C3C"/><rect x="80" y="92" width="18" height="14" rx="5" fill="#3C3C3C"/>` +
  `<path d="M30 58L39 30Q40 28 43 28H77Q80 28 81 30L90 58Z" fill="${deep}"/>` +
  `<path d="M38 56L44 34H76L82 56Z" fill="${glass}"/>` +
  `<rect x="16" y="56" width="88" height="44" rx="16" fill="url(#${p}-b)"/>` +
  `<ellipse cx="42" cy="62" rx="14" ry="4" fill="#fff" opacity=".35" transform="rotate(-8 42 62)"/>` +
  `<circle cx="28" cy="76" r="6.5" fill="#FFC800" stroke="#FFF6CF" stroke-width="2"/><circle cx="92" cy="76" r="6.5" fill="#FFC800" stroke="#FFF6CF" stroke-width="2"/>` +
  `<rect x="46" y="94" width="28" height="6" rx="3" fill="#FFFFFF" opacity=".8"/>`;

export function mascotSvg(mood) {
  const [light, deep, glass] = BODY[mood];
  const p = `pa-${mood}`;
  const defs = `<defs><linearGradient id="${p}-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${light}"/><stop offset="1" stop-color="${deep}"/></linearGradient></defs>`;
  const jump = mood === 'celebrate' ? -8 : 0;
  const shadow =
    mood === 'celebrate'
      ? '<ellipse cx="60" cy="112" rx="26" ry="3" fill="currentColor" opacity=".1"/>'
      : '<ellipse cx="60" cy="111" rx="40" ry="4" fill="currentColor" opacity=".12"/>';
  const glow = mood === 'proud' ? '<circle cx="60" cy="66" r="50" fill="#FFC800" opacity=".18"/>' : '';
  const tilt = mood === 'sleepy' ? ' transform="rotate(-4 60 100)"' : jump ? ` transform="translate(0 ${jump})"` : '';
  const body = `<g class="pa-mascot__body"${tilt}>${carParts(p, light, deep, glass)}${FACES[mood]()}</g>`;
  const extras = {
    happy: `<g fill="#FFC800"><path d="${star4(104, 28, 7)}"/><path d="${star4(15, 34, 5)}"/></g>`,
    celebrate:
      `<g class="pa-mascot__sparks"><path d="${star4(106, 22, 8)}" fill="#FFC800"/><path d="${star4(13, 26, 6)}" fill="#FF4B4B"/>` +
      `<path d="${star4(100, 64, 4.5)}" fill="#FFD84D"/><path d="${star4(18, 66, 4)}" fill="#FFD84D"/>` +
      `<circle cx="92" cy="12" r="2.2" fill="#1CB0F6"/><circle cx="26" cy="10" r="2" fill="#1CB0F6"/></g>`,
    thinking: '<g fill="#AFAFAF"><circle cx="95" cy="40" r="2.6"/><circle cx="102" cy="30" r="3.6"/><circle cx="109" cy="18" r="4.8"/></g>',
    sleepy: '<path d="M104 20a10 10 0 1 0 8 16 8 8 0 1 1-8-16Z" fill="#AFAFAF"/>',
    proud: `<g fill="#FFC800"><path d="${star4(104, 26, 8)}"/><path d="${star4(16, 30, 6)}"/><path d="${star4(98, 92, 4)}"/></g>`,
    sad: `<path d="${star4(104, 44, 5)}" fill="#1CB0F6" opacity=".8"/>`,
  }[mood] ?? '';
  return svg(120, 120, defs + glow + shadow + body + extras, ` class="pa-mascot pa-mascot--${mood}"`);
}

/** Compact front-of-car icon for <= 32px (app header): tight square crop. */
export function mascotIconSvg() {
  const p = 'pa-icon';
  const defs = `<defs><linearGradient id="${p}-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#89E219"/><stop offset="1" stop-color="#58CC02"/></linearGradient></defs>`;
  const body =
    `<rect x="12" y="68" width="16" height="12" rx="4" fill="#3C3C3C"/><rect x="64" y="68" width="16" height="12" rx="4" fill="#3C3C3C"/>` +
    `<path d="M20 36L28 12Q29 10 32 10H60Q63 10 64 12L72 36Z" fill="#58A700"/>` +
    `<path d="M27 34L33 15H59L65 34Z" fill="#DDF4FF"/>` +
    `<rect x="6" y="32" width="80" height="44" rx="16" fill="url(#${p}-b)"/>` +
    `<circle cx="19" cy="52" r="6" fill="#FFC800"/><circle cx="73" cy="52" r="6" fill="#FFC800"/>` +
    `<ellipse cx="39" cy="24" rx="3.6" ry="4.6" fill="${INK}"/><ellipse cx="53" cy="24" rx="3.6" ry="4.6" fill="${INK}"/>` +
    stroke('M37 60Q46 68 55 60', 4);
  return svg(92, 92, `<g transform="translate(0 4)">${defs}${body}</g>`, ' class="pa-mascot pa-mascot--icon"');
}

/* ------------------------------------------------------------- Track emblems */

const EMBLEM = {
  unlocked: { top: '#6BD91A', bot: '#58CC02', depth: '#58A700', glyph: '#FFFFFF', accent: '#FFC800', hole: '#4DB300' },
  gold: { top: '#FFE066', bot: '#FFC800', depth: '#E5A800', glyph: '#6B4A00', accent: '#FFFFFF', hole: '#F5BB00' },
  locked: { top: '#EFEFEF', bot: '#E5E5E5', depth: '#AFAFAF', glyph: '#AFAFAF', accent: '#C9C9C9', hole: '#E5E5E5' },
};
const sw = (c, w = 4) => `stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"`;
const GLYPHS = {
  // Scales of justice.
  regles: (g, a) =>
    `<path d="M48 28V64M36 66H60" ${sw(g, 4)}/><path d="M28 34H68" ${sw(g, 4)}/><circle cx="48" cy="26" r="4.5" fill="${a}"/>` +
    `<path d="M28 34L21 52M28 34L35 52M68 34L61 52M68 34L75 52" ${sw(g, 2.4)}/>` +
    `<path d="M19 52H37Q37 60 28 60Q19 60 19 52Z" fill="${g}"/><path d="M59 52H77Q77 60 68 60Q59 60 59 52Z" fill="${g}"/>`,
  // Steering wheel.
  conducteur: (g, a) =>
    `<circle cx="48" cy="46" r="20" ${sw(g, 5)}/><circle cx="48" cy="46" r="5.5" fill="${a}"/><path d="M28 46H42.5M53.5 46H68M48 51.5V66" ${sw(g, 4.5)}/>`,
  // Road in perspective with a dashed centre line.
  route: (g, a) =>
    `<path d="M39 24H57L74 68H22Z" fill="${g}"/><path d="M48 28V36M48 43V52M48 59V66" ${sw(a, 4)}/>`,
  // Pedestrian on a crossing.
  usagers: (g, a) =>
    `<circle cx="48" cy="26" r="6.5" fill="${g}"/><path d="M48 36V52M48 41L38 48M48 41L58 48M48 52L40 66M48 52L56 66" ${sw(g, 4.5)}/>` +
    `<path d="M26 74H70" stroke="${a}" stroke-width="4" stroke-linecap="round" stroke-dasharray="7 6"/>`,
  // Wrench.
  vehicule: (g, a, h) =>
    `<g transform="rotate(-40 48 46)"><rect x="43" y="34" width="10" height="38" rx="5" fill="${g}"/><circle cx="48" cy="30" r="12.5" fill="${g}"/>` +
    `<rect x="44" y="14" width="8" height="15" fill="${h}"/><circle cx="48" cy="66" r="2.8" fill="${a}"/></g>`,
  // First-aid cross.
  secours: (g, a) =>
    `<path d="M41 24H55V39H70V53H55V68H41V53H26V39H41Z" fill="${g}"/><circle cx="48" cy="46" r="5" fill="${a}"/>`,
};

export function emblemSvg(track, state) {
  const c = EMBLEM[state];
  const p = `pa-${track}-${state}`;
  const defs = `<defs><linearGradient id="${p}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.top}"/><stop offset="1" stop-color="${c.bot}"/></linearGradient></defs>`;
  const base =
    `<rect x="6" y="9" width="84" height="84" rx="26" fill="${c.depth}"/>` +
    `<rect x="6" y="4" width="84" height="84" rx="26" fill="url(#${p})"/>` +
    `<path d="M20 12H76" stroke="#fff" stroke-opacity="${state === 'locked' ? '.7' : '.22'}" stroke-width="3" stroke-linecap="round"/>`;
  const glyph = GLYPHS[track](c.glyph, c.accent, c.hole);
  const lock =
    state === 'locked'
      ? `<circle cx="76" cy="76" r="15" fill="#4B4B4B" stroke="#fff" stroke-width="3"/><path d="M71 75V71.5A5 5 0 0 1 81 71.5V75" ${sw('#fff', 2.6)}/><rect x="68.5" y="74.5" width="15" height="11" rx="2.5" fill="#fff"/>`
      : '';
  const shine = state === 'gold' ? `<path d="${star4(80, 14, 9)}" fill="#fff"/><path d="${star4(14, 80, 5)}" fill="#FFF3C4"/>` : '';
  return svg(96, 96, defs + base + glyph + lock + shine, ` class="pa-emblem pa-emblem--${state}"`);
}

/* --------------------------------------------------------- Achievement badges */

const RIBBON = `<path d="M20 42L14 60 21 57 25 63 31 46Z" fill="#1899D6"/><path d="M44 42L50 60 43 57 39 63 33 46Z" fill="#FF8A2B"/>`;
const ACH = {
  'first-lesson': ['#1CB0F6', '#FFC800', (i) => `<path d="M26 16V42" ${sw('#fff', 3.6)}/><path d="M27 17H42L38 23 42 29H27Z" fill="#FFC800"/>`],
  'perfect-lesson': ['#FF8A2B', '#FFD84D', () => `<path d="${star5(32, 29, 13, 5.6)}" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>`],
  'streak-3': ['#1899D6', '#D9823B', () => flameG(21, 13, 0.95, '#FF8A2B', '#FFD84D')],
  'streak-7': ['#1899D6', '#E5E5E5', () => flameG(20, 12, 1.05, '#FF8A2B', '#FFD84D') + `<path d="${star4(45, 17, 4.5)}" fill="#FFD84D"/><path d="${star4(18, 40, 3.5)}" fill="#FFD84D"/>`],
  'streak-30': [
    '#1899D6',
    '#FFC800',
    () =>
      flameG(13, 19, 0.7, '#E2560F', '#FFC800') +
      flameG(32, 19, 0.7, '#E2560F', '#FFC800') +
      flameG(20, 10, 1.05, '#FF8A2B', '#FFE066') +
      `<path d="${star4(47, 12, 4.5)}" fill="#fff"/>`,
  ],
  'first-course': ['#FFC800', '#FFE066', () => `<path d="M24 13V45" ${sw('#4B4B4B', 3.4)}/><path d="M25 15H46V31H25Z" fill="#fff"/><g fill="#4B4B4B"><rect x="25" y="15" width="7" height="5.3"/><rect x="39" y="15" width="7" height="5.3"/><rect x="32" y="20.3" width="7" height="5.4"/><rect x="25" y="25.7" width="7" height="5.3"/><rect x="39" y="25.7" width="7" height="5.3"/></g>`],
  'questions-100': [
    '#1CB0F6',
    '#58CC02',
    () =>
      `<path d="M32 13A11 11 0 0 1 38.5 33V37H25.5V33A11 11 0 0 1 32 13Z" fill="#FFD84D"/><rect x="26" y="39" width="12" height="4" rx="2" fill="#fff"/>` +
      `<path d="M28 26L31 29 37 22" ${sw('#1899D6', 2.8)}/>`,
  ],
};
export function achievementSvg(id) {
  const [fill, ring, glyph] = ACH[id];
  const p = `pa-ach-${id}`;
  const defs = `<defs><radialGradient id="${p}" cx="38%" cy="30%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>`;
  return svg(
    64,
    64,
    defs + RIBBON + `<circle cx="32" cy="28" r="23" fill="${ring}"/><circle cx="32" cy="28" r="18.5" fill="${fill}"/><circle cx="32" cy="28" r="18.5" fill="url(#${p})"/>` + glyph(),
    ` class="pa-achievement"`,
  );
}

/* --------------------------------------------------------------- Motion parts */

export const motionSvgs = {
  flame: () => svg(48, 48, `<g class="pa-flame__body">${flameG(4, 2, 1.67, '#FF8A2B', '#FFD84D')}</g>`, ' class="pa-flame"'),
  'flame-off': () => svg(48, 48, flameG(4, 2, 1.67, '#E5E5E5', '#F5F5F5'), ' class="pa-flame pa-flame--off"'),
  heart: () => svg(32, 32, '<path d="M16 28C6 21 2 16 2 10.5A6.5 6.5 0 0 1 16 7.5A6.5 6.5 0 0 1 30 10.5C30 16 26 21 16 28Z" fill="#FF4B4B"/><ellipse cx="9.5" cy="10" rx="3" ry="2" fill="#fff" opacity=".45" transform="rotate(-30 9.5 10)"/>', ' class="pa-heart"'),
  spark: () => svg(24, 24, `<path d="${star4(12, 12, 11)}" fill="#FFC800"/>`, ' class="pa-spark"'),
  xp: () => svg(32, 32, `<path d="M16 2L28 9V23L16 30 4 23V9Z" fill="#FF8A2B"/><path d="M16 6L24.5 11V21L16 26 7.5 21V11Z" fill="#FFC800"/><path d="${star4(16, 16, 7)}" fill="#fff"/>`, ' class="pa-xp"'),
};
