# LingoPath (Duolingo-inspired MVP)

A polished **frontend-only** language learning web app built with **Next.js + React + TypeScript + Tailwind CSS**, powered entirely by local JSON data.

## Tech Stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS
- Framer Motion (micro-animations)
- Zustand (lightweight frontend state)

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Project structure

- `app/` → routes (home, course path, lesson page, profile)
- `components/` → reusable UI and lesson components
- `data/` → local JSON source-of-truth
- `lib/` → typed models, data access helpers, utilities, and state store

## Data model (JSON-only)

All app data lives in `/data`:

- `courses.json` → course metadata and unit/lesson hierarchy
- `lessons.json` → lesson metadata (xp reward, duration, exercise IDs)
- `exercises.json` → question payloads for:
  - multiple choice
  - fill in the blank
  - word matching
- `user_progress.json` → initial user stats (xp, streak, completed lessons)

## Extending content

1. Add new course/unit metadata in `data/courses.json`.
2. Add corresponding lessons in `data/lessons.json`.
3. Add exercises keyed by `lessonId` in `data/exercises.json`.
4. Update `data/user_progress.json` if you want different default progress.

No backend/API/database changes are required.

## MVP features implemented

- Home dashboard with XP/streak/progress indicators
- Course path view grouped by units with lesson lock/unlock visuals
- Dynamic lesson engine rendering exercises from JSON
- Immediate correctness feedback + continue flow
- XP rewards and lesson completion tracking
- Simple profile + stats page
- localStorage persistence for progress
- Responsive playful UI with transitions and micro-interactions
