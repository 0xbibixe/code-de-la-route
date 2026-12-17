# Claude Academy Learning App — Design

Status: approved by user (2026-12-16) in conversation.

## Intent
Web app (mobile-first PWA) that turns all Claude Academy courses (https://academy.claude.com/fr/courses) into short, gamified practice sessions, so the user can prepare the official course quizzes/completion badges from their phone.

## Goals
- All 30 Academy courses present, categorised (track / level / format), each split into lessons-as-units.
- Duolingo-style mechanics (observed, not copied): learning path, XP, streak, hearts, daily goal, leagues (local), achievements, lesson-complete celebration, review of mistakes, spaced repetition.
- Multiple exercise types: multiple choice, true/false, fill-the-blank, ordering, matching pairs, scenario.
- French UI and content.
- Beautiful, accessible, installable (PWA, offline).
- "Take the official quiz" button deep-links to the course on academy.claude.com; user ticks "passed" (stored locally).

## Non-goals
- No writing to the user's Anthropic account. No fake sync, no login automation, no forged completion.
- No decompilation of Duolingo; no Duolingo code, assets, name, mascot, colours-exact.
- No backend, no accounts (v1).
- No verbatim copy of Academy lesson text: questions are original, paraphrased.

## Anti-goals
- Content that is wrong or invented. Every question must trace to a lesson topic (source URL + lesson title stored).
- A shell with empty courses.

## Constraints
- Static hosting, local storage (IndexedDB/localStorage). Windows dev box, Node 22.
- Content gathered from public course pages; lessons that need login are marked "contenu partiel" and covered by title-level questions only.

## Approaches
1. **Vite + React + TypeScript PWA, content as JSON files** (chosen). Fast, static, testable, offline via service worker.
2. Next.js — SSR unneeded, heavier.
3. Native/Expo — user chose web app.

Chosen: 1. Plan: tests with Vitest + Playwright for UI smoke, validation script for content.

## Architecture
- `src/content/courses/<slug>.json` — course metadata, lessons, questions. Zod schema in `src/content/schema.ts`.
- `src/engine/` — session builder, scoring, XP, hearts, streak, SRS (Leitner), achievements. Pure functions, immutable state.
- `src/store/` — persisted state (progress, settings).
- `src/ui/` — pages: Home (path), Catalogue (categories), Course path, Lesson player, Results, Review, Profile/Achievements, Settings.
- `scripts/validate-content.ts` — checks all 30 courses exist, every lesson has >= N questions, schema valid, links ok.

## Verification loops
- Content validator (all courses, lesson counts match Academy).
- Unit tests for engine (80%+).
- Playwright run: complete a lesson, lose hearts, streak, install check, screenshots at 390px and 1280px.
- Design review agent on screenshots; code-reviewer agent per worktree.

## Left to the builder
Visual identity (own palette/mascot), exact XP/hearts numbers, category taxonomy details.
