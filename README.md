# SkillLoop

> **AI-powered learning & collaboration platform** — turn a career goal into a week-by-week learning loop of courses, projects, AI mentorship and portfolio proof.
>
> BCA final-year project · Next.js 15 (App Router) · TypeScript · Tailwind CSS · PostgreSQL · Prisma

<p align="center">
  <img src="docs/screenshots/01-desktop-hero.png" alt="SkillLoop landing page — desktop" width="100%" />
</p>

---

## Table of contents

1. [What SkillLoop does](#what-skillloop-does)
2. [Status: what is actually built](#status-what-is-actually-built)
3. [Tech stack](#tech-stack)
4. [Quick start (Windows 11 · PowerShell)](#quick-start-windows-11--powershell)
5. [Run with Docker](#run-with-docker)
6. [Available scripts](#available-scripts)
7. [Project structure](#project-structure)
8. [Design system](#design-system)
9. [Database](#database)
10. [Documentation](#documentation)
11. [Roadmap](#roadmap)
12. [Author & licence](#author--licence)

---

## What SkillLoop does

Most learning platforms give every student the same syllabus. SkillLoop asks five questions
(current skills, career goal, level, daily study time, learning preferences) and generates a
**personalised 8-week roadmap** — weekly goals, modules, recommended courses, practical
assignments, project suggestions and milestones — then tracks progress against it.

Around that loop the platform adds project-based courses, an **AI learning assistant** grounded in
your enrolled lessons, quizzes, assignments with instructor feedback, **real-time study groups**,
achievements/gamification, a **public portfolio** and learning analytics — for three roles
(**Student**, **Instructor**, **Administrator**) with role-based access control.

Example used throughout the build:

| Input | Value |
| --- | --- |
| Current skill | Basic Python |
| Career goal | Data Analyst |
| Level | Beginner |
| Daily time | 1 hour |
| Preferences | Videos + hands-on practice |

→ 8 weekly milestones: Python foundations → Pandas/NumPy → Data cleaning → EDA → Visualisation →
SQL → Statistics & storytelling → Capstone + portfolio.

---

## Status: what is actually built

Phase 1 is **complete and verified** (build, lint, type-check, runtime and interaction tests all
pass). Nothing below claims to work unless it was executed.

| Phase | Scope | Status |
| --- | --- | --- |
| **1** | Foundation, design system, landing page, PostgreSQL + Prisma, health API | ✅ **Complete** |
| 2 | Authentication (Auth.js), roles, protected routes | ⏳ Next |
| 3 | Student / Instructor / Admin dashboards | ⏳ Planned |
| 4 | Course, lesson, enrollment & progress management | ⏳ Planned |
| 5 | AI assistant, roadmap generation, quiz generator | ⏳ Planned |
| 6 | Real-time chat (Socket.IO), study groups, notifications | ⏳ Planned |
| 7 | Gamification, portfolio, analytics | ⏳ Planned |
| 8 | Testing, deployment, project report | ⏳ Planned |

**Implemented in Phase 1**

- ✅ Responsive, production-quality landing page (10 sections, purple SaaS design)
- ✅ Reusable design-system components (Button, Badge, Avatar, ProgressBar/Ring, SectionHeading, …)
- ✅ Interactive AI-roadmap demo (8 week tabs, progress toggles), role tabs, FAQ accordion,
      mobile navigation drawer with keyboard support, animated counters
- ✅ Accessibility basics: skip link, focus-visible rings, ARIA tabs/accordion semantics,
      `prefers-reduced-motion` support, logical heading order
- ✅ Complete normalised Prisma schema (27 tables) + first migration applied to a real PostgreSQL
- ✅ `GET /api/health` endpoint reporting live database connectivity (200 / 503)
- ✅ SEO: metadata, Open Graph, `robots.txt`, `sitemap.xml`, favicon
- ✅ Strict TypeScript, ESLint 11 flat config, production build verified

**Not implemented yet (honest list)** — registration/login forms (`/login`, `/register` show a
clearly-labelled Phase 2 placeholder), dashboards, real courses, AI calls, Socket.IO, file uploads.
No fake data is persisted and no button pretends to do work it cannot do.

---

## Tech stack

| Layer | Choice | Version |
| --- | --- | --- |
| Framework | Next.js (App Router, React Server Components) | 15.5.28 |
| UI runtime | React | 19.1.1 |
| Language | TypeScript (strict) | 5.8.3 |
| Styling | Tailwind CSS + PostCSS + Autoprefixer | 3.4.19 |
| Icons | lucide-react | 1.66.0 |
| Database | PostgreSQL | 16 or 17 |
| ORM | Prisma Client / Prisma Migrate | 6.19.3 |
| Validation | Zod | 3.25.76 |
| Class utils | clsx + tailwind-merge | 2.1.1 / 2.6.0 |
| Linting | ESLint (flat config) + eslint-config-next | 9.24.0 / 15.5.28 |

Planned for later phases (not installed yet): `next-auth@5` (Auth.js), `bcryptjs`, `socket.io`,
`cloudinary`, `vitest`/`playwright`, an AI SDK/HTTP client.

---

## Quick start (Windows 11 · PowerShell)

Requires **Node.js 20 LTS+**, **PostgreSQL 16/17** and **Git**.

```powershell
# 1. install the tooling (once)
winget install OpenJS.NodeJS.LTS
winget install PostgreSQL.PostgreSQL.16
winget install Git.Git

# 2. open a NEW PowerShell window so PATH updates, then verify
node -v ; npm -v ; psql --version

# 3. go to the project and install dependencies
cd C:\Users\<you>\Projects\skillloop
npm install

# 4. create your environment file and edit DATABASE_URL inside it
Copy-Item .env.example .env
notepad .env

# 5. create the database (psql will prompt for the postgres password)
psql -U postgres -c "CREATE DATABASE skillloop;"

# 6. create the tables
npx prisma migrate dev --name init

# 7. run it
npm run dev
```

Open <http://localhost:3000> → landing page.
Open <http://localhost:3000/api/health> → `{"status":"ok","database":"connected", ...}`.

Full step-by-step (including troubleshooting and testing procedures) is in
**[docs/PHASE-1-GUIDE.md](docs/PHASE-1-GUIDE.md)**.

---

## Run with Docker

The whole stack (Next.js + PostgreSQL) in one command — no local PostgreSQL needed:

```powershell
winget install --id Docker.DockerDesktop -e   # once
cd C:\dev\skillloop
docker compose up --build
```

→ app on <http://localhost:3000>, database on `localhost:5433`.
Migrations are applied automatically inside the container on every boot (idempotent).

The image is a 3-stage build (`deps → builder → runner`) using Next.js **standalone output**, a
non-root user, a `HEALTHCHECK`, and a persistent named volume for PostgreSQL.
Full guide, command cheat-sheet and troubleshooting: **[docs/DOCKER.md](docs/DOCKER.md)**.

---

## Available scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload (port 3000) |
| `npm run build` | Production build (type-checks + lints as part of the build) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint over the whole project |
| `npm run typecheck` | `tsc --noEmit` — strict type check without emitting files |
| `npm run db:validate` | Validate `prisma/schema.prisma` |
| `npm run db:format` | Format the Prisma schema |
| `npm run db:generate` | Regenerate the Prisma Client |
| `npm run db:migrate` | Create + apply a migration (`prisma migrate dev`) |
| `npm run db:push` | Push schema without a migration (prototyping only) |
| `npm run db:studio` | Open Prisma Studio (visual database browser) |

---

## Project structure

```text
skillloop/
├── prisma/
│   ├── schema.prisma              # 27 models, 17 enums, indexes & relations
│   └── migrations/                # SQL migration history (committed)
├── src/
│   ├── app/
│   │   ├── (marketing)/           # public route group — navbar + footer shell
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx           # landing page composition
│   │   ├── (auth)/                # focused route group for login/register
│   │   │   ├── layout.tsx
│   │   │   ├── login/page.tsx     # Phase 2 placeholder (labelled)
│   │   │   └── register/page.tsx  # Phase 2 placeholder (labelled)
│   │   ├── api/health/route.ts    # GET /api/health — DB connectivity
│   │   ├── globals.css            # Tailwind layers + base/component styles
│   │   ├── layout.tsx             # root layout: fonts, metadata, skip link
│   │   ├── not-found.tsx          # 404
│   │   ├── icon.svg               # favicon (auto-detected by Next.js)
│   │   ├── robots.ts              # /robots.txt
│   │   └── sitemap.ts             # /sitemap.xml
│   ├── components/
│   │   ├── ui/                    # design-system primitives (11 components)
│   │   ├── layout/                # Navbar, Footer, PhasePlaceholder
│   │   └── landing/               # 10 landing-page sections
│   ├── lib/
│   │   ├── prisma.ts              # Prisma singleton (hot-reload safe)
│   │   ├── env.ts                 # server env validation (Zod)
│   │   ├── site.ts                # brand + navigation config
│   │   └── utils.ts               # cn(), formatNumber(), getInitials()
│   └── types/index.ts             # shared TypeScript contracts
├── docs/                          # Phase guide, architecture, database, testing
├── tailwind.config.ts             # design tokens (colours, radii, shadows, animations)
├── next.config.ts
├── tsconfig.json                  # strict + "@/*" path alias
└── eslint.config.mjs              # ESLint 9 flat config
```

---

## Design system

| Token | Value |
| --- | --- |
| Primary | `brand-600` `#7655E8` |
| Secondary | `brand-700` `#6040D5` |
| Backgrounds | white, `lavender-50` `#FBFAFF`, `lavender-100` `#F6F3FF` |
| Text | `ink-900` `#1A1A2E` → `ink-400` `#9A9AB4` |
| Radii | cards `rounded-3xl`, buttons `rounded-full` |
| Shadows | `shadow-soft`, `shadow-card`, `shadow-lift`, `shadow-brand-glow` |
| Fonts | Inter (body) + Plus Jakarta Sans (headings), self-hosted via `next/font` |

Everything lives in `tailwind.config.ts`, so changing the brand purple once re-themes the product.

---

## Database

PostgreSQL + Prisma with a fully normalised schema: users & profiles, catalogue (categories,
courses, lessons), learning (enrollments, lesson progress), assessment (quizzes, questions,
options, attempts, answers, assignments, submissions), collaboration (study groups, members,
messages), engagement (notifications, achievements), AI (roadmaps, milestones, conversations) and
moderation (reports).

See **[docs/DATABASE.md](docs/DATABASE.md)** for the ER diagram, relation rules and migration guide.

```powershell
npx prisma migrate dev --name init   # create the tables
npx prisma studio                   # browse them in a GUI
```

---

## Documentation

| Document | Contents |
| --- | --- |
| [docs/PHASE-1-GUIDE.md](docs/PHASE-1-GUIDE.md) | Phase 1 delivery: install, structure, code walkthrough, run & test procedures, decisions |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | System architecture, route groups, rendering strategy, security plan (mermaid diagrams) |
| [docs/DATABASE.md](docs/DATABASE.md) | ER diagram, model reference, indexes, migration guide |
| [docs/TESTING.md](docs/TESTING.md) | Phase 1 test report: automated + manual results, responsive matrix |
| [docs/DOCKER.md](docs/DOCKER.md) | Docker: image design, compose stack, deployment, troubleshooting |

---

## Roadmap

- **Phase 2** — Auth.js credentials provider, bcrypt hashing, roles, middleware-protected routes
- **Phase 3** — three dashboards with a shared app shell (sidebar + topbar)
- **Phase 4** — course CRUD, lesson player, enrollment, progress tracking, Cloudinary uploads
- **Phase 5** — AI roadmap generation, learning assistant, quiz generator (server-side, rate-limited)
- **Phase 6** — Socket.IO real-time chat, study groups, notifications
- **Phase 7** — gamification, public portfolio, analytics
- **Phase 8** — unit/integration/E2E tests, deployment, project report + diagrams

---

## Author & licence

Built as a **BCA final-year project**. Educational use; no production data is included.
Screenshots in `docs/screenshots/` are of the actual running application.
