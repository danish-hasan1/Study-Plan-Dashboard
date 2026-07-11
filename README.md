# ECOS — Executive Career Operating System

A personal, interactive learning & career dashboard: tracks your study roadmap,
portfolio artifacts, and executive readiness — and uses [Groq](https://groq.com)
to give you live market insights and coaching grounded in your real progress.

See [PRD.md](./PRD.md) for the full product spec.

## Features

- **Home** — current course, next milestone, weekly goals, readiness gauge, AI insight of the day
- **Learning Hub** — your 6-phase roadmap with course-level progress
- **Course Detail** — progress, hours, notes, resources, portfolio link, reflection, checklist
- **Portfolio** — track your 8 portfolio artifacts (status, links, skills demonstrated)
- **Executive Readiness** — weighted capability model with an overall readiness gauge
- **Career Roadmap** — Director readiness, interview tracker, skills gap
- **Market Insights & AI Coach** — Groq-powered market pulse, gap analysis, and chat coach
- **Resources / Notes / Weekly & Quarterly Review** — supporting trackers
- Everything persists locally in your browser (`localStorage`) — no account, no backend

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL. The app ships pre-seeded with the ECOS roadmap from
`PRD.md` — your edits (progress, notes, reviews, etc.) persist in your browser.

## Enabling the AI features (Groq)

The AI Coach, Market Pulse, and Gap Analysis features call Groq's API directly
from your browser — there is no backend server and your key is never sent
anywhere but Groq.

1. Get a free API key at [console.groq.com/keys](https://console.groq.com/keys).
2. In the app, go to **Settings** and paste the key in.
3. Head to **Market Insights & AI Coach** or the Home page's "AI Insight of the
   Day" card — they'll now call Groq live.

Without a key, the tracker (courses, portfolio, readiness, reviews) still
works fully offline — only the AI features are gated.

## Build & deploy

```bash
npm run build
```

Outputs a static site to `dist/`. Deploy it anywhere that serves static files
(GitHub Pages, Vercel, Netlify, etc.) — no server-side component needed.

## Tech stack

React 18 + Vite, React Router, Tailwind CSS, Recharts, Zustand
(`localStorage`-persisted state).
