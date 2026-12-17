// Génère les panneaux de signalisation routière français en SVG (aucune dépendance).
// Usage : node scripts/gen-signs.mjs
// Sortie : public/signs/<code>.svg, public/signs/index.json, public/signs/MISSING.md
import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = join(ROOT, 'public', 'signs')
const CATALOG = JSON.parse(readFileSync(join(ROOT, 'docs/research/11-signalisation.json'), 'utf8'))
const byCode = new Map(CATALOG.filter((s) => s.code).map((s) => [s.code, s]))

const RED = '#d52b1e'
const BLUE = '#0055a4'
const YELLOW = '#ffd100'
const BLACK = '#000'
const WHITE = '#fff'
const GREY = '#8c8c8c'
const FONT = 'font-family="Arial,Helvetica,sans-serif" font-weight="700" text-anchor="middle"'

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const txt = (s, x, y, size, fill, extra = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${FONT} ${extra}>${esc(s)}</text>`
const tg = (inner, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`
const mirror = (inner) => `<g transform="translate(100 0) scale(-1 1)">${inner}</g>`
const rot = (inner, deg, cx = 50, cy = 50) => `<g transform="rotate(${deg} ${cx} ${cy})">${inner}</g>`

// ---------------------------------------------------------------- primitives
// Flèche : pointe en (x,y), corps de longueur len ; deg=0 pointe vers le haut, 90 vers la droite.
const arrowPath = (len, sw, hw, hh) =>
  `M0 0L${-hw} ${hh}H${-sw / 2}V${len}H${sw / 2}V${hh}H${hw}Z`
const arrow = (x, y, deg, len, fg, sw = 12, hw = 26, hh = 28) =>
  `<path transform="translate(${x} ${y}) rotate(${deg})" d="${arrowPath(len, sw, hw, hh)}" fill="${fg}"/>`

const wheel = (x, y, r, fg, bg) =>
  `<circle cx="${x}" cy="${y}" r="${r + 3}" fill="${bg}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${fg}"/><circle cx="${x}" cy="${y}" r="${r * 0.38}" fill="${bg}"/>`

const car = (fg, bg) =>
  `<path d="M5 68V54Q5 49 11 48L30 44L39 29H65L78 44L90 47Q96 49 96 55V68Z" fill="${fg}"/>` +
  `<path d="M42 33H52V43H35ZM56 33H64L72 43H56Z" fill="${bg}"/>` +
  wheel(26, 68, 10, fg, bg) + wheel(76, 68, 10, fg, bg)

const truck = (fg, bg) =>
  `<path d="M4 20H62V66H4Z" fill="${fg}"/><path d="M66 32H84L96 48V66H66Z" fill="${fg}"/>` +
  `<path d="M70 36H82L90 48H70Z" fill="${bg}"/>` +
  wheel(20, 68, 9, fg, bg) + wheel(46, 68, 9, fg, bg) + wheel(82, 68, 9, fg, bg)

const bus = (fg, bg) =>
  `<rect x="4" y="18" width="92" height="50" rx="8" fill="${fg}"/>` +
  `<path d="M12 26H28V42H12ZM33 26H49V42H33ZM54 26H70V42H54ZM75 26H88V42H75Z" fill="${bg}"/>` +
  wheel(24, 70, 9, fg, bg) + wheel(76, 70, 9, fg, bg)

const tram = (fg, bg) =>
  `<path d="M50 28L40 8M50 28L60 8M32 8H68" stroke="${fg}" stroke-width="4" fill="none" stroke-linecap="round"/>` +
  `<rect x="6" y="28" width="88" height="40" rx="8" fill="${fg}"/>` +
  `<path d="M14 35H30V50H14ZM36 35H52V50H36ZM58 35H74V50H58Z" fill="${bg}"/>` +
  `<path d="M2 82H98" stroke="${fg}" stroke-width="5"/>` + wheel(24, 70, 6, fg, bg) + wheel(76, 70, 6, fg, bg)

const bicycle = (fg) =>
  `<g fill="none" stroke="${fg}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">` +
  `<circle cx="24" cy="66" r="15"/><circle cx="78" cy="66" r="15"/>` +
  `<path d="M24 66L38 40H60L50 66H24M60 40L78 66M38 40L34 32H26M60 40L56 30H66"/></g>`

const motorbike = (fg) =>
  `<g fill="none" stroke="${fg}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">` +
  `<circle cx="22" cy="68" r="14"/><circle cx="80" cy="68" r="14"/>` +
  `<path d="M22 68L42 46H62L80 68M62 46L68 28H78"/></g>` +
  `<path d="M34 38H58L64 46H32ZM42 50H62V64H42Z" fill="${fg}"/>`

const scooter = (fg) =>
  `<g fill="none" stroke="${fg}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">` +
  `<circle cx="20" cy="72" r="11"/><circle cx="80" cy="72" r="11"/><path d="M80 72L70 32H82M26 62H64"/></g>` +
  `<path d="M12 58L20 42H44L48 58Z" fill="${fg}"/>`

const ped = (fg, w = 8) =>
  `<circle cx="50" cy="14" r="9" fill="${fg}"/>` +
  `<path d="M50 28L48 56M48 56L35 92M48 56L63 92M50 34L33 52M50 34L65 50" stroke="${fg}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`

const crosswalk = (fg) =>
  tg(ped(fg), 12, 0, 0.84) + `<path d="M6 84H26L22 96H2ZM32 84H52L50 96H30ZM58 84H78L78 96H58ZM84 84H98V96H84Z" fill="${fg}"/>`

const quad = (fg) =>
  `<ellipse cx="44" cy="52" rx="28" ry="14" fill="${fg}"/>` +
  `<path d="M24 60L22 90M34 62L34 90M56 62L56 90M66 60L68 90M16 44Q8 50 10 64" stroke="${fg}" stroke-width="6" stroke-linecap="round" fill="none"/>` +
  `<path d="M62 46L76 20L90 22L98 34L92 40L84 34L76 40L72 58Z" fill="${fg}"/>`

const deer = (fg) =>
  quad(fg) + `<path d="M84 22L82 4M82 12L72 8M86 18L94 8" stroke="${fg}" stroke-width="3.5" stroke-linecap="round" fill="none"/>`
const cow = (fg, bg) =>
  quad(fg) +
  `<path d="M82 22Q76 12 70 14M88 22Q94 12 98 16" stroke="${fg}" stroke-width="4" stroke-linecap="round" fill="none"/>` +
  `<circle cx="50" cy="68" r="6" fill="${fg}"/><circle cx="40" cy="48" r="5" fill="${bg}"/><circle cx="54" cy="54" r="4" fill="${bg}"/>`
const horseRider = (fg) =>
  tg(quad(fg), 4, 22, 0.88) +
  `<circle cx="44" cy="12" r="7" fill="${fg}"/><path d="M44 22L46 44M46 28L62 38M46 44L56 58" stroke="${fg}" stroke-width="8" stroke-linecap="round" fill="none"/>`

const wheelchair = (fg) =>
  `<circle cx="44" cy="12" r="8" fill="${fg}"/>` +
  `<path d="M44 26V54H68L82 86M44 40H62" stroke="${fg}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` +
  `<circle cx="42" cy="70" r="20" stroke="${fg}" stroke-width="7" fill="none"/>`

const hookArrow = (fg) =>
  `<path d="M34 98V58Q34 40 52 40H62" stroke="${fg}" stroke-width="15" fill="none"/>` +
  `<path d="M60 18L94 40L60 62Z" fill="${fg}"/>`

const uTurn = (fg) =>
  `<path d="M26 98V44Q26 14 52 14Q78 14 78 44V56" stroke="${fg}" stroke-width="14" fill="none"/>` +
  `<path d="M56 52H100L78 86Z" fill="${fg}"/>`

const clock = (fg, bg) =>
  `<circle cx="50" cy="50" r="40" fill="${fg}"/><circle cx="50" cy="50" r="33" fill="${bg}"/>` +
  `<path d="M50 24V50L68 62" stroke="${fg}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`

const horn = (fg) =>
  `<path d="M10 40H30L66 14V86L30 60H10Z" fill="${fg}"/>` +
  `<path d="M74 34Q88 50 74 66M82 24Q104 50 82 76" stroke="${fg}" stroke-width="6" fill="none" stroke-linecap="round"/>`

// ---------------------------------------------------------------- cadres
const frame = (w, h, body) => ({ vb: [w, h], body })

const triangle = (inner, s = 0.46, x = 27, y = 38) =>
  frame(100, 100,
    `<polygon points="50,10 92,86 8,86" fill="${WHITE}" stroke="${RED}" stroke-width="10" stroke-linejoin="round"/>` +
      tg(inner, x, y, s))

const discBan = (inner, s = 0.56) =>
  frame(100, 100,
    `<circle cx="50" cy="50" r="41.5" fill="${WHITE}" stroke="${RED}" stroke-width="13"/>` + tg(inner, 50 - 50 * s, 50 - 50 * s, s))

const discBlue = (inner, s = 0.6) =>
  frame(100, 100,
    `<circle cx="50" cy="50" r="48" fill="${BLUE}"/><circle cx="50" cy="50" r="43.5" fill="none" stroke="${WHITE}" stroke-width="2"/>` +
      tg(inner, 50 - 50 * s, 50 - 50 * s, s))

const squareBlue = (inner, s = 0.7) =>
  frame(100, 100,
    `<rect x="2" y="2" width="96" height="96" rx="7" fill="${BLUE}"/><rect x="7" y="7" width="86" height="86" rx="4" fill="none" stroke="${WHITE}" stroke-width="2.5"/>` +
      tg(inner, 50 - 50 * s, 50 - 50 * s, s))

const rectBlue = (w, h, inner) =>
  frame(w, h,
    `<rect x="2" y="2" width="${w - 4}" height="${h - 4}" rx="6" fill="${BLUE}"/><rect x="6" y="6" width="${w - 12}" height="${h - 12}" rx="3" fill="none" stroke="${WHITE}" stroke-width="2"/>` + inner)

const pano = (h, inner) =>
  frame(100, h,
    `<rect x="2" y="2" width="96" height="${h - 4}" rx="5" fill="${WHITE}" stroke="${BLACK}" stroke-width="3"/>` + inner)

const stripes = (id = 'cl') =>
  `<defs><clipPath id="${id}"><circle cx="50" cy="50" r="46"/></clipPath></defs>` +
  `<g clip-path="url(#${id})" stroke="${BLACK}" stroke-width="5">` +
  [-18, 0, 18].map((o) => `<path d="M${o} 100L${100 + o} 0"/>`).join('') + '</g>'

// Disque "fin de ..." : blanc, liseré noir, pictogramme grisé, trois barres noires.
const discEnd = (inner = '', s = 0.56) =>
  frame(100, 100,
    `<circle cx="50" cy="50" r="47" fill="${WHITE}" stroke="${BLACK}" stroke-width="2.5"/>` +
      tg(inner, 50 - 50 * s, 50 - 50 * s, s) + stripes())

const banSlash = (c = RED, w = 11) => `<path d="M10 10L90 90" stroke="${c}" stroke-width="${w}" fill="none"/>`

// ---------------------------------------------------------------- panneaux
const S = {}
const def = (code, frm, over = {}) => { S[code] = { frm, ...over } }

// A : danger (triangle)
const bend = (flip, double) => {
  const d = double ? 'M30 100V82Q30 60 50 56Q70 52 70 34V12' : 'M38 100V60Q38 36 56 28'
  const head = double ? `<path d="M52 14L70 -8L88 14Z" fill="${BLACK}"/>` : `<path d="M50 12L84 30L58 50Z" fill="${BLACK}"/>`
  const inner = `<path d="${d}" stroke="${BLACK}" stroke-width="14" fill="none"/>${head}`
  return flip ? mirror(inner) : inner
}
def('A1a', triangle(bend(false, false)))
def('A1b', triangle(bend(true, false)))
def('A1c', triangle(bend(false, true)))
def('A1d', triangle(bend(true, true)))
def('A2a', triangle(`<path d="M2 56C24 56 28 92 48 92S74 40 98 40" stroke="${BLACK}" stroke-width="10" fill="none"/>`))
def('A2b', triangle(`<path d="M2 84H26Q38 84 46 62Q50 54 54 62Q62 84 74 84H98" stroke="${BLACK}" stroke-width="10" fill="none"/>`))
def('A3', triangle(`<path d="M24 100V70Q24 46 40 26V0M76 100V70Q76 46 60 26V0" stroke="${BLACK}" stroke-width="11" fill="none"/>`))
def('A3a', triangle(`<path d="M28 100V0M76 100V66Q76 44 56 30V0" stroke="${BLACK}" stroke-width="11" fill="none"/>`))
def('A3b', triangle(`<path d="M72 100V0M24 100V66Q24 44 44 30V0" stroke="${BLACK}" stroke-width="11" fill="none"/>`))
def('A4', triangle(tg(car(BLACK, WHITE), 8, 0, 0.84) +
  `<path d="M10 82Q22 70 34 82T58 82T82 82M10 96Q22 84 34 96T58 96T82 96" stroke="${BLACK}" stroke-width="6" fill="none" stroke-linecap="round"/>`))
def('A6', triangle(
  `<path d="M0 54H34V66H0ZM66 54H100V66H66Z" fill="${BLACK}"/>` +
    rot(`<rect x="34" y="46" width="36" height="12" fill="${BLACK}"/>`, -55, 34, 58) +
    `<path d="M0 86Q12 76 25 86T50 86T75 86T100 86" stroke="${BLACK}" stroke-width="6" fill="none"/>`))
def('A7', triangle(
  `<path d="M10 96V10M90 96V10" stroke="${BLACK}" stroke-width="10"/>` +
    `<path d="M10 24H90M10 56H90" stroke="${BLACK}" stroke-width="10"/><path d="M26 24L46 56M54 24L74 56" stroke="${BLACK}" stroke-width="8"/>`))
def('A8', triangle(
  `<rect x="18" y="6" width="64" height="66" rx="10" fill="${BLACK}"/>` +
    `<path d="M28 18H72V42H28Z" fill="${WHITE}"/><circle cx="32" cy="58" r="6" fill="${WHITE}"/><circle cx="68" cy="58" r="6" fill="${WHITE}"/>` +
    `<path d="M10 90H90M24 78L16 96M76 78L84 96" stroke="${BLACK}" stroke-width="6"/>`))
def('A9a', triangle(bus(BLACK, WHITE)))
def('A9b', triangle(tram(BLACK, WHITE)))
def('A13a', triangle(tg(ped(BLACK, 10), 0, 0, 0.95) + tg(ped(BLACK, 12), 46, 32, 0.7)))
def('A13b', triangle(crosswalk(BLACK)))
def('A14', triangle(`<path d="M40 4H60L56 62H44Z" fill="${BLACK}"/><circle cx="50" cy="82" r="9" fill="${BLACK}"/>`))
def('A15a1', triangle(cow(BLACK, WHITE)))
def('A15a2', triangle(mirror(cow(BLACK, WHITE))))
def('A15b', triangle(deer(BLACK)))
def('A15c', triangle(horseRider(BLACK)))
def('A16', triangle(`<path d="M2 22L98 78V94H2Z" fill="${BLACK}"/>` + txt('10%', 72, 52, 30, BLACK)))
def('A17', triangle(
  `<rect x="30" y="0" width="40" height="100" rx="9" fill="${BLACK}"/>` +
    `<circle cx="50" cy="20" r="11" fill="#e01e1e"/><circle cx="50" cy="50" r="11" fill="#ffa800"/><circle cx="50" cy="80" r="11" fill="#1fa84f"/>`))
def('A18', triangle(arrow(30, 4, 0, 92, BLACK, 12, 24, 26) + arrow(72, 96, 180, 92, BLACK, 12, 24, 26)))
def('A19', triangle(
  `<path d="M2 4H36L28 36L42 60V96H2Z" fill="${BLACK}"/>` +
    `<circle cx="66" cy="16" r="10" fill="${BLACK}"/><circle cx="82" cy="44" r="12" fill="${BLACK}"/><circle cx="62" cy="66" r="9" fill="${BLACK}"/>`))
def('A20', triangle(
  `<path d="M0 50H46V74H0Z" fill="${BLACK}"/>` + tg(rot(car(BLACK, WHITE), 22, 50, 50), 46, 10, 0.6) +
    `<path d="M0 88Q12 80 25 88T50 88T75 88T100 88" stroke="${BLACK}" stroke-width="6" fill="none"/>`))
def('A21', triangle(bicycle(BLACK)))
def('A23', triangle(
  `<ellipse cx="50" cy="48" rx="7" ry="44" fill="${BLACK}"/><path d="M50 36L98 62V72L50 58L2 72V62Z" fill="${BLACK}"/>` +
    `<path d="M50 78L74 92V98L50 90L26 98V92Z" fill="${BLACK}"/>`))
def('A24', triangle(
  `<path d="M26 98V6" stroke="${BLACK}" stroke-width="8"/><path d="M28 10L96 20V46L28 56Z" fill="${BLACK}"/>` +
    `<path d="M50 13V53M72 16.5V49" stroke="${WHITE}" stroke-width="6"/>`))

// AB : priorité
const cross = (v, h) =>
  `<path d="M50 4V96" stroke="${BLACK}" stroke-width="${v}"/><path d="M4 50H96" stroke="${BLACK}" stroke-width="${h}"/>`
def('AB1', triangle(cross(14, 14)))
def('AB2', triangle(cross(18, 7)))
const yieldTri = frame(100, 100, `<polygon points="50,90 8,14 92,14" fill="${WHITE}" stroke="${RED}" stroke-width="10" stroke-linejoin="round"/>`)
def('AB3a', yieldTri)
def('AB3b', yieldTri)
const octagon = (p, fill, extra = '') => `<polygon points="${p}" fill="${fill}" ${extra}/>`
def('AB4', frame(100, 100,
  octagon('30,2 70,2 98,30 98,70 70,98 30,98 2,70 2,30', RED) +
    octagon('31,7 69,7 93,31 93,69 69,93 31,93 7,69 7,31', 'none', `stroke="${WHITE}" stroke-width="3"`) +
    txt('STOP', 50, 62, 30, WHITE, 'textLength="68" lengthAdjust="spacingAndGlyphs"')))
const diamond = (f, fill) =>
  `<polygon points="${[[50, 2], [98, 50], [50, 98], [2, 50]].map(([x, y]) => `${50 + (x - 50) * f},${50 + (y - 50) * f}`).join(' ')}" fill="${fill}"/>`
const prio = (extra = '') => frame(100, 100, diamond(1, BLACK) + diamond(0.92, WHITE) + diamond(0.8, YELLOW) + extra)
def('AB6', prio())
def('AB7', prio([-8, 0, 8].map((o) => `<path d="M${32 + o} ${68 + o}L${68 + o} ${32 + o}" stroke="${BLACK}" stroke-width="3"/>`).join('')))
const roundabout = (fg) => {
  const f = (v) => v.toFixed(1)
  let s = ''
  for (const a of [0, 120, 240]) {
    const p = (deg, r) => [50 + r * Math.cos((deg * Math.PI) / 180), 50 + r * Math.sin((deg * Math.PI) / 180)]
    const [x0, y0] = p(a, 34)
    const end = a - 80
    const [x1, y1] = p(end, 34)
    const e = (end * Math.PI) / 180
    const t = [Math.sin(e), -Math.cos(e)]
    const n = [Math.cos(e), Math.sin(e)]
    const tip = [x1 + 15 * t[0], y1 + 15 * t[1]]
    const b1 = [x1 - 11 * n[0] - 2 * t[0], y1 - 11 * n[1] - 2 * t[1]]
    const b2 = [x1 + 11 * n[0] - 2 * t[0], y1 + 11 * n[1] - 2 * t[1]]
    s += `<path d="M${f(x0)} ${f(y0)}A34 34 0 0 0 ${f(x1)} ${f(y1)}" stroke="${fg}" stroke-width="10" fill="none"/>` +
      `<polygon points="${f(tip[0])},${f(tip[1])} ${f(b1[0])},${f(b1[1])} ${f(b2[0])},${f(b2[1])}" fill="${fg}"/>`
  }
  return s
}
def('AB25', triangle(roundabout(BLACK), 0.5, 25, 35))

// B : interdictions (disque à bord rouge)
def('B0', discBan(''))
def('B1', frame(100, 100, `<circle cx="50" cy="50" r="48" fill="${RED}"/><rect x="18" y="41" width="64" height="18" fill="${WHITE}"/>`))
def('B2a', discBan(mirror(hookArrow(BLACK)) + banSlash(), 0.62))
def('B2b', discBan(hookArrow(BLACK) + banSlash(), 0.62))
def('B2c', discBan(uTurn(BLACK) + banSlash(), 0.62))
def('B3', discBan(tg(car(RED, WHITE), 0, 22, 0.5) + tg(car(BLACK, WHITE), 50, 22, 0.5), 0.68))
def('B3a', discBan(tg(truck(RED, WHITE), 0, 22, 0.5) + tg(car(BLACK, WHITE), 50, 22, 0.5), 0.68))
const noParkDisc = (inner) => frame(100, 100,
  `<circle cx="50" cy="50" r="48" fill="${BLUE}"/><circle cx="50" cy="50" r="38" fill="none" stroke="${RED}" stroke-width="10"/>` + inner)
def('B6a1', noParkDisc(`<path d="M22 22L78 78" stroke="${RED}" stroke-width="10"/>`))
def('B6d', noParkDisc(`<path d="M22 22L78 78M78 22L22 78" stroke="${RED}" stroke-width="10"/>`))
def('B6b1', noParkDisc(`<path d="M26 28L74 76" stroke="${RED}" stroke-width="9"/>` +
  txt('ZONE', 50, 78, 13, WHITE, 'textLength="38" lengthAdjust="spacingAndGlyphs"')))
def('B8', discBan(truck(BLACK, WHITE), 0.62))
def('B9a', discBan(ped(BLACK, 10), 0.58))
def('B9b', discBan(bicycle(BLACK), 0.68))
def('B9d', discBan(
  `<path d="M30 22H58L64 44H88V68H30Z" fill="${BLACK}"/>` + wheel(32, 70, 18, BLACK, WHITE) + wheel(78, 74, 11, BLACK, WHITE), 0.66))
def('B9f', discBan(bus(BLACK, WHITE), 0.66))
def('B9g', discBan(scooter(BLACK), 0.68))
def('B9h', discBan(motorbike(BLACK), 0.68))
def('B9i', discBan(
  `<path d="M2 36H40V68H2Z" fill="${BLACK}"/><path d="M40 62H52" stroke="${BLACK}" stroke-width="4"/>` +
    wheel(18, 70, 8, BLACK, WHITE) + tg(car(BLACK, WHITE), 50, 24, 0.52), 0.66))
const measure = (kind, label) => {
  const head = (d) => `<path d="${d}" stroke="${BLACK}" stroke-width="6" fill="${BLACK}"/>`
  if (kind === 'h') {
    return discBan(tg(head('M50 6V74M50 6L38 22H62ZM50 74L38 58H62Z'), -22, 0, 1) + txt(label, 74, 62, 28, BLACK), 0.7)
  }
  const bar = kind === 'w' ? 'M10 28H90M10 28L26 16V40ZM90 28L74 16V40Z' : 'M8 28H92M8 28L24 16V40ZM92 28L76 16V40Z'
  return discBan(head(bar) + txt(label, 50, 80, 34, BLACK), 0.7)
}
def('B10a', measure('l', '10 m'))
def('B11', measure('w', '2 m'))
def('B12', measure('h', '3 m'))
def('B13', discBan(txt('3,5 t', 50, 62, 36, BLACK, 'textLength="80" lengthAdjust="spacingAndGlyphs"'), 0.7))
def('B13a', discBan(txt('7 t', 50, 52, 42, BLACK) + `<path d="M22 66H78M30 66V82M70 66V82" stroke="${BLACK}" stroke-width="6"/>`, 0.7))
const speed = (n) => discBan(txt(String(n), 50, String(n).length > 2 ? 62 : 66, String(n).length > 2 ? 40 : 52, BLACK), 0.7)
def('B14', speed(50))
for (const n of [20, 30, 40, 50, 60, 70, 80, 90, 110, 130]) {
  def(`B14-${n}`, speed(n), { name: `Limitation de vitesse à ${n} km/h`, meaning: `Interdiction de dépasser la vitesse de ${n} km/h.` })
}
def('B15', discBan(arrow(32, 6, 0, 84, RED, 14, 28, 30) + arrow(70, 94, 180, 84, BLACK, 14, 28, 30), 0.7))
def('B16', discBan(horn(BLACK) + banSlash(RED, 9), 0.6))
def('B17', discBan(
  tg(car(BLACK, WHITE), 0, 18, 0.46) + tg(car(BLACK, WHITE), 54, 18, 0.46) +
    `<path d="M4 76H96M4 76L18 66V86ZM96 76L82 66V86Z" stroke="${BLACK}" stroke-width="5" fill="${BLACK}"/>`, 0.74))

// B : obligations (disque bleu)
def('B21-1', discBlue(arrow(94, 50, 90, 84, WHITE, 18, 36, 36)))
def('B21-2', discBlue(arrow(6, 50, -90, 84, WHITE, 18, 36, 36)))
def('B21a1', discBlue(arrow(86, 86, 135, 100, WHITE, 18, 36, 36)))
def('B21a2', discBlue(arrow(14, 86, -135, 100, WHITE, 18, 36, 36)))
def('B21b', discBlue(arrow(50, 4, 0, 96, WHITE, 18, 36, 38)))
def('B21c1', discBlue(hookArrow(WHITE)))
def('B21c2', discBlue(mirror(hookArrow(WHITE))))
const splitArrows = (l, r, up) =>
  `<path d="M50 100V70" stroke="${WHITE}" stroke-width="15"/>` +
  (up ? arrow(50, 6, 0, 66, WHITE, 15, 30, 32) : '') +
  (r ? `<path d="M50 72H70" stroke="${WHITE}" stroke-width="15"/><path d="M66 48L98 72L66 96Z" fill="${WHITE}"/>` : '') +
  (l ? `<path d="M50 72H30" stroke="${WHITE}" stroke-width="15"/><path d="M34 48L2 72L34 96Z" fill="${WHITE}"/>` : '')
def('B21d1', discBlue(splitArrows(false, true, true)))
def('B21d2', discBlue(splitArrows(true, false, true)))
def('B21e', discBlue(splitArrows(true, true, false)))
def('B22a', discBlue(bicycle(WHITE), 0.66))
def('B22b', discBlue(tg(ped(WHITE, 11), 6, 0, 0.9) + tg(ped(WHITE, 11), 46, 30, 0.62), 0.62))
def('B22c', discBlue(horseRider(WHITE), 0.68))
def('B25', discBlue(txt('50', 50, 66, 50, WHITE), 0.84))
const chains =
  `<circle cx="50" cy="50" r="36" fill="none" stroke="${WHITE}" stroke-width="16"/><circle cx="50" cy="50" r="12" fill="${WHITE}"/>` +
    `<path d="M24 24L76 76M76 24L24 76M50 10V90M10 50H90" stroke="${BLUE}" stroke-width="5"/>`
def('B26', discBlue(chains, 0.7))
def('B27a', discBlue(bus(WHITE, BLUE), 0.66))
def('B27b', discBlue(tram(WHITE, BLUE), 0.66))

// B : fins d'interdiction / d'obligation
def('B31', discEnd(''))
def('B33', discEnd(txt('50', 50, 66, 52, GREY), 0.8))
def('B34', discEnd(tg(car(GREY, WHITE), 0, 22, 0.5) + tg(car(GREY, WHITE), 50, 22, 0.5), 0.72))
def('B34a', discEnd(tg(truck(GREY, WHITE), 0, 22, 0.5) + tg(car(GREY, WHITE), 50, 22, 0.5), 0.72))
def('B35', discEnd(horn(GREY), 0.62))
const blueEnd = (pic) => discBlue(pic + `<path d="M12 12L88 88" stroke="${RED}" stroke-width="9"/>`, 0.8)
def('B40', blueEnd(tg(bicycle(WHITE), 12, 12, 0.76)))
def('B41', blueEnd(tg(ped(WHITE, 11), 12, 8, 0.8)))
def('B42', blueEnd(tg(horseRider(WHITE), 10, 10, 0.78)))
def('B43', blueEnd(txt('50', 50, 66, 48, WHITE)))
def('B44', blueEnd(chains))

// B : zones
const zone30 = (grey) => txt('30', 50, 56, 44, grey ? GREY : BLACK) +
  txt('ZONE', 50, 80, 16, grey ? GREY : BLACK, 'textLength="44" lengthAdjust="spacingAndGlyphs"')
def('B30', discBan(zone30(false), 0.74))
def('B51', discEnd(zone30(true), 0.74))

// C : indications (bleu)
def('C1a', squareBlue(txt('P', 50, 82, 90, WHITE), 0.9))
def('C1b', squareBlue(txt('P', 40, 70, 70, WHITE) + tg(clock(WHITE, BLUE), 62, 56, 0.34), 0.9))
def('C1c', squareBlue(txt('P', 38, 72, 70, WHITE) + txt('€', 76, 94, 34, WHITE), 0.9))
def('C4a', squareBlue(txt('50', 50, 68, 54, WHITE), 0.9))
def('C5', squareBlue(txt('TAXI', 50, 62, 30, WHITE, 'textLength="86" lengthAdjust="spacingAndGlyphs"'), 0.9))
def('C6', squareBlue(bus(WHITE, BLUE), 0.7))
def('C12', rectBlue(100, 60, `<path d="M12 22H60V10L90 30L60 50V38H12Z" fill="${WHITE}"/>`))
def('C13a', squareBlue(`<rect x="44" y="30" width="12" height="62" fill="${WHITE}"/><rect x="20" y="14" width="60" height="16" fill="${RED}"/>`, 0.9))
def('C18', squareBlue(arrow(34, 8, 0, 84, WHITE, 14, 26, 28) + arrow(68, 92, 180, 84, RED, 14, 26, 28), 0.84))
const whiteTri = (inner) => squareBlue(`<polygon points="50,10 92,88 8,88" fill="${WHITE}"/>` + tg(inner, 29, 38, 0.42), 0.92)
def('C20a', whiteTri(crosswalk(BLACK)))
def('C20b', whiteTri(bus(BLACK, WHITE)))
def('C20c', whiteTri(tram(BLACK, WHITE)))
def('C24a', rectBlue(100, 70, arrow(28, 12, 0, 48, WHITE, 9, 20, 20) + tg(hookArrow(WHITE), 50, 8, 0.52)))
const roadCar = (extra) => squareBlue(
  `<path d="M24 92L42 10M76 92L58 10" stroke="${WHITE}" stroke-width="5"/>` + tg(car(WHITE, BLUE), 29, 46, 0.42) + extra, 0.9)
def('C107', roadCar(''))
def('C108', roadCar(`<path d="M12 12L88 88" stroke="${RED}" stroke-width="9"/>`))
def('C111', squareBlue(
  `<path d="M12 92V50Q12 12 50 12Q88 12 88 50V92Z" fill="${WHITE}"/><path d="M30 92V52Q30 30 50 30Q70 30 70 52V92Z" fill="${BLUE}"/>` +
    `<path d="M50 92V74M50 66V58" stroke="${WHITE}" stroke-width="4"/>`, 0.9))
def('C113', squareBlue(bicycle(WHITE), 0.72))
def('C114', squareBlue(bicycle(WHITE) + `<path d="M0 0L100 100" stroke="${RED}" stroke-width="9"/>`, 0.72))

// G : croix de Saint-André
const bar = (deg, y, h, w, fill) => `<g transform="rotate(${deg} 50 50)"><rect x="-4" y="${y}" width="108" height="${h}" fill="${fill}"/></g>`
def('G1', frame(100, 100, bar(45, 37, 26, 0, RED) + bar(-45, 37, 26, 0, RED) + bar(45, 42, 16, 0, WHITE) + bar(-45, 42, 16, 0, WHITE)))

// M : panonceaux
const pic = (inner) => tg(inner, 25, 5, 0.5)
def('M1', pano(44, txt('100 m', 50, 31, 26, BLACK, 'textLength="76" lengthAdjust="spacingAndGlyphs"')))
def('M2', pano(52,
  `<path d="M14 14H86M14 14L24 8V20ZM86 14L76 8V20Z" stroke="${BLACK}" stroke-width="3" fill="${BLACK}"/>` +
    txt('200 m', 50, 42, 22, BLACK, 'textLength="72" lengthAdjust="spacingAndGlyphs"')))
def('M4b', pano(60, pic(bus(BLACK, WHITE))))
def('M4c', pano(60, pic(motorbike(BLACK))))
def('M4d1', pano(60, pic(bicycle(BLACK))))
def('M4d2', pano(60, pic(scooter(BLACK))))
def('M4g', pano(60, pic(truck(BLACK, WHITE))))
def('M4p', pano(60, tg(ped(BLACK, 9), 31, 5, 0.52)))
def('M4y', pano(60, pic(horseRider(BLACK))))
def('M6c', pano(60, tg(clock(BLACK, WHITE), 25, 5, 0.5)))
def('M6h', frame(100, 100, `<rect x="2" y="2" width="96" height="96" rx="7" fill="${BLUE}"/>` + tg(wheelchair(WHITE), 17, 17, 0.66)))

// R : feux
def('R11', frame(100, 100,
  `<rect x="28" y="4" width="44" height="92" rx="10" fill="${BLACK}"/>` +
    `<circle cx="50" cy="26" r="12" fill="#e01e1e"/><circle cx="50" cy="50" r="12" fill="#ffa800"/><circle cx="50" cy="74" r="12" fill="#1fa84f"/>`))
def('R12', frame(100, 100,
  `<rect x="26" y="4" width="48" height="92" rx="10" fill="${BLACK}"/>` +
    `<circle cx="50" cy="27" r="19" fill="#2a0a08"/><circle cx="50" cy="73" r="19" fill="#07230f"/>` +
    `<circle cx="50" cy="15" r="4" fill="#e01e1e"/><path d="M50 21V36M50 36L45 46M50 36L55 46M43 26H57" stroke="#e01e1e" stroke-width="4" stroke-linecap="round" fill="none"/>` +
    tg(ped('#1fa84f', 9), 34, 55, 0.32)))

// ---------------------------------------------------------------- ajouts (lot 2)
// B52 / B54 : zones (carré bleu, silhouettes blanches)
const child = (fg, w = 8) =>
  `<circle cx="50" cy="38" r="8" fill="${fg}"/>` +
  `<path d="M50 50L49 72M49 72L40 96M49 72L58 96M50 54L38 66M50 54L62 66" stroke="${fg}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`
def('B52', squareBlue(
  tg(ped(WHITE, 10), -2, 0, 0.5) + tg(child(WHITE, 10), 24, 8, 0.5) +
    tg(car(WHITE, BLUE), 52, 6, 0.44) + tg(bicycle(WHITE), 6, 52, 0.4) +
    `<circle cx="74" cy="74" r="22" fill="${WHITE}" stroke="${RED}" stroke-width="5"/>` + txt('20', 74, 83, 26, BLACK), 0.9))
def('B54', squareBlue(tg(ped(WHITE, 10), 8, 8, 0.84) + tg(child(WHITE, 10), 44, 22, 0.7), 0.9))

// EB10 : entrée d'agglomération (rectangle blanc, bordure rouge, listel blanc, lettres noires)
def('EB10', frame(100, 60,
  `<rect x="1" y="1" width="98" height="58" rx="5" fill="${RED}"/><rect x="7" y="7" width="86" height="46" rx="2" fill="${WHITE}"/>` +
    txt('VILLE', 50, 40, 26, BLACK, 'textLength="72" lengthAdjust="spacingAndGlyphs"')))

// D21a : direction avec distance (rectangle en pointe de flèche ; fond vert ici, bleu ou blanc selon la voirie)
def('D21a', frame(100, 50,
  `<path d="M2 2H78L98 25L78 48H2Z" fill="#00794f" stroke="${WHITE}" stroke-width="2"/>` +
    txt('Ville', 12, 32, 18, WHITE, 'text-anchor="start"').replace('text-anchor="middle" ', '') + txt('12', 64, 32, 18, WHITE)))

// J10 : balise de présignalisation de passage à niveau (3 bandes rouges obliques)
def('J10', frame(40, 100,
  `<defs><clipPath id="jc"><rect x="2" y="2" width="36" height="96"/></clipPath></defs>` +
    `<rect x="2" y="2" width="36" height="96" fill="${WHITE}"/><g clip-path="url(#jc)" fill="${RED}">` +
    [0, 1, 2].map((i) => `<path d="M2 ${84 - i * 28}L38 ${58 - i * 28}V${72 - i * 28}L2 ${98 - i * 28}Z"/>`).join('') +
    `</g><rect x="2" y="2" width="36" height="96" fill="none" stroke="${GREY}" stroke-width="1.5"/>`))

// J7 : manche à air (bandes rouges et blanches sur un mât)
def('J7', frame(100, 100,
  `<defs><clipPath id="jm"><path d="M20 22L96 36V58L20 72Z"/></clipPath></defs>` +
    `<path d="M14 98V8" stroke="${BLACK}" stroke-width="6" stroke-linecap="round"/>` +
    `<g clip-path="url(#jm)"><rect x="20" y="20" width="80" height="54" fill="${WHITE}"/>` +
    [0, 1, 2].map((i) => `<rect x="${20 + i * 30}" y="20" width="15" height="54" fill="${RED}"/>`).join('') + `</g>` +
    `<path d="M20 22L96 36V58L20 72Z" fill="none" stroke="${GREY}" stroke-width="1.5"/>`))

// M : panonceaux (lot 2)
def('M7', pano(100,
  `<path d="M50 8V92" stroke="${BLACK}" stroke-width="16"/><path d="M12 50H88" stroke="${BLACK}" stroke-width="4"/>`))
def('M9b', pano(70, `<path d="M58 8L26 40H46L38 62L74 28H54Z" fill="${RED}"/>`))
def('M9c', pano(60,
  txt('Cédez', 50, 28, 20, BLACK, 'textLength="60" lengthAdjust="spacingAndGlyphs"') +
    txt('le passage', 50, 50, 17, BLACK, 'textLength="76" lengthAdjust="spacingAndGlyphs"')))
def('M9d', pano(50, `<path d="M10 40L28 14H72L90 40Z" fill="${BLACK}"/>`))
def('M6a', pano(60,
  tg(truck(BLACK, WHITE), 4, 14, 0.5) +
    `<path d="M40 40L66 22" stroke="${BLACK}" stroke-width="3.5" stroke-linecap="round"/>` +
    rot(tg(car(BLACK, WHITE), 54, 8, 0.4), -18, 70, 22)))

// R17 : signal pour véhicules de transport en commun (trois feux blancs)
def('R17', frame(100, 100,
  `<rect x="26" y="4" width="48" height="92" rx="10" fill="${BLACK}"/>` +
    `<rect x="36" y="16" width="28" height="8" rx="2" fill="${WHITE}"/><circle cx="50" cy="50" r="10" fill="${WHITE}"/>` +
    `<rect x="46" y="68" width="8" height="20" rx="2" fill="${WHITE}"/>`))

// ---------------------------------------------------------------- sortie
const catalogEntry = (code) => byCode.get(code.replace(/-\d+$/, '')) ?? byCode.get(code)

function render(code) {
  const { frm, name, meaning } = S[code]
  const base = catalogEntry(code)
  const title = name ?? base.name
  const desc = meaning ?? base.meaning ?? title
  const [w, h] = frm.vb
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img">` +
    `<title>${esc(title)}</title><desc>${esc(desc)}</desc>${frm.body}</svg>\n`
}

mkdirSync(OUT, { recursive: true })
for (const f of readdirSync(OUT)) if (f.endsWith('.svg')) unlinkSync(join(OUT, f))

const index = []
for (const code of Object.keys(S)) {
  const entry = catalogEntry(code)
  if (!entry) throw new Error(`Code inconnu du catalogue : ${code}`)
  writeFileSync(join(OUT, `${code}.svg`), render(code))
  index.push({ code, name: S[code].name ?? entry.name, file: `/signs/${code}.svg` })
}
writeFileSync(join(OUT, 'index.json'), JSON.stringify(index, null, 1) + '\n')

const SCOPE = /^(A|AB|B|C|M|R|G)\d/
const missing = CATALOG.filter((s) => s.code && SCOPE.test(s.code) && !S[s.code])
const lines = [
  '# Panneaux non générés',
  '',
  'Pictogramme trop complexe, ambigu ou impossible à rendre fidèlement en formes simples : omis volontairement plutôt que dessiné de façon trompeuse.',
  '',
  ...missing.map((s) => `- ${s.code} : ${s.name.slice(0, 90).replace(/\s+/g, ' ')}`),
  '',
]
writeFileSync(join(OUT, 'MISSING.md'), lines.join('\n'))
console.log(`${index.length} SVG générés, ${missing.length} manquants (dans le périmètre)`)
