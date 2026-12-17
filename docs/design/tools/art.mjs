// Pocket Academy art source of truth. Pure functions returning SVG strings.
// Used by build-assets.mjs (writes src/assets/**) and pasted into Figma (createNodeFromSvg).
// No <text>, no raster, no external refs. Gradient ids are prefixed per asset so inlined SVGs never collide.

export const INK = '#1E1A55';
export const MOODS = ['idle', 'happy', 'sad', 'celebrate', 'thinking', 'sleepy', 'proud'];
export const TRACKS = ['fondamentaux', 'claude-code', 'api', 'agents-mcp', 'cloud', 'ai-fluency', 'entreprise'];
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

/* ------------------------------------------------------------------ Étincelle */

const RAYS = 'M60 2C64 30 72 40 98 44 72 48 64 58 60 86 56 58 48 48 22 44 48 40 56 30 60 2Z';
const BODY = {
  idle: ['#FFB547', '#F26B1D', '#FFE08A', '#E2560F'],
  happy: ['#FFC65C', '#F5711F', '#FFE08A', '#E2560F'],
  sad: ['#FBC27A', '#E57A35', '#FFE3A8', '#C9601F'],
  celebrate: ['#FFC65C', '#F5711F', '#FFF0B0', '#E2560F'],
  thinking: ['#FFB547', '#F26B1D', '#FFE08A', '#D9561A'],
  sleepy: ['#EFB97E', '#C7743A', '#F3D7A6', '#AE5F2A'],
  proud: ['#FFE27A', '#E39A0E', '#FFF6CF', '#C98400'],
};
const arm = (cx, cy, rot, c) => `<ellipse cx="${cx}" cy="${cy}" rx="5.5" ry="9" fill="${c}" transform="rotate(${rot} ${cx} ${cy})"/>`;
const eyesOpen = (dx = 0, dy = 0) =>
  `<ellipse cx="${50 + dx}" cy="${71 + dy}" rx="3.8" ry="5" fill="${INK}"/><ellipse cx="${70 + dx}" cy="${71 + dy}" rx="3.8" ry="5" fill="${INK}"/>` +
  `<circle cx="${51.4 + dx}" cy="${69.2 + dy}" r="1.3" fill="#fff"/><circle cx="${71.4 + dx}" cy="${69.2 + dy}" r="1.3" fill="#fff"/>`;
const stroke = (d, w = 3.4, fill = 'none') =>
  `<path d="${d}" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="${fill}"/>`;
const MOUTH_OPEN = 'M50 79Q60 92 70 79Z';
const tongue = '<path d="M55 84.5Q60 87.5 65 84.5Q60 82.5 55 84.5Z" fill="#FF6B8B"/>';

const FACES = {
  idle: () => eyesOpen() + stroke('M53 81Q60 86.5 67 81', 3.2),
  happy: () => stroke('M45 72Q50 65.5 55 72M65 72Q70 65.5 75 72') + stroke(MOUTH_OPEN, 3, INK) + tongue,
  // Encouraging, never mocking: soft raised inner brows, open kind eyes, small reassuring smile.
  sad: () => stroke('M44 63.5L52.5 61M76 63.5L67.5 61', 2.8) + eyesOpen(0, 1) + stroke('M54 83Q60 86 66 83', 3),
  celebrate: () => stroke('M44 71Q50 64 56 71M64 71Q70 64 76 71', 3.6) + stroke('M48 78Q60 95 72 78Z', 3, INK) + '<path d="M54 84Q60 88 66 84Q60 82 54 84Z" fill="#FF6B8B"/>',
  thinking: () => eyesOpen(2.5, -2.5) + stroke('M44 61L53 62.5', 2.6) + stroke('M55 83Q59 81 66 83.5', 3),
  sleepy: () => stroke('M45 72Q50 75.5 55 72M65 72Q70 75.5 75 72', 3.2) + `<ellipse cx="60" cy="84" rx="3.2" ry="3.6" fill="${INK}"/>`,
  proud: () => stroke('M45 72Q50 67 55 72M65 72Q70 67 75 72', 3.4) + stroke('M50 80Q60 89 70 80', 3.4),
};

export function mascotSvg(mood) {
  const [light, deep, rayTop, armC] = BODY[mood];
  const p = `pa-${mood}`;
  const defs =
    `<defs><radialGradient id="${p}-b" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="${light}"/><stop offset="1" stop-color="${deep}"/></radialGradient>` +
    `<linearGradient id="${p}-r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${rayTop}"/><stop offset="1" stop-color="${light}"/></linearGradient></defs>`;
  const jump = mood === 'celebrate' ? -8 : 0;
  const crest =
    mood === 'sleepy'
      ? `<path d="${RAYS}" fill="url(#${p}-r)" transform="translate(60 46) scale(.72) translate(-60 -44)"/>`
      : mood === 'sad'
        ? `<path d="${RAYS}" fill="url(#${p}-r)" transform="translate(60 44) scale(.85) translate(-60 -44)"/>`
        : `<path d="${RAYS}" fill="url(#${p}-r)"/>`;
  const arms = {
    idle: arm(30, 86, 25, armC) + arm(90, 86, -25, armC),
    happy: arm(29, 80, 50, armC) + arm(91, 80, -50, armC),
    sad: arm(30, 86, 25, armC) + arm(93, 64, -35, armC),
    celebrate: arm(23, 60, -48, armC) + arm(97, 60, 48, armC),
    thinking: arm(30, 86, 25, armC) + arm(76, 92, -65, armC),
    sleepy: arm(31, 88, 15, armC) + arm(89, 88, -15, armC),
    proud: arm(27, 78, -40, armC) + arm(93, 78, 40, armC),
  }[mood];
  const front = mood === 'thinking' || mood === 'sad';
  const shadow =
    mood === 'celebrate'
      ? '<ellipse cx="60" cy="110" rx="17" ry="3" fill="currentColor" opacity=".1"/>'
      : '<ellipse cx="60" cy="110" rx="24" ry="4" fill="currentColor" opacity=".12"/>';
  const glow = mood === 'proud' ? '<circle cx="60" cy="66" r="46" fill="#F2B324" opacity=".18"/>' : '';
  const tilt = mood === 'sleepy' ? ' transform="rotate(-6 60 80)"' : jump ? ` transform="translate(0 ${jump})"` : '';
  const body =
    `<g class="pa-mascot__body"${tilt}>${crest}${front ? '' : arms}` +
    `<circle cx="60" cy="74" r="32" fill="url(#${p}-b)"/>` +
    `<ellipse cx="48" cy="58" rx="9" ry="5" fill="#fff" opacity=".35" transform="rotate(-25 48 58)"/>` +
    `<circle cx="42" cy="80" r="4.8" fill="#FF6B8B" opacity="${mood === 'sleepy' ? '.3' : '.5'}"/><circle cx="78" cy="80" r="4.8" fill="#FF6B8B" opacity="${mood === 'sleepy' ? '.3' : '.5'}"/>` +
    FACES[mood]() +
    (front ? arms : '') +
    '</g>';
  const extras = {
    happy: `<g fill="#FFB547"><path d="${star4(104, 28, 7)}"/><path d="${star4(15, 34, 5)}"/></g>`,
    celebrate:
      `<g class="pa-mascot__sparks"><path d="${star4(106, 22, 8)}" fill="#FFB547"/><path d="${star4(13, 26, 6)}" fill="#FF8A2B"/>` +
      `<path d="${star4(100, 64, 4.5)}" fill="#FFD36B"/><path d="${star4(18, 66, 4)}" fill="#FFD36B"/>` +
      `<circle cx="92" cy="12" r="2.2" fill="#7C73FF"/><circle cx="26" cy="10" r="2" fill="#7C73FF"/></g>`,
    thinking: '<g fill="#FFB547"><circle cx="95" cy="44" r="2.6"/><circle cx="102" cy="34" r="3.6"/><circle cx="109" cy="22" r="4.8"/></g>',
    sleepy: '<path d="M104 20a10 10 0 1 0 8 16 8 8 0 1 1-8-16Z" fill="#B9B5E6"/>',
    proud: `<g fill="#F2B324"><path d="${star4(104, 26, 8)}"/><path d="${star4(16, 30, 6)}"/><path d="${star4(98, 92, 4)}"/></g>`,
    sad: `<path d="${star4(104, 44, 5)}" fill="#FFB547" opacity=".8"/>`,
  }[mood] ?? '';
  return svg(120, 120, defs + glow + shadow + body + extras, ` class="pa-mascot pa-mascot--${mood}"`);
}

/** Compact head-only Étincelle for <= 32px (app header): shorter crest, no arms/shadow, tight square crop. */
export function mascotIconSvg() {
  const p = 'pa-icon';
  const defs =
    `<defs><radialGradient id="${p}-b" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#FFB547"/><stop offset="1" stop-color="#F26B1D"/></radialGradient>` +
    `<linearGradient id="${p}-r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE08A"/><stop offset="1" stop-color="#FFB547"/></linearGradient></defs>`;
  const body =
    `<path d="${RAYS}" fill="url(#${p}-r)" transform="translate(60 44) scale(.62) translate(-60 -44)"/>` +
    `<circle cx="60" cy="74" r="32" fill="url(#${p}-b)"/>` +
    `<circle cx="42" cy="81" r="5" fill="#FF6B8B" opacity=".55"/><circle cx="78" cy="81" r="5" fill="#FF6B8B" opacity=".55"/>` +
    `<ellipse cx="49.5" cy="71" rx="4.6" ry="6" fill="${INK}"/><ellipse cx="70.5" cy="71" rx="4.6" ry="6" fill="${INK}"/>` +
    stroke('M52 82Q60 88.5 68 82', 4.2);
  return svg(92, 92, `<g transform="translate(-14 -16)">${defs}${body}</g>`, ' class="pa-mascot pa-mascot--icon"');
}

/* ------------------------------------------------------------- Track emblems */

const EMBLEM = {
  unlocked: { top: '#5145E0', bot: '#2B2392', depth: '#1B1670', glyph: '#FFFFFF', accent: '#FF9A45', hole: '#3B31C4' },
  gold: { top: '#FFE07A', bot: '#EDA815', depth: '#A86F00', glyph: '#4A3100', accent: '#FFFFFF', hole: '#F7C43C' },
  locked: { top: '#ECEAF7', bot: '#D6D3EC', depth: '#B3AFD2', glyph: '#9C98C2', accent: '#B9B5DA', hole: '#E1DEF2' },
};
const sw = (c, w = 4) => `stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"`;
const GLYPHS = {
  fondamentaux: (g, a) =>
    `<path d="M26 36Q37 31 47 37V63Q37 57 26 62Z" fill="${g}"/><path d="M70 36Q59 31 49 37V63Q59 57 70 62Z" fill="${g}"/>` +
    `<path d="${star4(48, 24, 7)}" fill="${a}"/>`,
  'claude-code': (g, a) =>
    `<rect x="24" y="28" width="48" height="36" rx="8" ${sw(g)}/><path d="M33 39L41 46 33 53" ${sw(a, 4.5)}/><path d="M46 54H60" ${sw(g, 4.5)}/>`,
  api: (g, a) =>
    `<path d="M39 26Q32 26 32 33V40Q32 46 26 46Q32 46 32 52V59Q32 66 39 66" ${sw(g, 4.5)}/>` +
    `<path d="M57 26Q64 26 64 33V40Q64 46 70 46Q64 46 64 52V59Q64 66 57 66" ${sw(g, 4.5)}/><circle cx="48" cy="46" r="5" fill="${a}"/>`,
  'agents-mcp': (g, a) =>
    `<path d="M48 46L30 31M48 46L66 31M48 46V66" ${sw(g, 3.5)}/><circle cx="30" cy="31" r="6" fill="${g}"/><circle cx="66" cy="31" r="6" fill="${g}"/>` +
    `<circle cx="48" cy="66" r="6" fill="${g}"/><circle cx="48" cy="46" r="8.5" fill="${a}"/>`,
  cloud: (g, a) =>
    `<g fill="${g}"><circle cx="36" cy="52" r="10"/><circle cx="49" cy="43" r="14"/><circle cx="62" cy="51" r="11"/><rect x="36" y="50" width="26" height="12"/></g>` +
    `<path d="M49 66V54M44 58L49 53 54 58" ${sw(a, 4)}/>`,
  'ai-fluency': (g, a) =>
    `<path d="M34 26H62Q72 26 72 36V48Q72 58 62 58H44L33 67V58Q24 57 24 48V36Q24 26 34 26Z" fill="${g}"/><path d="${star4(48, 42, 10)}" fill="${a}"/>`,
  entreprise: (g, a, h) =>
    `<rect x="28" y="24" width="26" height="44" rx="4" fill="${g}"/><rect x="56" y="38" width="14" height="30" rx="3" fill="${g}" opacity=".75"/>` +
    [0, 1, 2]
      .flatMap((r) => [0, 1].map((c) => `<rect x="${33 + c * 10}" y="${30 + r * 10}" width="6" height="6" rx="1.5" fill="${h}"/>`))
      .join('') +
    `<rect x="37" y="58" width="8" height="10" rx="2" fill="${a}"/>`,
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
      ? `<circle cx="76" cy="76" r="15" fill="#514D78" stroke="#fff" stroke-width="3"/><path d="M71 75V71.5A5 5 0 0 1 81 71.5V75" ${sw('#fff', 2.6)}/><rect x="68.5" y="74.5" width="15" height="11" rx="2.5" fill="#fff"/>`
      : '';
  const shine = state === 'gold' ? `<path d="${star4(80, 14, 9)}" fill="#fff"/><path d="${star4(14, 80, 5)}" fill="#FFF3C4"/>` : '';
  return svg(96, 96, defs + base + glyph + lock + shine, ` class="pa-emblem pa-emblem--${state}"`);
}

/* --------------------------------------------------------- Achievement badges */

const RIBBON = `<path d="M20 42L14 60 21 57 25 63 31 46Z" fill="#2B2392"/><path d="M44 42L50 60 43 57 39 63 33 46Z" fill="#FF8A2B"/>`;
const ACH = {
  'first-lesson': ['#3B31C4', '#FF9A45', (i) => `<path d="M26 16V42" ${sw('#fff', 3.6)}/><path d="M27 17H42L38 23 42 29H27Z" fill="#FF9A45"/>`],
  'perfect-lesson': ['#FF8A2B', '#FFD36B', () => `<path d="${star5(32, 29, 13, 5.6)}" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>`],
  'streak-3': ['#2B2392', '#D9823B', () => flameG(21, 13, 0.95, '#FF8A2B', '#FFD36B')],
  'streak-7': ['#2B2392', '#C9CCE0', () => flameG(20, 12, 1.05, '#FF8A2B', '#FFD36B') + `<path d="${star4(45, 17, 4.5)}" fill="#FFD36B"/><path d="${star4(18, 40, 3.5)}" fill="#FFD36B"/>`],
  'streak-30': [
    '#2B2392',
    '#F2B324',
    () =>
      flameG(13, 19, 0.7, '#E2560F', '#FF9A45') +
      flameG(32, 19, 0.7, '#E2560F', '#FF9A45') +
      flameG(20, 10, 1.05, '#FF8A2B', '#FFE08A') +
      `<path d="${star4(47, 12, 4.5)}" fill="#fff"/>`,
  ],
  'first-course': ['#F2B324', '#FFE07A', () => `<path d="M32 15L52 24 32 33 12 24Z" fill="#2B2392"/><path d="M21 28V36Q32 43 43 36V28L32 33Z" fill="#2B2392"/><path d="M49 25V35" ${sw('#2B2392', 2.6)}/><circle cx="49" cy="37" r="2.6" fill="#FF8A2B"/>`],
  'questions-100': [
    '#3B31C4',
    '#4FD3A6',
    () =>
      `<path d="M32 13A11 11 0 0 1 38.5 33V37H25.5V33A11 11 0 0 1 32 13Z" fill="#FFD36B"/><rect x="26" y="39" width="12" height="4" rx="2" fill="#fff"/>` +
      `<path d="M28 26L31 29 37 22" ${sw('#2B2392', 2.8)}/>`,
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
  flame: () => svg(48, 48, `<g class="pa-flame__body">${flameG(4, 2, 1.67, '#FF8A2B', '#FFD36B')}</g>`, ' class="pa-flame"'),
  'flame-off': () => svg(48, 48, flameG(4, 2, 1.67, '#C9C5E3', '#EAE8F7'), ' class="pa-flame pa-flame--off"'),
  heart: () => svg(32, 32, '<path d="M16 28C6 21 2 16 2 10.5A6.5 6.5 0 0 1 16 7.5A6.5 6.5 0 0 1 30 10.5C30 16 26 21 16 28Z" fill="#FF5A7A"/><ellipse cx="9.5" cy="10" rx="3" ry="2" fill="#fff" opacity=".45" transform="rotate(-30 9.5 10)"/>', ' class="pa-heart"'),
  spark: () => svg(24, 24, `<path d="${star4(12, 12, 11)}" fill="#FFB547"/>`, ' class="pa-spark"'),
  xp: () => svg(32, 32, `<path d="M16 2L28 9V23L16 30 4 23V9Z" fill="#FF8A2B"/><path d="M16 6L24.5 11V21L16 26 7.5 21V11Z" fill="#FFB547"/><path d="${star4(16, 16, 7)}" fill="#fff"/>`, ' class="pa-xp"'),
};
