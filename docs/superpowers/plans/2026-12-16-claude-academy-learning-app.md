# Claude Academy Learning App Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mobile-first French PWA that turns all 30 Claude Academy courses into gamified lessons (path, XP, streak, hearts, SRS review) with a deep link to each official quiz.

**Architecture:** Vite + React + TS static app. Pure immutable engine (`src/engine`), zustand persisted store, content as validated JSON (`src/content/courses/<slug>.json`), CSS-variable design system. Tasks run in parallel git worktrees on separate branches, merged into `mobile-claude-certification-learning` in the order given.

**Tech Stack:** Vite 6, React 19, TypeScript (strict), zod, zustand (persist), react-router-dom, framer-motion, vite-plugin-pwa, Vitest + Testing Library, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-16-claude-academy-learning-app-design.md`

## Global Constraints

- UI and content in French. Working app name: "Pocket Academy" (my call; own mascot "Étincelle", a spark; palette not Duolingo green).
- No backend, no login, no write to Anthropic account. "Réussi" is a local self-report only.
- No Duolingo code/assets/name/mascot. No verbatim Academy text: questions are original paraphrases.
- All 30 courses from https://academy.claude.com/fr/courses; `lessonCountOfficial` per course must equal the lesson count in the JSON.
- Immutability: engine functions return new objects, never mutate input.
- Files < 800 lines, functions < 50 lines. Coverage >= 80% on `src/engine`.
- Works offline after first load; usable at 320px width; tap targets >= 44px; WCAG AA contrast; `prefers-reduced-motion` respected.

## Review Focus

- Lesson page gated or unfetchable: course gets `partial: true`, questions stay title/topic-level, UI shows "contenu partiel", validator still passes.
- Hearts at 0: lesson start blocked with a clear way out (practice mode, no XP, restores 1 heart per 5 correct); never a dead end.
- Streak across midnight, DST change, timezone change and a clock set backwards: streak never goes negative, never double-counts a day.
- Corrupt or older-version localStorage: app boots with reset/migrated state, no white screen.
- Bad content: duplicate choices, `answerIndex` out of range, `order` with duplicate items, empty `pairs`: validator fails the build with file + question id.
- Very long French titles (e.g. "Déployer Claude Enterprise en toute confiance : …") must wrap, not overflow, at 320px.

---

## Branches / worktrees

Create from `mobile-claude-certification-learning` with `git worktree add ../wt-<name> -b feat/<name>`:
`foundation` (Task 1, done first, merged first), then in parallel `engine` (T2), `ui-shell` (T3), `player` (T4), `content-a..g` (T5), then `pwa` (T6) and `qa` (T7) after merges.

### Task 1: Foundation, schema, validator (branch `foundation`)

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `src/main.tsx`, `src/content/schema.ts`, `src/content/catalog.ts`, `src/content/index.ts`, `scripts/validate-content.ts`, `tests/content/schema.test.ts`, `src/content/courses/.gitkeep`

**Interfaces:**
- Produces (`src/content/schema.ts`, zod-inferred):
  - `Question = Mcq | TrueFalse | Blank | Order | Match`, all with `id: string` (`<course>.<lessonIdx>.<n>`), `type`, `prompt: string`, `explanation: string`.
    - `Mcq {type:'mcq', choices: string[2..5], answerIndex: number, context?: string}`
    - `TrueFalse {type:'truefalse', answer: boolean}`
    - `Blank {type:'blank', prompt contains '___', options: string[2..5], answerIndex: number}`
    - `Order {type:'order', items: string[3..6]}` (stored in correct order, shuffled at play time)
    - `Match {type:'match', pairs: {left:string,right:string}[3..5]}`
  - `Lesson {id, title, summary (<=240 chars), keyPoints: string[3..6], questions: Question[] (>=5)}`
  - `Course {slug, title, url, track: Track, level: 'debutant'|'intermediaire'|'avance', durationMin: number|null, hasQuiz: boolean, hasBadge: boolean, lessonCountOfficial: number, partial: boolean, lessons: Lesson[]}`
  - `Track = 'fondamentaux'|'claude-code'|'api'|'agents-mcp'|'cloud'|'ai-fluency'|'entreprise'`
- Produces: `COURSE_CATALOG: CatalogEntry[]` (30 entries: slug, title, url, track, level, durationMin, hasQuiz, hasBadge, lessonCountOfficial) in `catalog.ts`, filled from the Academy listing (table in spec recon); `loadCourses(): Course[]` in `index.ts` (import.meta.glob of `courses/*.json`, zod-parsed); `validateCourse(c: Course): string[]` returns error messages.

- [ ] **Step 1: Failing tests** in `tests/content/schema.test.ts`: `rejects mcq with answerIndex out of range`, `rejects mcq with duplicate choices`, `rejects order with duplicate items`, `rejects blank without ___`, `rejects lesson with 4 questions`, `accepts a valid course`.
- [ ] **Step 2: Run** `npx vitest run tests/content` — Expected: FAIL (module missing).
- [ ] **Step 3: Scaffold** Vite React-TS app (npm), add deps, strict tsconfig, implement `schema.ts` (zod `superRefine` for the rules above) and `validateCourse`.
- [ ] **Step 4: Implement `catalog.ts`** with the 30 courses: track mapping — fondamentaux: claude-101, ai-fluency-framework-foundations, ai-capabilities-and-limitations; claude-code: claude-code-101, claude-code-in-action; agents-mcp: introduction-to-subagents, introduction-to-agent-skills, introduction-to-model-context-protocol, model-context-protocol-advanced-topics, building-effective-human-agent-teams, introduction-to-claude-cowork, introduction-to-claude-tag; api: claude-platform-101, building-with-the-claude-api, tool-use-with-the-messages-api, introduction-to-evals; cloud: claude-with-amazon-bedrock, claude-with-google-cloud-s-vertex-ai; entreprise: deploying-claude-enterprise-with-confidence, ai-native-sdlc-playbook; ai-fluency: the 9 "AI Fluency, pour …" courses + scientists.
- [ ] **Step 5: `scripts/validate-content.ts`** (run via `npm run validate:content`): fails if any catalog slug lacks a JSON, JSON count != lessonCountOfficial, schema errors, or an unknown slug file exists; prints per-course table (lessons, questions, partial).
- [ ] **Step 6: Run** `npx vitest run && npx tsc --noEmit` — Expected: PASS. `npm run validate:content` — Expected: FAIL listing 30 missing courses (correct at this stage).
- [ ] **Step 7: Commit** `feat: scaffold app, content schema, catalog, validator`.

### Task 2: Engine and store (branch `engine`, needs Task 1)

**Files:**
- Create: `src/engine/{grade,session,xp,hearts,streak,srs,achievements,types}.ts`, `src/store/useLearner.ts`, `src/store/migrate.ts`, `tests/engine/*.test.ts`

**Interfaces:**
- Consumes: `Question`, `Lesson`, `Course` from `src/content/schema.ts`.
- Produces:
  - `type Answer = number | boolean | string[] | Record<string,string>` (index / true-false / ordered items / left→right map)
  - `gradeAnswer(q: Question, a: Answer): boolean`
  - `buildSession(lesson: Lesson, boxes: Record<string, 1|2|3|4|5>, rng: () => number): Question[]` — 8 questions: unseen/low-box first, mix of types, no immediate repeat of type when avoidable.
  - `xpForSession(i: {correct:number,total:number,streakDays:number,practice:boolean}): number` — 10 base + 2 per correct, +5 perfect, +min(streakDays,10), 0 if practice.
  - `loseHeart(h: Hearts, now: number): Hearts`, `regenHearts(h: Hearts, now: number): Hearts` (max 5, +1 per 30 min), `practiceReward(h: Hearts, correctCount: number): Hearts` (+1 per 5 correct).
  - `touchStreak(s: Streak, now: number, tz: string): Streak` (local-day based via `Intl`, ignores `now` earlier than `lastDay`), `useFreeze`.
  - `nextBox(box, correct): box` (Leitner 1–5; wrong → 1), `dueQuestionIds(boxes, lastSeen, now): string[]` (intervals 0,1,3,7,21 days).
  - `evaluateAchievements(state: LearnerState): string[]` (ids newly unlocked) — at least: first lesson, 3/7/30-day streak, first course finished, perfect lesson, 100 questions, track completed.
  - `LearnerState {version:1, xp, hearts, streak, boxes, lastSeen, lessonDone: Record<string,{score:number,at:number}>, coursePassed: Record<string,number>, achievements: string[], settings:{dailyGoalXp:number,sound:boolean,reducedMotion:boolean}}`
  - zustand store `useLearner` with actions `completeLesson`, `answerQuestion`, `markCoursePassed(slug)`, `resetAll`; `migrate(raw: unknown): LearnerState` returns fresh state on corrupt/unknown version.

- [ ] **Step 1: Failing tests (one file per module)**, e.g. `grade.test.ts`: `mcq correct index true, wrong false`, `order exact sequence only`, `match requires all pairs`; `hearts.test.ts`: `loseHeart floors at 0`, `regen adds 1 per 30min capped at 5`, `practiceReward adds 1 per 5 correct`; `streak.test.ts`: `same day does not increment`, `next day increments`, `gap of 2 days resets to 1`, `clock set backwards keeps streak`, `DST day boundary counts as next day (Europe/Paris 2026-03-29)`; `xp.test.ts`: `perfect 8/8 streak 3 → 10+16+5+3 = 34`, `practice → 0`; `srs.test.ts`: `wrong resets box 1`, `box 5 stays 5`; `migrate.test.ts`: `garbage input → fresh state`, `null → fresh state`.
- [ ] **Step 2: Run** `npx vitest run tests/engine` — Expected: FAIL.
- [ ] **Step 3: Implement modules** as pure functions returning new objects; persist store with `zustand/middleware` `persist({name:'pocket-academy', version:1, migrate})`.
- [ ] **Step 4: Run** `npx vitest run --coverage tests/engine` — Expected: PASS, >= 80% coverage.
- [ ] **Step 5: Commit** `feat: learning engine and persisted store`.

### Task 3: Design system and app shell (branch `ui-shell`, needs Task 1; mocks engine types until merge)

**Files:**
- Create: `src/styles/{tokens,base}.css`, `src/ui/components/{Button,Card,ProgressRing,Badge,Mascot,TopBar,TabBar,Sheet}.tsx`, `src/ui/pages/{Home,Catalogue,CoursePath,Profile,Achievements,Settings}.tsx`, `src/App.tsx`, `src/ui/pages/*.test.tsx`

**Interfaces:**
- Consumes: `loadCourses`, `COURSE_CATALOG`, `useLearner` (selector API: `useLearner(s => s.xp)`).
- Produces: routes `/`, `/catalogue`, `/cours/:slug`, `/lecon/:slug/:lessonId`, `/revision`, `/profil`, `/succes`, `/reglages`; component `<LessonNode state='locked'|'available'|'done'|'gold' />`; `<Mascot mood='idle'|'happy'|'sad' />` (original SVG).

- [ ] **Step 1: Failing tests**: `Home shows daily goal ring and next lesson`, `Catalogue groups courses by track with counts`, `Catalogue filters by level and by 'avec quiz'`, `CoursePath renders one node per lesson and locks lesson N+1 until N done`, `CoursePath shows 'Passer le quiz officiel' link with target=_blank rel=noopener to course.url`, `marking course passed shows gold badge`, `long title wraps (no horizontal scroll at 320px)`.
- [ ] **Step 2: Run** `npx vitest run src/ui` — Expected: FAIL.
- [ ] **Step 3: Implement design tokens** (own palette: deep indigo background accents + warm spark orange; light + dark via `prefers-color-scheme`), 8px grid, rounded 16px cards, bottom tab bar (Apprendre, Catalogue, Révision, Profil), winding vertical path with 3-lesson sections per unit, sticky top bar (streak flame, hearts, XP).
- [ ] **Step 4: Run** `npx vitest run src/ui && npx tsc --noEmit` — Expected: PASS.
- [ ] **Step 5: Commit** `feat: design system and app shell`.

### Task 4: Lesson player and exercises (branch `player`, needs Tasks 1–2 types)

**Files:**
- Create: `src/ui/player/{LessonPlayer,ResultScreen,ExerciseFrame,FeedbackBar}.tsx`, `src/ui/player/exercises/{McqExercise,TrueFalseExercise,BlankExercise,OrderExercise,MatchExercise}.tsx`, `src/ui/pages/Review.tsx`, tests alongside.

**Interfaces:**
- Consumes: `buildSession`, `gradeAnswer`, `loseHeart`, `xpForSession`, `useLearner`.
- Produces: `<LessonPlayer course lesson />` (progress bar, check/continue button, feedback bar green/red with `explanation`, hearts loss, confetti on result, XP count-up); each exercise `{question, onAnswer(a: Answer): void, disabled}`; keyboard support (1–5 selects, Enter checks); `<Review />` builds a session from `dueQuestionIds`.

- [ ] **Step 1: Failing tests**: `mcq: select then check shows explanation and correct state`, `wrong answer costs one heart`, `0 hearts shows practice-mode sheet, not a dead end`, `order exercise: tap items to reorder, check validates`, `match: pairs highlight and lock when right`, `result screen shows xp and updates store`, `completing lesson unlocks next node`, `review with nothing due shows empty state`.
- [ ] **Step 2: Run** `npx vitest run src/ui/player` — Expected: FAIL.
- [ ] **Step 3: Implement** with framer-motion; all feedback also textual/aria-live (not colour only); reduced-motion disables confetti.
- [ ] **Step 4: Run** tests + `npx tsc --noEmit` — Expected: PASS.
- [ ] **Step 5: Commit** `feat: lesson player and exercise types`.

### Task 5: Course content (branches `content-a` … `content-g`, needs Task 1 only)

Each branch owns only its JSON files (no merge conflicts). Each agent: fetch each course page and every lesson page it can (web-fetch), record real lesson titles in order, write `src/content/courses/<slug>.json` with exactly `lessonCountOfficial` lessons, >= 5 original questions per lesson (mix of all 5 types, French, each `explanation` 1–2 sentences), `partial: true` if lesson body was not readable, then run `npm run validate:content -- --only <slugs>`.

| Branch | Courses | Official lessons |
|---|---|---|
| content-a | claude-101, claude-code-101, introduction-to-claude-cowork, introduction-to-claude-tag, claude-platform-101, claude-code-in-action | 72 |
| content-b | MCP intro, MCP advanced, subagents, agent-skills, ai-native-sdlc-playbook, deploying-claude-enterprise, human-agent-teams, tool-use, introduction-to-evals | 77 |
| content-c | ai-fluency-framework-foundations, ai-capabilities-and-limitations, ai-fluency-for-scientists, for-builders, for-creative-work | 84 |
| content-d | for-educators, for-k-12-educators, for-pk-12-train-the-trainer, teaching-ai-fluency, for-nonprofits, for-small-businesses, for-students | 47 |
| content-e | building-with-the-claude-api | 67 |
| content-f | claude-with-amazon-bedrock | 65 |
| content-g | claude-with-google-cloud-s-vertex-ai | 66 |

- [ ] **Step 1 (per branch): Run** `npm run validate:content -- --only <slugs>` — Expected: FAIL (missing files).
- [ ] **Step 2: Write JSON** per course as above.
- [ ] **Step 3: Run** the same command — Expected: PASS, table shows lessons == official, questions >= 5/lesson.
- [ ] **Step 4: Fact-check pass**: a different agent re-reads 20% of lessons per branch against the source page and reports wrong/ambiguous questions; fix all.
- [ ] **Step 5: Commit** `content: <branch> courses`.

### Task 6: PWA and offline (branch `pwa`, after Tasks 1–5 merged)

**Files:** Modify `vite.config.ts`; create `public/icons/*` (own icon, 192/512/maskable), `src/pwa/InstallPrompt.tsx`, `tests/e2e/offline.spec.ts`.

- [ ] **Step 1: Failing Playwright test** `app loads and plays a lesson after going offline` (visit, wait for SW ready, `context.setOffline(true)`, reload, start lesson).
- [ ] **Step 2: Run** `npx playwright test offline` — Expected: FAIL.
- [ ] **Step 3: Configure** `vite-plugin-pwa` (precache all assets + JSON, `registerType:'autoUpdate'`, manifest fr, standalone, theme colour), add install prompt + iOS "Ajouter à l'écran d'accueil" hint.
- [ ] **Step 4: Run** `npm run build && npx playwright test offline` — Expected: PASS.
- [ ] **Step 5: Commit** `feat: installable offline PWA`.

### Task 7: Verification loops (branch `qa`, after Task 6) — repeat until clean

- [ ] **Loop A — Content completeness:** `npm run validate:content` must print 30/30 courses, 478 lessons, 0 errors. Any `partial` course listed in the final report.
- [ ] **Loop B — Functional E2E** (`tests/e2e/flow.spec.ts`): complete a full lesson (win), fail until 0 hearts (practice sheet appears), streak shown after 2 simulated days (`page.clock`), mark a course passed, reload keeps state, corrupt localStorage boots clean. Run `npx playwright test` — Expected: all PASS.
- [ ] **Loop C — Visual:** Playwright screenshots of every page at 320, 390 and 1280px, light and dark; `design:design-critique` agent reviews; fix overflow, contrast (axe via `@axe-core/playwright`, 0 serious violations), spacing.
- [ ] **Loop D — Code review:** `code-reviewer` and `typescript-reviewer` agents on the merged diff; fix CRITICAL/HIGH; `security-reviewer` on localStorage/migration and external links.
- [ ] **Loop E — Content QA:** random sample of 60 questions across all courses checked against sources for correctness and non-verbatim wording.
- [ ] **Exit:** `npm run validate:content && npx tsc --noEmit && npx vitest run --coverage && npm run build && npx playwright test` all green; commit `chore: qa fixes`.

## Merge order
`foundation` → `engine` → `ui-shell` → `player` → `content-a..g` → `pwa` → `qa`. Resolve type drift against Task 1/2 Interfaces blocks (they are the contract).
