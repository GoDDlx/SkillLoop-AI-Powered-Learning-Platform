# SkillLoop — AI-Powered Learning Platform

**BCA Final-Year Project** · Phase 1 (Foundation) — ✅ complete & tested

SkillLoop is a modern learning platform where students get **AI-personalized
learning roadmaps**, AI-generated quizzes, real-time study groups, project
collaboration, gamification, and public portfolios — all in one purple SaaS-style
web app.

> This README documents **Phase 1**. Each future phase appends to it.

---

## 1. Phase 1 — What is done and verified

| Item | Status |
|---|---|
| Next.js 14 (App Router) + TypeScript project | ✅ `npm run build` passes |
| Tailwind CSS purple SaaS design system (#7655E8 / #6040D5) | ✅ compiled |
| Fully responsive landing page (8 sections, mobile hamburger nav) | ✅ rendered & served |
| Reusable UI kit (`Button`, `Badge`, `SectionHeading`) | ✅ in `src/components/ui` |
| PostgreSQL + Prisma setup with **complete 25-model schema** | ✅ `prisma validate` passes |
| Prisma client singleton (`src/lib/prisma.ts`) | ✅ generated |
| Health-check API `/api/health` (app + DB status) | ✅ returns JSON |
| Environment variable strategy (`.env.example`) | ✅ documented below |
| Git repository with initial commit | ✅ |

**Verification performed:** `npm install` (clean), `npx prisma validate`,
`npx prisma generate`, `npm run build` (TypeScript + type-check + static
generation), production server smoke test of `/` and `/api/health`.

The only thing that **cannot** be verified here is the actual database
connection — that happens on your PC when you run
`npx prisma migrate dev --name init` (Section 5).

---

## 2. Technology stack (locked, stable versions)

| Layer | Technology | Version | Why |
|---|---|---|---|
| Framework | Next.js (App Router) | `^14.2.5` | Stable, widely documented, perfect for a college project |
| UI | React + TypeScript | `^18.3` / `^5.6` | Strict typing, catches bugs at compile time |
| Styling | Tailwind CSS | `^3.4` | Utility-first; the whole design system lives in `tailwind.config.ts` |
| Icons | Lucide React | `^0.441` | Lightweight, consistent icon set |
| Database | PostgreSQL | 16 (local) | The relational engine behind every module |
| ORM | Prisma | `^5.22` | Typed client, safe migrations |
| Validation | Zod | `^3.23` | Used from Phase 2 for all API input validation |

> `next-auth`, `bcryptjs`, `socket.io` are intentionally **not** installed yet —
> they arrive in Phases 2, 5, and 6. We only add a dependency when the phase
> that needs it starts (keeps the project lean and the install fast).

---

## 3. Required software (Windows 11)

Install once. Open **PowerShell as a normal user** and run:

```powershell
# 1. Node.js 20 LTS (Next.js 14 requires Node >= 18.17)
winget install OpenJS.NodeJS.LTS

# 2. PostgreSQL 16
winget install PostgreSQL.PostgreSQL.16

# 3. Git
winget install Git.Git

# 4. Visual Studio Code
winget install Microsoft.VisualStudioCode
```

**Close and reopen PowerShell** after installing, then verify:

```powershell
node -v        # v20.x.x
npm -v         # 10.x
psql --version # postgresql 16.x
git --version  # git version 2.x
```

> ⚠️ If PowerShell refuses to run `npm` with *"running scripts is disabled"*:
> ```powershell
> Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
> ```
> Answer `Y`. This is a standard Windows 11 safety prompt, not an error.

### Create the database (one time)

1. `Win + R` → type `C:\Program Files\PostgreSQL\16\bin\psql.exe` → Enter
2. When asked for a password, type the **postgres superuser password** you set
   during PostgreSQL installation (nothing shows while typing — that's normal).
3. Inside `psql`:
   ```sql
   CREATE DATABASE skillloop;
   \q
   ```

---

## 4. Project folder structure

```
skillloop/
├── .env                     ← YOU create this (copied from .env.example)
├── .env.example             ← template with comments
├── .gitignore
├── next.config.mjs
├── package.json             ← exact dependency versions
├── postcss.config.mjs
├── tailwind.config.ts       ← the whole purple design system lives here
├── tsconfig.json
├── prisma/
│   ├── schema.prisma        ← ALL 25 database models (the "single source of truth")
│   └── migrations/          ← created by `prisma migrate dev` (committed to Git)
└── src/
    ├── app/
    │   ├── layout.tsx       ← root layout: Inter font, metadata
    │   ├── page.tsx         ← landing page (composes the sections below)
    │   ├── globals.css      ← Tailwind + shared component classes
    │   ├── icon.svg         ← favicon
    │   └── api/
    │       └── health/route.ts   ← GET /api/health (Phase 1 smoke test)
    ├── components/
    │   ├── ui/              ← reusable primitives
    │   │   ├── Button.tsx
    │   │   ├── Badge.tsx
    │   │   └── SectionHeading.tsx
    │   └── landing/         ← landing-page sections
    │       ├── Navbar.tsx   (client component: scroll effect + mobile menu)
    │       ├── Hero.tsx     (headline + AI roadmap mock)
    │       ├── Stats.tsx
    │       ├── Features.tsx
    │       ├── HowItWorks.tsx
    │       ├── RoadmapShowcase.tsx  (the signature 8-week Data Analyst example)
    │       ├── Testimonials.tsx
    │       ├── CTA.tsx
    │       └── Footer.tsx
    └── lib/
        ├── prisma.ts        ← Prisma client singleton
        └── utils.ts         ← cn() class helper
```

**Where to paste code when a later phase adds files:** always inside `src/`.
API routes go in `src/app/api/<name>/route.ts`; pages in `src/app/<route>/page.tsx`;
reusable components in `src/components/`.

---

## 5. Run it (PowerShell, step by step)

```powershell
# 0. Get the code onto your PC (copy the skillloop folder, or git clone)
cd skillloop

# 1. Install dependencies (creates node_modules)
npm install

# 2. Configure environment
Copy-Item .env.example .env
notepad .env
#    → replace YOUR_POSTGRES_PASSWORD with the real postgres password
#    → save & close

# 3. Create tables in PostgreSQL (reads DATABASE_URL from .env)
npx prisma migrate dev --name init
#    → first run creates prisma/migrations/... — COMMIT THAT FOLDER TO GIT

# 4. Start the dev server (auto-reload on every save)
npm run dev
```

Open **http://localhost:3000** — the landing page is live.

Useful extra commands:

```powershell
npx prisma studio   # visual browser for your database (25 tables)
npm run build       # production build (run before deploying)
npm start           # serve the production build
```

---

## 6. Testing procedures (Phase 1 checklist)

Do these in order; every box should be ✅ before Phase 2:

**A. Landing page**
- [ ] `http://localhost:3000` loads with the purple hero, no console errors (F12)
- [ ] Navbar turns white + gains a shadow when you scroll
- [ ] Nav links (Features / How it works / AI Roadmap / Testimonials) smooth-scroll
- [ ] At 375 px width (F12 → device toolbar): hamburger icon opens/closes the menu
- [ ] Hero, Stats, Features (6 cards), How it works (4 steps), Roadmap showcase,
      Testimonials (3 quotes), CTA banner, and Footer all render

**B. Database**
- [ ] `npx prisma migrate dev --name init` completes and prints "Your database is now in sync"
- [ ] `npx prisma studio` shows **25 tables** (User, Course, Lesson, Enrollment, …)

**C. Health API**
```powershell
Invoke-RestMethod http://localhost:3000/api/health
```
- [ ] After the migration it returns `"database": "connected"`.
      (Before the migration it returns `"disconnected"` — expected.)

**D. Production check**
- [ ] `npm run build` finishes with "Compiled successfully"
- [ ] `npm start` → page still loads at http://localhost:3000

---

## 7. Architecture decisions (explain these at your defense)

1. **App Router, not Pages Router** — files in `src/app` map 1:1 to URLs,
   components can be server-side by default (faster, no hydration cost), and
   API routes live next to the data they serve.
2. **Design tokens in `tailwind.config.ts`** — the brand colors
   (`primary-500 = #7655E8`, `primary-600 = #6040D5`) are defined **once**;
   every component uses semantic names like `bg-primary-500`, so a rebrand or
   dark mode later touches one file, not 50.
3. **`src/lib/prisma.ts` singleton** — in dev mode Next.js re-imports modules on
   every hot reload; without the `globalThis` guard you'd leak database
   connections until PostgreSQL refuses new ones. This is Prisma's recommended
   pattern for Next.js.
4. **One normalized schema now, used by all future phases** — e.g.
   `Enrollment @@unique([studentId, courseId])` makes double-enrollment
   impossible at the *database* level, not just in code. Composite uniques like
   `Lesson @@unique([courseId, order])` and `UserAchievement @@unique([userId, achievementId])`
   enforce business rules without extra endpoints.
5. **`/api/health`** — a tiny endpoint that proves the app *and* the database
   are alive; it's what you demo in the first 30 seconds of the defense.
6. **`.env` is git-ignored; `.env.example` is committed** — secrets (DB password,
   and later `OPENAI_API_KEY`) never reach GitHub.

---

## 8. Troubleshooting

| Symptom | Fix |
|---|---|
| `npm`/`npx` blocked in PowerShell | `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser` |
| `password authentication failed for user "postgres"` | Your `.env` password ≠ your real PostgreSQL superuser password. Match them. |
| `getaddrinfo ENOTFOUND localhost` or connection refused | PostgreSQL service isn't running: `services.msc` → start **postgresql-x64-16** |
| Port 3000 already in use | `npm run dev -p 3001` |
| `prisma migrate dev` says environment variable `DATABASE_URL` not found | `.env` must be in the **project root** (same folder as `package.json`), and restart the terminal |
| Build fails mentioning `@prisma/client` | Run `npx prisma generate` once, then `npm run build` again |
| Fonts fail to load (offline build) | Next.js downloads Inter at build time — check internet, or ask mentor to swap to a system font stack in `src/app/layout.tsx` |

---

## 9. Roadmap ahead

| Phase | Modules |
|---|---|
| **2 — Authentication** | Auth.js + bcrypt, register/login, roles, protected routes |
| **3 — Dashboards** | Student / Instructor / Admin dashboards + shared sidebar layout |
| **4 — Course management** | Courses, lessons, enrollment, progress tracking |
| **5 — AI** | Learning assistant, **personalized roadmap generator**, AI quiz generator |
| **6 — Collaboration** | Socket.IO chat, study groups, projects, notifications, Cloudinary uploads |
| **7 — Advanced** | Gamification, portfolios, analytics |
| **8 — Testing & deployment** | Test suite, security pass, production deploy, diagrams & report |

*Phase 2 starts only after every Phase 1 checklist item above is green.*
