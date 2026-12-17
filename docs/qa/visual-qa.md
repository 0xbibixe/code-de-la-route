# Visual and accessibility QA (Task 7, loop C)

Date: 2026-12-16. Branch `feat/vqa`, built with `npm run build`, served with `npx vite preview`,
driven by Playwright Chromium (headless, device scale 1, `fr-FR`).

## Method

- Viewports: 320x640, 390x844, 1280x800, each in light and dark (`colorScheme`), plus
  `prefers-reduced-motion: reduce` and the in-app "Réduire les animations" setting.
- State seeded through localStorage before load: `pocket-academy` (persisted learner store, version 1),
  `pocket-academy-onboarded`, `pocket-academy-daily`. Two learners: empty, and "in progress"
  (12 lessons of *Créer avec la Claude API*, *Claude 101* finished and quiz declared passed,
  5-day streak, 5 of 14 achievements, 8 questions due for review). Zero hearts for the practice sheet.
- Every screen was looked at (image review), with the design-critique criteria: hierarchy, spacing,
  consistency, tap targets >= 44px, contrast AA, no overflow, truncation, long French strings,
  dark mode correctness.
- axe-core 4.13.0 injected on every captured state (tags wcag2a, wcag2aa, wcag21a/aa, wcag22aa,
  best-practice). `@axe-core/playwright` is not installed and nothing was installed: the copy of
  `axe-core` from the local npm cache (lighthouse) was injected with `page.addScriptTag`.
- Automated extra checks per state: horizontal overflow, clipped text, interactive elements under 44x44,
  page errors, running animations under reduced motion.
- Keyboard-only pass on the lesson player (Tab order, digits, Enter to check and continue, Escape,
  focus visibility, live region text).

## Screens checked (x 6 viewport/theme combos)

| Screen | States |
| --- | --- |
| Welcome | first run, goal choice |
| Home | empty learner; in progress (goal ring, continue card, streak, readiness) |
| Catalogue | default; filtered (Débutant + quiz officiel); no result |
| Course path | *Créer avec la Claude API* (67 lessons) top, middle, bottom; *Claude 101* with gold badge (passed); new course |
| Lesson player | mcq, truefalse, blank, order, match: idle, selected, correct and wrong feedback |
| Long text | longest mcq (scenario + 4 long choices) and longest match (via Révision), idle and wrong feedback |
| Result | lesson finished, new achievement |
| Review | due questions (practice mode); nothing due |
| Profile, Achievements (5 earned, 9 locked), Settings (switches, theme) | |
| Sheets | 0 hearts practice sheet, quit sheet (Escape) |
| PWA | install card (`beforeinstallprompt` simulated), "Hors-ligne prêt" toast (real service worker), offline reload |
| Reduced motion | OS setting and in-app setting, home + whole lesson + result |

Final screenshots: `docs/screenshots/final/` (58 files, 1x, 128-colour PNG, 1.6 MB, cropped to the viewport).

## Results

**axe: 192 states, 0 violations of any impact after fixes** (before: 1 serious rule on every blank
question, `aria-prohibited-attr`). No colour-contrast finding in light or dark.

## Defects found and fixed (10)

| # | Screen | Defect | Fix | Commit |
| --- | --- | --- | --- | --- |
| 1 | Player, blank | `aria-label` on a generic `span` (axe serious, label ignored by AT) | gap named by hidden text "(espace à compléter)" | d16ee54 |
| 2 | Player, order | Keyboard focus lost to `<body>` when a focused step moved between lists | focus goes to the next step of the same list; when the bank empties, to the "Votre ordre" list so Enter checks | d16ee54 |
| 3 | Player, order | Graded steps shown by colour only, still labelled "Retirer" | ✓ / ✗ glyph and name "n. étape (bien placée / mal placée)" | d16ee54 |
| 4 | Player, match | Mid-word breaks ("Contextualis-ation", "représentatio-n") from `overflow-wrap: anywhere` and an inline pair number | pair number as a corner badge, `break-word` + `hyphens: auto` (lang fr), tighter padding at 320px | d16ee54 |
| 5 | Player feedback | Long solutions (match) made the bar taller than a 320x640 screen | verdict capped at 45dvh, scrollable and keyboard-focusable (name "Correction"), mascot hidden at <= 360px | a4ab44a |
| 6 | Result | "Nouveau succès" was a bare indented list | each achievement with its medal | 459a1e6 |
| 7 | Settings 320px | Goal tiles wrapped 3 + 1 (orphan "50 XP") | narrower tracks under 360px, one row | a3b4f09 |
| 8 | Course path | Lesson title touching a right-swung disc and its glow | 12px gap | a3b4f09 |
| 9 | Course passed 320px | Medal + title + mascot squeezed "Quiz officiel réussi" to one word per line | mascot hidden under 360px | a3b4f09 |
| 10 | Top bar 320px, Home | Logo link 28x44; continue-card course link 20px tall | 44px minimum width; 44px hit area around the link | a3b4f09 |

Also: Review empty state said "Vous êtes à jour" in a "tu" app; now "Tu es à jour".

## Keyboard and screen reader pass (player)

- On each question the exercise section takes focus (named by the exercise kind); Tab goes through the
  options in visual order, then the close button. Digits 1-n pick an option.
- Enter checks, then Enter continues; "Continuer" receives focus with a visible 3px outline and is
  described by the verdict text. The polite live region announces "Correct !" / "Pas tout à fait",
  the right answer and the explanation.
- Escape opens the quit sheet; focus is trapped between "Rester" and "Quitter".
- The result heading takes focus at the end of the lesson.

## Reduced motion

With `prefers-reduced-motion: reduce` and with the in-app setting, no CSS animation runs on home,
during a whole lesson (feedback, heart loss, progress) or on the result screen; the progress fill
transition is effectively 0.

## Residual issues (not fixed)

- Register: the lesson player and its sheets say "vous" ("Choisissez la bonne réponse", "Touchez…",
  "Votre progression…") while the rest of the app says "tu". The exercise labels are also the section
  accessible names used by `tests/e2e/offline.spec.ts` (owned by another branch), so the change must be
  made together with that spec.
- "Touchez" hints are touch-specific on desktop.
- Settings switches are 64x36 visually; their hit area is extended to 48px by a pseudo-element, so the
  automated small-target flag is a false positive.
- The match solution in the feedback bar is one long run-on line ("a = b ; c = d"); a list would read
  better but changes `correctAnswerText` used by the player tests.
- The register warning `service worker non enregistré` in the console comes from the QA harness blocking
  service workers, not from the app.
