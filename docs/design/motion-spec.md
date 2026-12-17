# Permis Pocket — la mascotte & motion spec

Figma: **Permis Pocket — la mascotte & Motion** — https://www.figma.com/design/hvMikPTlNAYnDtjiXV2PxL
(draft in the "Gnags" team; private).

| Page | Key node | What |
| --- | --- | --- |
| a · la mascotte | `1:127` sheet, `1:130` component set `la mascotte` (variant `mood`), `7:455` header icon | 7 moods + icon, previews at 160 px / 24 px, light and dark |
| b · Emblèmes de parcours | `3:447` sheet, `3:683` component set `Track emblem` (`track` × `state`) | 7 tracks × unlocked / locked / gold, 96 px |
| c · Succès | `3:826` sheet, `3:906` component set `Achievement` (`id`) | 7 medals, 64 px |
| d · Motion | one top-level frame per animation (ids below) | keyframed in Figma Motion; each frame owns its timeline |
| e · Motion spec | `6:447` | this table, in French |

Code that implements it:

- `src/assets/motion/durations.ts` — `DURATIONS` (ms) + `seconds(key)`
- `src/assets/motion/easings.ts` — `EASE` (bezier tuples for framer-motion), `EASE_CSS`, `SPRINGS`
- `src/assets/motion/keyframes.css` — `@keyframes pa-*` + `.pa-anim-*` trigger classes + reduced-motion overrides
- `src/assets/{mascot,tracks,achievements,motion}/index.ts` — typed asset URL maps
- `dev/mascot-preview.html` — standalone preview (open the file in a browser)
- **Figma is the source of truth for the SVGs** (file `QYEKOt8jpyX7tzpRz5BiFB`, pages Mascot / Tracks / Achievements / Motion; frames named exactly like the files, exported with `exportAsync({format:'SVG_STRING'})`). `docs/design/tools/art.mjs` + `build-assets.mjs` are the legacy generator: it refuses to run without `FORCE_REGEN_ASSETS=1` because it would overwrite the Figma exports (the `index.ts` files are unchanged).

Values were authored in Figma Motion and read back with `get_motion_context` (e.g. `4:455` returned
`scale [1, 1.35, 0.95, 1]`, `times [0, .233, .433, .667]` over a 900 ms timeline and the
`[0.34, 1.56, 0.64, 1]` pop curve, matching this doc). Figma timelines loop for preview; in the app every
animation is one-shot unless marked ∞.

## Easing vocabulary

| Name | CSS | framer-motion | Use |
| --- | --- | --- | --- |
| `out` | `cubic-bezier(0.2, 0.8, 0.2, 1)` (= `--ease-out` token) | `EASE.out` | entrances, fills |
| `pop` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | `EASE.pop` or `SPRINGS.pop` (`stiffness 520, damping 20`) | overshoot pops |
| `burst` | `cubic-bezier(0.15, 0.7, 0.3, 1)` | `EASE.burst` | confetti, halos, radial sparks |
| `inOut` | `cubic-bezier(0.42, 0, 0.58, 1)` | `EASE.inOut` | loops, shakes |
| `in` | `cubic-bezier(0.42, 0, 1, 1)` | `EASE.in` | gravity, exits |

## Global reduced-motion rule

Under `@media (prefers-reduced-motion: reduce)` (already in `keyframes.css`):
loops and decorative motion stop (static resting state); particles, halos and shines are hidden;
entrances become a 160 ms opacity fade; state changes jump to their final value
(heart dimmed, lock gone, ring full, progress width set without transition).
In framer-motion use `useReducedMotion()` and swap to `{ opacity: [0, 1] }, { duration: 0.16 }` or no animation.

---

## 1. Streak flame flicker — `pa-flame-flicker`

- **Purpose**: the streak flame in the header feels alive without demanding attention.
- **Trigger**: always, while the streak flame is visible and the streak is active (count > 0). Use `motion/flame-off.svg`, static, when the streak is 0.
- **Duration / easing**: 1600 ms, infinite, `inOut`.
- **Keyframes**: `scaleY 1 → 1.06 → 0.96 → 1.03 → 1`, `rotate 0 → 2° → -1.5° → 1° → 0` at 0/25/50/75/100 %. CSS pivot `transform-origin: 50% 100%` (the flame grows from its base; Figma's preview pivots at centre).
- **framer-motion**: `animate={{ scaleY: [1, 1.06, 0.96, 1.03, 1], rotate: [0, 2, -1.5, 1, 0] }} transition={{ duration: 1.6, ease: EASE.inOut, repeat: Infinity }} style={{ originY: 1 }}`
- **Reduced motion**: static.
- **Asset**: `src/assets/motion/flame.svg`. **Figma**: frame `4:449`, layer `flame 4:451`.

## 2. Streak increment pop — `pa-pop` + `pa-pop-ring` + `pa-roll-in`

- **Purpose**: celebrate the streak going up (end-of-lesson sequence, step after XP).
- **Trigger**: `streak.count` increments.
- **Duration / easing**: flame pop 600 ms `out` (overshoot is in the keyframes); ring 550 ms `burst` (starts at +45 ms); new number roll-in 300 ms `pop`.
- **Keyframes**: flame `scale 1 → 1.35 (35 %) → 0.95 (65 %) → 1`; ring `scale 0.6 → 1.5`, `opacity 0 → 0.9 (12 %) → 0`; number `translateY 14px → 0`, `opacity 0 → 1`.
- **framer-motion**: `animate={{ scale: [1, 1.35, 0.95, 1] }} transition={{ duration: 0.6, times: [0, 0.35, 0.65, 1], ease: EASE.out }}`
- **Reduced motion**: number fades in (160 ms); flame and ring static.
- **Asset**: `motion/flame.svg`. **Figma**: frame `4:455` (`ring 4:457`, `flame 4:458`, `count 4:462`).

## 3. XP count-up pulse — `pa-pulse` + `pa-float-up`

- **Purpose**: make earned XP tangible on the result screen and in the header.
- **Trigger**: lesson complete (result screen), XP total changes.
- **Duration / easing**: count-up 700 ms (JS `requestAnimationFrame`, ease-out cubic `1 - (1 - p)^3`), then chip pulse 300 ms `out`; floating "+n" 900 ms `out` (starts with the count-up).
- **Keyframes**: chip `scale 1 → 1.12 (40 %) → 1`; "+n" `translateY 8px → -28px`, `opacity 0 → 1 (17 %) → 1 (78 %) → 0`.
- **framer-motion**: `useMotionValue` + `animate(value, to, { duration: 0.7, ease: EASE.out })`, then `controls.start({ scale: [1, 1.12, 1], transition: { duration: 0.3 } })`.
- **Reduced motion**: show final value immediately; "+n" fades in, no float; no pulse.
- **Asset**: `motion/xp.svg`. **Figma**: frame `4:463` (`chip 4:465`, `gain 4:471`).

## 4. Feedback bar entrance — `pa-feedback-in` / `pa-feedback-wrong`

- **Purpose**: immediate verdict after "Vérifier"; the wrong state is gentle, never punitive.
- **Trigger**: answer checked → correct (`.pa-anim-feedback-in`) or wrong (`.pa-anim-feedback-wrong`).
- **Duration / easing**: entrance 320 ms `out`; wrong adds a 360 ms `inOut` shake starting at 320 ms.
- **Keyframes**: `translateY 100% → 0`, `opacity 0 → 1` (by 38 %); shake `translateX 0, -6, 6, -4, 4, 0 px` at 0/20/40/60/80/100 %.
- **framer-motion**: `initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.32, ease: EASE.out }}`; wrong: then `x: [0, -6, 6, -4, 4, 0]`, `{ duration: 0.36, ease: EASE.inOut }`.
- **Reduced motion**: opacity fade 160 ms, no slide, no shake.
- **Asset**: none (UI bar); pair the wrong state with `mascot/sad.svg` (encouraging face). **Figma**: frames `4:472` (bar `4:474`) and `4:477` (bar `4:479`).

## 5. Lesson-complete confetti burst + spark rain — `pa-confetti`, `pa-spark-fall`, `pa-jump`

- **Purpose**: the big moment of the session (result screen, la mascotte `celebrate`).
- **Trigger**: lesson complete (first frame of the result screen). Not on practice/review sessions.
- **Duration / easing**: 16 confetti × 1000 ms `burst`, all start at 0; 8 sparks × 1000 ms `in`, delays `300 + ((i*3) % 8) * 80` ms; mascot jump 700 ms.
- **Keyframes**: confetti `i`: angle `i * 22.5° ± 6–9°`, distance `95 + (i*37 % 50)` px, `dx = cos·d`, `dy = sin·d·0.8`; `translate(0,0) → (dx·0.95, dy) at 55 % → (dx, dy + 34px) at 100 %` (gravity), `rotate 0 → ±(200 + 23i)°`, `opacity 0 → 1 (4 %) … 1 (70 %) → 0`. Per particle set `--pa-dx`, `--pa-dy`, `--pa-rot`. Sparks: `translateY 0 → --pa-fall (300px)`, `rotate 0 → 180°`, fade in 10 %, out after 80 %. Mascot jump: `translateY 0 → -18px (36 %, out) → 0 (71 %, in)`, landing squash `scale(1.06, 0.92)` at 83 %, origin bottom centre.
- **Colours**: `#FF8A2B #FFD36B #9D96FF #FF6B8B #4FD3A6 #FFFFFF`, rectangles 10×5 (radius 1.5) and dots 8×8.
- **Library note**: CSS is enough for 16–24 particles; if you want more, `canvas-confetti` is the usual choice (respect reduced motion yourself).
- **Reduced motion**: no particles at all (hidden); mascot static `celebrate`.
- **Assets**: `motion/spark.svg`, `mascot/celebrate.svg`. **Figma**: frame `4:482` (`mascot 4:484`, `c0..c15 4:504–4:519`, `s0..s7 4:520–4:534`).

## 6. Progress bar fill — `.pa-progress-fill` + `pa-shine`

- **Purpose**: show lesson progress after each validated question.
- **Trigger**: question answered (progress fraction changes).
- **Duration / easing**: 600 ms `out` (CSS transition on `width`, or `transform: scaleX` with `transform-origin: left`); shine 500 ms `inOut`, delayed 600 ms.
- **Keyframes**: width old % → new %; shine `translateX 0 → --pa-shine-distance`, `opacity 0 → 0.6 (20 %) → 0`.
- **framer-motion**: `animate={{ scaleX: progress }} style={{ originX: 0 }} transition={{ duration: 0.6, ease: EASE.out }}`.
- **Reduced motion**: width jumps (no transition), no shine.
- **Figma**: frame `4:536` (`fill 4:539` animates `WIDTH 56 → 224`, `shine 4:540`).

## 7. Path node unlock pop — `pa-unlock`, `pa-unlock-lock`, `pa-halo`

- **Purpose**: the next lesson node on the path becomes available.
- **Trigger**: returning to the path after completing the previous lesson (play once per newly unlocked node).
- **Duration / easing**: lock out 200 ms `in`; node 620 ms `pop` (overshoot built into keyframes); halo 500 ms `burst`, delayed 250 ms.
- **Keyframes**: lock `scale 1 → 0.6`, `opacity 1 → 0`; node `scale 1 → 0.85 (32 %) → 1.18 (73 %) → 1`, colour grey `#C9C5E3` → indigo `#3B31C4` between 32 % and 73 % (CSS uses `filter: grayscale(1 → 0)` so the same markup works); glyph `opacity 0 → 1`, `scale 0.4 → 1.15 → 1`; halo `scale 0.8 → 1.4`, `opacity 0 → 0.5 → 0`.
- **Reduced motion**: final unlocked state immediately, lock removed, no scale, no halo.
- **Assets**: path node glyphs / `tracks/*` emblems. **Figma**: frame `4:541` (`node 4:544` incl. animated fill, `lock 4:547`, `glyph 4:545`, `halo 4:543`).

## 8. Heart loss shake — `pa-heart-loss`

- **Purpose**: signal a lost heart gently (the product direction avoids punitive hearts; keep it soft).
- **Trigger**: wrong answer when hearts are enabled.
- **Duration / easing**: 620 ms total, `inOut`: shake 0–420 ms, dim 420–620 ms.
- **Keyframes**: `translateX 0, -4, 4, -3, 3, 0 px` (0/11/23/34/45/68 %), then `scale 1 → 0.85`, `opacity 1 → 0.35`.
- **Reduced motion**: no shake; heart set to `opacity 0.35` directly.
- **Asset**: `motion/heart.svg`. **Figma**: frame `4:551` (`heart 4:559`).

## 9. Daily-goal ring completion burst — `pa-ring-fill`, `pa-ring-pulse`, `pa-burst`

- **Purpose**: daily goal reached (end-of-lesson sequence, after streak).
- **Trigger**: daily XP ≥ daily goal for the first time today.
- **Duration / easing**: fill 700 ms `out`; then ring pulse 300 ms `out` and 8 sparks × 500 ms `burst`, both delayed ~700 ms; check mark pops (`pop`) 250 ms.
- **Keyframes**: ring `<circle pathLength="1" stroke-dasharray="1">` `stroke-dashoffset (1 - oldProgress) → 0` (set `--pa-ring-from`); wrapper `scale 1 → 1.1 → 1`; spark `i` at `angle = i·45° - 90°`, `translate 0 → 82px` along the angle, `scale 0.4 → 1`, `opacity 0 → 1 (16 %) → 0`. Rotate the SVG -90° so the stroke starts at 12 o'clock; put the pulse on a wrapper so it does not override that rotation.
- **Reduced motion**: ring shown full, check static, no sparks.
- **Asset**: `motion/spark.svg`. **Figma**: frame `4:562` (`arc` vector inside `4:565` animates `PATH_TRIM_END 0.65 → 1`, `check 4:567`, sparks `b0..b7 4:569–4:583`).

## 10. la mascotte loops — `pa-bob`, `pa-sway`, `pa-breathe`, `pa-jump`

| Mood | Loop | Duration / easing | Keyframes |
| --- | --- | --- | --- |
| idle, happy, proud | `pa-bob` | 2400 ms ∞ `inOut` | `translateY 0 → -5px → 0` |
| thinking | `pa-sway` | 2400 ms ∞ `inOut`, origin 50 % 90 % | `rotate 0 → 3° → -3° → 0` |
| sleepy, sad (encouraging) | `pa-breathe` | 2400 ms ∞ `inOut`, origin 50 % 90 % | `scale 1 → 1.04 → 1` |
| celebrate | `pa-jump` (one shot) / `pa-jump-loop` (×3) | 700 ms | see §5 |

- **Triggers**: idle on home; happy on correct answer; sad (encouraging) on wrong answer; thinking while loading / on hint; sleepy on the "série en danger" reminder; celebrate on lesson complete; proud (gold) on course passed.
- **Reduced motion**: static mood image.
- **Assets**: `src/assets/mascot/<mood>.svg` (`MOOD_URLS`); `mascot/icon.svg` (`MASCOT_ICON_URL`) for ≤ 32 px. **Figma**: frame `4:585` (`bob 4:587`, `sway 4:602`, `breathe 4:622`, `jump 4:635`).

## 11. Sparkle twinkle — `pa-twinkle`

- **Purpose**: decorative sparkles around gold/proud states and empty states.
- **Trigger**: always while visible (keep ≤ 4 on screen).
- **Duration / easing**: 1200 ms ∞ `inOut`; stagger siblings by 300 ms (`animation-delay`).
- **Keyframes**: `scale 0.6 → 1 → 0.6`, `opacity 0.4 → 1 → 0.4`, `rotate 0 → -90°` (the 4-point spark is 90° symmetric so the loop is seamless).
- **Reduced motion**: static.
- **Asset**: `motion/spark.svg`. **Figma**: frame `4:655` (`tw0..tw3`).

---

## Asset notes for the integrator

- All SVGs: `viewBox` set, no `<text>`, no raster, no external refs, 0.2–2 KB each. Gradient ids are prefixed per file (`pa-<mood>-b`, `pa-<track>-<state>`, `pa-ach-<id>`) so several can be inlined on one page.
- Brand colours are baked in on purpose (the mascot and emblems look the same in light and dark). Measured contrast (WCAG): emblem glyph white on indigo 6.4:1, gold glyph 5.9–9.4:1, orange accent on indigo 5.7:1, lock badge 7.8:1, face ink on body 4.5–5.2:1. Locked glyphs are deliberately faint (2.3:1, disabled state); the lock badge carries the meaning, and the UI must also say "verrouillé" in text/aria. On the dark background the indigo tile edge is 2.8:1, so the white glyph, not the tile outline, identifies the emblem. The only theme-sensitive fill is the mascot's ground shadow, which uses `currentColor` at 10–12 % opacity: it follows the text colour when the SVG is inlined, and falls back to black (visible on light, invisible on dark) when used through `<img>`.
- Sizes: mascot designed for 160 px (result) down to 48 px; for the 24 px header use `mascot/icon.svg` (head-only, short crest, ~35 % larger face at the same size).
- Track achievements `track-<id>` (from `src/engine/achievements.ts`) have no dedicated medal: use `TRACK_EMBLEM_URLS[id].gold`.
- Mood `sad` keeps the existing `MascotMood` key from `Mascot.tsx`; it is drawn as encouraging (raised soft brows, small smile, waving arm), never mocking.
