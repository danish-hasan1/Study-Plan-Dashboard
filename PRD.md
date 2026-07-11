# ECOS v2.0 — Executive Career Operating System
### Product Requirements Document (Learning & Career Dashboard)

> Refined from the original ECOS v1.0 PRD. Adds a market-intelligence layer, an AI
> coach powered by Groq, and a concrete data/tech architecture so the plan is
> directly buildable.

---

## 1. Purpose

Build a personal **Executive Career Operating System**: a single tool that
replaces scattered notes, bookmarks, and spreadsheets with one live dashboard
that tracks learning, portfolio building, and executive readiness — and
actively *coaches*, rather than just records.

The original v1.0 was a static tracker. v2.0's core upgrade: the dashboard
reasons over your own data (via an LLM) to tell you what to do next and how
you compare to the market, instead of just displaying progress bars.

## 2. Product Goal

Help an experienced Talent Acquisition leader progress from IC/senior leader
to **Director / Global Head**, by tracking high-ROI learning, portfolio
artifacts, executive readiness, and career milestones — with the system
actively surfacing market signals (in-demand skills, salary bands, role
requirements) and recommending the next best action.

## 3. Target User

- **Primary:** Danish — 13+ years in Talent Acquisition leadership, targeting
  Director/Global Head roles.
- **Secondary (future):** other professionals, via configurable roadmaps
  (the data model is role-agnostic; only the seed content is TA-specific).

## 4. Success Criteria

| Goal | Target |
|---|---|
| Roadmap completion | Within 9–12 months |
| Portfolio artifacts shipped | 8 artifacts, each with evidence (link/file) |
| Executive readiness score | Trending up every month; ≥ 85% before Director-level interviews |
| Cadence adherence | Weekly review completed ≥ 90% of weeks; quarterly review 100% |
| AI coach usage | ≥ 1 market-insight pull and ≥ 1 "what's next" check per week |

## 5. Learning Roadmap

| Phase | Focus | Courses |
|---|---|---|
| 1 | Leadership & Strategy *(current)* | Executive leadership fundamentals |
| 2 | AI | AI For Everyone (Andrew Ng) · Generative AI for Everyone · AI Applications in People Management · Microsoft Responsible AI (mini) · Azure AI Fundamentals (mini) |
| 3 | Analytics | Wharton People Analytics · Google Data Analytics Professional Certificate |
| 4 | Data | SQL for Data Science (UC Davis) |
| 5 | Delivery | Google Project Management |
| 6 | HR Strategy Certification | SHRM-SCP |

Each course carries: status, progress %, estimated vs. actual hours, linked
portfolio artifact, notes, resources, reflection, and a completion checklist.

## 6. Portfolio Deliverables

1. AI Strategy for Talent Acquisition
2. HR AI Transformation Roadmap
3. Workforce Analytics Dashboard
4. SQL Query Library
5. Executive KPI Dashboard
6. AI Prompt Library
7. AI Governance Framework
8. 90-Day Transformation Plan

Each artifact tracks: status (not started / in progress / done), links/files,
skills demonstrated, and which course(s) it evidences.

## 7. Dashboard Modules

1. **Home** — current course, next milestone, weekly goals, executive
   readiness gauge, AI insight-of-the-day.
2. **Learning Hub** — roadmap phases and courses.
3. **Course Detail** — progress, hours, notes, resources, portfolio
   assignment, reflection, completion checklist.
4. **Portfolio** — artifact tracker.
5. **Executive Readiness** — weighted capability radar + trend.
6. **Career Roadmap** — Director readiness, interview tracker, skills gap.
7. **Market Insights & AI Coach** *(new)* — Groq-powered chat + one-click
   market pulse (in-demand skills, salary bands, role trends) contextualized
   against the user's own progress data.
8. **Resources** — curated link/reading library.
9. **Notes** — freeform global notes (course-scoped notes live on Course
   Detail).
10. **Weekly Review** — structured weekly reflection + history.
11. **Quarterly Review** — structured quarterly reflection + history.
12. **Settings** — Groq API key/model, data export/import/reset.

## 8. Executive Readiness Model

Weighted capability score, 0–100 per capability, rolled up to one overall
score:

| Capability | Weight |
|---|---|
| Leadership & Strategy | 20% |
| AI & Digital Transformation | 25% |
| People Analytics | 20% |
| SQL & Data | 10% |
| Project Management | 10% |
| SHRM / HR Strategy | 15% |

Capability scores update from linked course progress and portfolio
completion; the user can also self-rate.

## 9. Market Insights & AI Coach (new module)

**Why:** a static tracker tells you *what you did*; this tells you *what the
market wants* and *what to do next*.

**Capabilities:**
- **Market Pulse** — one-click generation of a short brief: in-demand skills
  for "Director of Talent Acquisition" / "Global Head of TA" roles, notable
  hiring trends, and salary-band context. Regeneratable, timestamped, and
  saved to history so trends over time are visible.
- **Gap Analysis** — compares the market pulse's requested skills against the
  user's Executive Readiness scores and flags the biggest gaps.
- **Coach Chat** — free-form chat grounded in the user's live data (current
  phase, in-progress course, portfolio status, readiness scores, upcoming
  milestone) so answers are specific, not generic.
- **Next Best Action** — a single recommended action surfaced on Home,
  regenerated on demand.

**How it's grounded:** every request assembles a compact JSON snapshot of the
user's current state (active course, phase, readiness scores, portfolio
status, days to next milestone) and injects it into the system prompt, so the
model's suggestions reference the user's actual situation rather than
generic advice.

**Model provider:** [Groq](https://groq.com) OpenAI-compatible chat
completions API (`https://api.groq.com/openai/v1/chat/completions`), called
**directly from the browser** with a user-supplied API key stored only in
`localStorage` — no backend, no key leaves the device except to Groq.
Default model: `llama-3.3-70b-versatile` (swappable in Settings).

## 10. Functional Requirements

**Home**
- Current course card (progress, "resume" link)
- Next milestone countdown
- Weekly goals checklist
- Executive readiness gauge (overall %)
- AI insight-of-the-day (cached per day, regeneratable)

**Course Detail**
- Progress %, estimated vs. actual hours
- Notes (rich text, timestamped)
- Resources (links)
- Portfolio assignment (linked artifact)
- Reflection (freeform)
- Completion checklist

**Portfolio**
- Artifact status
- Links/files
- Skills demonstrated
- Linked course(s)

**Career**
- Director readiness meter
- Interview tracker (company, stage, date, notes)
- Skills gap list (from Market Insights gap analysis)

**Market Insights & AI Coach**
- Market Pulse generator + history
- Gap analysis view
- Chat interface with conversation history (session-scoped)
- "Next best action" card consumable from Home

**Settings**
- Groq API key input (masked, localStorage only)
- Model selector
- Export data (JSON), import data, reset to seed data

## 11. Data Model

| Entity | Key fields |
|---|---|
| **User** | name, role, targetRole, startDate |
| **LearningPhase** | id, name, order, status |
| **Course** | id, phaseId, title, provider, status, progress, estHours, actualHours, notes, resources[], portfolioProjectId, reflection, checklist[] |
| **PortfolioProject** | id, title, status, links[], skills[], courseIds[] |
| **Capability** | id, name, weight, score, history[] (score snapshots over time) |
| **ExecutiveReadinessScore** | date, overallScore, capabilityScores{} |
| **Resource** | id, title, url, tag, courseId? |
| **WeeklyReview** | weekOf, wins, blockers, nextWeekGoals, readinessSnapshot |
| **QuarterlyReview** | quarterOf, summary, milestonesHit, adjustedPlan |
| **MarketInsight** | id, generatedAt, type (pulse / gap / chat), content, sourceSnapshot |
| **InterviewTrackerEntry** | id, company, role, stage, date, notes |

## 12. MVP

**Must have**
- Manual course tracker, progress %
- Capability scoring → executive readiness gauge
- Portfolio tracking
- Weekly planner/review
- Notes
- Full dashboard shell (all modules navigable)
- Groq-backed AI coach (chat + market pulse), bring-your-own-key

**Nice to have (post-MVP)**
- Calendar integration
- LinkedIn posting reminder
- Reading tracker
- Streaming chat responses
- Multi-user / configurable roadmaps for other roles

## 13. User Flow

Choose roadmap → start course → complete lessons → build portfolio artifact →
write reflection → update readiness score → check market pulse / ask coach →
update weekly review → move to next course → quarterly review.

## 14. Non-Functional Requirements

- **Local-first:** all user data persists in `localStorage`; no account or
  server required to use the tracker portion.
- **Privacy:** the Groq API key and chat content never touch any server
  other than Groq's; nothing is logged remotely.
- **Portable:** static build (Vite), deployable to GitHub Pages / Vercel /
  Netlify with zero backend.
- **Resilient:** if no API key is set, every AI feature degrades gracefully
  to a clear "add your Groq key in Settings" prompt — the tracker still fully
  works offline.

## 15. Tech Architecture

- **Frontend:** React 18 + Vite, React Router, Tailwind CSS, Recharts.
- **State:** Zustand store with `persist` middleware → `localStorage`.
- **AI:** direct client-side fetch to Groq's chat completions endpoint;
  no backend server.
- **Deployment:** static site (GitHub Pages / Vercel / Netlify).

## 16. Future Enhancements

AI Coach voice mode, interview preparation simulator, resume optimization,
knowledge graph of skills, career CRM, mobile app, streaming market-data
feeds beyond LLM knowledge (e.g. live job-postings API).
