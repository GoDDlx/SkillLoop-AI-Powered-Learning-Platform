# SkillLoop — Phase 1 Delivery Guide

**Phase 1 — Foundation**
Status: ✅ **complete and verified** · Platform: Windows 11 (PowerShell) · Purpose: BCA final-year project

This document is the complete Phase 1 hand-over: what to install, how the project is structured,
how to run it, how to test it, and *why* each important decision was made (so you can defend it).

> Everything marked ✅ below was actually executed while building this phase — build, lint,
> type-check, database migration and browser interaction tests. Nothing is described as working
> on the basis of "it should".

---

## 0. What Phase 1 delivers

| Deliverable | Where |
| --- | --- |
| Responsive landing page (10 sections, purple SaaS design) | `src/app/(marketing)/page.tsx` + `src/components/landing/*` |
| Reusable UI component library | `src/components/ui/*` (11 components) |
| Design tokens (colours, radii, shadows, animations) | `tailwind.config.ts`, `src/app/globals.css` |
| Root + route-group layouts, fonts, metadata, 404 | `src/app/layout.tsx`, `src/app/(marketing)/layout.tsx`, `src/app/not-found.tsx` |
| Complete PostgreSQL schema (27 tables) + first migration | `prisma/schema.prisma`, `prisma/migrations/20261031095044_init/` |
| Prisma client singleton + env validation | `src/lib/prisma.ts`, `src/lib/env.ts` |
| Health-check REST endpoint | `src/app/api/health/route.ts` |
| SEO files | `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/icon.svg` |
| Documentation | `README.md`, `docs/*.md` |

**Explicitly deferred to Phase 2+:**
Auth forms (`/login`, `/register` currently render a labelled "coming in Phase 2" page — they do
**not** pretend to accept credentials), dashboards, course data, AI calls, Socket.IO, uploads.

---

## 1. Required software (Windows 11)

### 1.1 Install with winget (recommended)

Open **Windows Terminal → PowerShell** and run:

```powershell
winget install --id OpenJS.NodeJS.LTS -e
winget install --id PostgreSQL.PostgreSQL.16 -e
winget install --id Git.Git -e
winget install --id Microsoft.VisualStudioCode -e
```

**Close the terminal and open a new PowerShell window** — `winget` updates the PATH, but running
processes do not see it.

### 1.2 Verify

```powershell
node --version      # v20.x or v22.x
npm --version       # 10.x or 11.x
git --version
psql --version      # 16.x
code --version
```

Expected: Node 20+, npm 10+, PostgreSQL 16.x. If `psql` is "not recognised", either reopen the
terminal or add `C:\Program Files\PostgreSQL\16\bin` to your PATH.

### 1.3 During the PostgreSQL installer

- **Password for the `postgres` superuser:** choose something you will remember (e.g. `skillloop123`).
  It goes into `DATABASE_URL`.
- **Port:** keep `5432`.
- **Locale:** default is fine.
- Stack Builder at the end: **skip** (not needed).

### 1.4 Make sure the database service is running

```powershell
Get-Service -Name postgresql*        # Status should be "Running"
Start-Service postgresql-x64-16      # start it if it is stopped (run PowerShell as Administrator)
```

### 1.5 VS Code extensions

Open the project in VS Code (`code .`) and accept the recommended extensions popup — or install:

```powershell
code --install-extension bradlc.vscode-tailwindcss
code --install-extension Prisma.prisma
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
```

> ⚠️ **Keep the project outside OneDrive.** OneDrive sync locks files during `npm run build` and
> produces random `EPERM` errors. Use e.g. `C:\dev\skillloop`.

---

## 2. Project structure

```text
skillloop/
├── .env                       # your secrets (never committed — already in .gitignore)
├── .env.example               # template to copy
├── .editorconfig
├── .vscode/extensions.json    # recommended extensions
├── eslint.config.mjs          # ESLint 9 flat config
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts         # ★ design tokens
├── tsconfig.json              # strict mode + "@/*" alias
│
├── prisma/
│   ├── schema.prisma          # ★ 27 models / 17 enums
│   └── migrations/
│       ├── migration_lock.toml
│       └── 20261031095044_init/migration.sql
│
├── docs/
│   ├── PHASE-1-GUIDE.md       # ← you are here
│   ├── ARCHITECTURE.md
│   ├── DATABASE.md
│   ├── TESTING.md
│   └── screenshots/           # images of the running app (for the report)
│
└── src/
    ├── app/
    │   ├── layout.tsx         # root: fonts, metadata, skip-link
    │   ├── globals.css        # Tailwind layers + base/component/utility classes
    │   ├── not-found.tsx
    │   ├── icon.svg
    │   ├── robots.ts
    │   ├── sitemap.ts
    │   │
    │   ├── (marketing)/       # ← route group: no URL segment
    │   │   ├── layout.tsx     # navbar + main + footer shell
    │   │   └── page.tsx       # "/" — landing page composition
    │   │
    │   ├── (auth)/
    │   │   ├── layout.tsx
    │   │   ├── login/page.tsx
    │   │   └── register/page.tsx
    │   │
    │   └── api/
    │       └── health/route.ts
    │
    ├── components/
    │   ├── ui/                # Button, Badge, Avatar, BrandLogo, Container,
    │   │                      # SectionHeading, ProgressBar, ProgressRing,
    │   │                      # CountUp, SocialMarks
    │   ├── layout/            # Navbar, Footer, PhasePlaceholder
    │   └── landing/           # Hero, HeroPreview, StatsSection, FeaturesSection,
    │                          # RoadmapSection, AICopilotSection, RolesSection,
    │                          # HowItWorks, TestimonialsSection, FAQSection, CTASection
    ├── lib/
    │   ├── prisma.ts
    │   ├── env.ts
    │   ├── site.ts
    │   └── utils.ts
    └── types/index.ts
```

**39 TypeScript/TSX files · ~3,800 lines of source** (excluding dependencies and generated files).

---

## 3. Installation commands (exact order)

```powershell
# ── 3.1 go to the project folder ──────────────────────────────────────────────
cd C:\dev\skillloop

# ── 3.2 install dependencies (creates node_modules, ~1 min) ───────────────────
npm install

# ── 3.3 create your environment file ─────────────────────────────────────────
Copy-Item .env.example .env

# ── 3.4 open it and set your PostgreSQL password ─────────────────────────────
notepad .env
#   DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/skillloop?schema=public"
#   AUTH_SECRET="..."   ← generate in step 3.7
```

```powershell
# ── 3.5 create the database (prompts for the postgres password) ──────────────
psql -U postgres -c "CREATE DATABASE skillloop;"

# verify it exists
psql -U postgres -l
```

```powershell
# ── 3.6 validate + generate the Prisma client, then create the tables ────────
npx prisma validate
npx prisma generate
npx prisma migrate dev --name init
```

Expected tail of the migration output:

```text
Applying migration `20261031095044_init`
Your database is now in sync with your schema.
✔ Generated Prisma Client (v6.19.3)
```

```powershell
# ── 3.7 generate the auth secret you will need in Phase 2 ────────────────────
npx auth secret
# copies a random value into .env as AUTH_SECRET

# ── 3.8 run the app ──────────────────────────────────────────────────────────
npm run dev
```

Open <http://localhost:3000>.

> **If you prefer a GUI for the database:** `npx prisma studio` → <http://localhost:5555>.
> You should see all 27 tables (`User`, `Course`, `LearningRoadmap`, …).

---

## 4. Complete landing page source code

Every file below exists in the repository with its full, working source — **no pseudocode**.
This section explains what each file contains and *where it goes*, so you can rebuild it by hand
or navigate the code confidently during your defence.

### 4.1 File map

| # | File | Purpose |
| --- | --- | --- |
| 1 | `src/app/layout.tsx` | Root HTML shell, self-hosted fonts (Inter + Plus Jakarta Sans), metadata/OG tags, skip-link |
| 2 | `src/app/globals.css` | Tailwind `base/components/utilities` layers, focus rings, reduced-motion, `.section`, `.glass-panel`, `.bg-dot-grid`, `.text-gradient` |
| 3 | `src/lib/site.ts` | Brand name, tagline, nav links, footer columns (single source of truth) |
| 4 | `src/lib/utils.ts` | `cn()` (clsx + tailwind-merge), `formatNumber`, `formatPercent`, `getInitials` |
| 5 | `src/types/index.ts` | `Role`, `RoadmapWeek`, `RoadmapPlan`, `FaqItem`, `Testimonial`, … |
| 6 | `src/components/ui/Button.tsx` | `Button` + `ButtonLink` with 5 variants × 3 sizes, one shared `buttonStyles()` |
| 7 | `src/components/ui/Badge.tsx` | Pill label, 4 tones, optional status dot |
| 8 | `src/components/ui/Container.tsx` | Centred `max-w-7xl` wrapper with responsive padding |
| 9 | `src/components/ui/SectionHeading.tsx` | Eyebrow + title + description block (keeps vertical rhythm identical) |
| 10 | `src/components/ui/BrandLogo.tsx` | Inline SVG "loop" mark + wordmark |
| 11 | `src/components/ui/Avatar.tsx` | Initials avatar (no network images → works offline) |
| 12 | `src/components/ui/ProgressBar.tsx` | Accessible progress bar (`role="progressbar"`, aria values) |
| 13 | `src/components/ui/ProgressRing.tsx` | SVG donut with gradient stroke |
| 14 | `src/components/ui/CountUp.tsx` | IntersectionObserver count-up animation (respects reduced motion) |
| 15 | `src/components/ui/SocialMarks.tsx` | GitHub / LinkedIn / X glyphs (lucide v1 removed brand icons) |
| 16 | `src/components/layout/Navbar.tsx` | Sticky navbar, scroll state, mobile drawer (ESC, scroll lock, ARIA) |
| 17 | `src/components/layout/Footer.tsx` | 4 link columns, socials, project credit |
| 18 | `src/components/layout/PhasePlaceholder.tsx` | Honest "coming in Phase 2" page (delete in Phase 2) |
| 19 | `src/components/landing/Hero.tsx` | Headline, CTAs, proof points, social proof, campus strip |
| 20 | `src/components/landing/HeroPreview.tsx` | Mock student dashboard (pure markup, no screenshots) |
| 21 | `src/components/landing/StatsSection.tsx` | 4 animated statistics |
| 22 | `src/components/landing/FeaturesSection.tsx` | 5-card bento grid + "also in the loop" chips |
| 23 | `src/components/landing/RoadmapSection.tsx` | ★ **Interactive 8-week roadmap demo** (tabs + progress state) |
| 24 | `src/components/landing/AICopilotSection.tsx` | AI mentor feature + chat mock |
| 25 | `src/components/landing/RolesSection.tsx` | Student / Instructor / Admin tabs |
| 26 | `src/components/landing/HowItWorks.tsx` | 4-step process with connector line |
| 27 | `src/components/landing/TestimonialsSection.tsx` | 3 quote cards |
| 28 | `src/components/landing/FAQSection.tsx` | Single-open accessible accordion |
| 29 | `src/components/landing/CTASection.tsx` | Gradient conversion banner |
| 30 | `src/app/(marketing)/layout.tsx` | Route-group shell: Navbar + `<main id="main">` + Footer |
| 31 | `src/app/(marketing)/page.tsx` | Composes the 10 sections in order |
| 32 | `src/app/(auth)/layout.tsx` | Focused auth shell |
| 33 | `src/app/(auth)/login/page.tsx`, `register/page.tsx` | Phase 2 placeholders (noindex) |
| 34 | `src/app/api/health/route.ts` | `GET /api/health` → 200/503 + DB latency |
| 35 | `src/app/not-found.tsx` | Branded 404 |
| 36 | `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/icon.svg` | SEO + favicon |

### 4.2 Section order on the page

`Hero → StatsSection → FeaturesSection → RoadmapSection → AICopilotSection → RolesSection →
HowItWorks → TestimonialsSection → FAQSection → CTASection`

Each section is an independent component with its own `id` (`#features`, `#roadmap`,
`#ai-copilot`, `#roles`, `#how-it-works`, `#faq`, `#get-started`) that the navbar links to.
Reordering, deleting or A/B-testing a section means touching only `page.tsx`.

### 4.3 Three code excerpts worth understanding

**(a) One button definition, two renderers** — `src/components/ui/Button.tsx`

```tsx
const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand-gradient text-white shadow-brand-glow hover:-translate-y-0.5 hover:shadow-lift …",
  secondary: "bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-200 hover:bg-brand-100 …",
  outline: "bg-white text-ink-800 ring-1 ring-inset ring-ink-200 shadow-soft …",
  ghost: "text-ink-600 hover:bg-brand-50 hover:text-brand-700",
  white: "bg-white text-brand-700 shadow-soft …",
};

export function buttonStyles({ variant = "primary", size = "md", className } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

export function ButtonLink({ href, variant, size, … }) {
  return <Link href={href} className={buttonStyles({ variant, size, className })} … />;
}
```

Why: `buttonStyles()` can style a `<button>`, a `<Link>`, or (later) a third-party element
without duplicating classes — the single reason the UI stays consistent.

**(b) The roadmap demo's state** — `src/components/landing/RoadmapSection.tsx`

```tsx
const [activeIndex, setActiveIndex] = useState(2);
const [completedIds, setCompletedIds] = useState<string[]>(
  ROADMAP.filter((w) => w.completed).map((w) => w.id),
);
const activeWeek = ROADMAP[activeIndex] ?? ROADMAP[0]!;   // safe under noUncheckedIndexedAccess
const progress = (completedIds.length / ROADMAP.length) * 100;

const toggleComplete = (id: string) =>
  setCompletedIds((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
```

Why this shape: the week data is a plain array of typed `RoadmapWeek` objects — the *same* shape the
`RoadmapMilestone` table will return in Phase 5, so the component will not need rewriting; it will
just receive real data from the server instead of a constant.

**(c) Accessible accordion** — `src/components/landing/FAQSection.tsx`

```tsx
<button
  type="button"
  onClick={() => setOpenIndex(isOpen ? null : index)}
  aria-expanded={isOpen}
  aria-controls={`faq-panel-${index}`}
  id={`faq-button-${index}`}
>
  …
</button>
<div id={`faq-panel-${index}`} role="region" aria-labelledby={`faq-button-${index}`} hidden={!isOpen}>
```

Why: `aria-expanded`/`aria-controls` are what screen readers announce; `hidden` removes collapsed
text from the accessibility tree *and* from tab order. No extra library needed.

### 4.4 What is a Client Component and why

Only four files use `"use client"`: `Navbar.tsx`, `RoadmapSection.tsx`, `RolesSection.tsx`,
`FAQSection.tsx`, `CountUp.tsx` (five counting `CountUp`). They are the only ones that need state
or browser APIs. Everything else is a **React Server Component**, so it ships **zero** JavaScript
to the browser — the landing page's first-load JS is only **126 kB** including React.

---

## 5. Responsive CSS and UI components

### 5.1 Design tokens (`tailwind.config.ts`)

```ts
brand:   { 600: "#7655E8", 700: "#6040D5", … }   // purple scale
ink:     { 900: "#1A1A2E", 500: "#71718F", … }   // blue-tinted neutrals
lavender:{ 50: "#FBFAFF", 100: "#F6F3FF" }       // page backgrounds
boxShadow: { soft, card, lift, "brand-glow" }
backgroundImage: { "brand-gradient", "brand-soft", "grid-light", "brand-radial" }
animation: { "fade-up", float, shimmer, marquee, "grow-bar" }
```

Changing `brand.600` once re-themes buttons, links, rings, badges and gradients everywhere.

### 5.2 Breakpoint strategy (mobile-first)

| Width | Layout behaviour |
| --- | --- |
| `< 640` | Single column, full-width CTAs, hamburger menu, stacked cards |
| `640–1023` | 2-column feature grid, hero preview centred below copy |
| `1024+` | 2-column hero, 3-column bento grid, 4-step horizontal process, sticky FAQ heading |

Verified at **320 / 360 / 390 / 820 / 1440 px** — no horizontal scroll at any of them
(see `docs/TESTING.md`).

### 5.3 The layout bug worth remembering (a real interview question)

A long code sample inside the AI section made the *entire page* 563 px wide on a 390 px phone.
Cause: a **grid/flex item's default `min-width` is `auto`**, which means "never shrink below my
content's intrinsic minimum" — so one long `<pre>` line stretched its column, which stretched the
grid, which stretched the page.

Fix (in that order of preference):

1. `min-w-0` on the grid/flex items that contain scrollable or long content,
2. `overflow-x-auto` on the `<pre>` itself so it scrolls instead of pushing,
3. a final safety net: `overflow-x-clip` on the marketing layout wrapper.

This exact class of bug also appeared in the roadmap and testimonial cards; all are fixed and
re-verified by an automated layout audit.

### 5.4 Accessibility checklist implemented

- Skip-to-content link, visible on keyboard focus
- `:focus-visible` rings using the brand colour on every interactive element
- Tabs use `role="tablist"` / `role="tab"` / `aria-selected` / `aria-controls`; panels use
  `role="tabpanel"` + `aria-labelledby`
- Accordion uses `aria-expanded` + `hidden`
- Mobile drawer: `aria-expanded`, `aria-controls`, closes on **Escape**, locks body scroll
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`
- Decorative SVGs and icons marked `aria-hidden="true"`
- `prefers-reduced-motion: reduce` disables every animation and smooth scroll
- Colour contrast: body text `ink-500/600` on white (≥ 4.5:1); no text below 11 px

---

## 6. PostgreSQL and Prisma configuration

### 6.1 Anatomy of `DATABASE_URL`

```text
postgresql://postgres:skillloop123@localhost:5432/skillloop?schema=public
└── scheme ─┘ └user─┘ └──password─┘ └host──┘└port┘└─db name─┘ └──schema─┘
```

- If your password contains `@ : / ? # %`, percent-encode it (`@` → `%40`) or change the password.
- The database (`skillloop`) must exist *before* migrating; Prisma creates tables, not databases.
- `?schema=public` is Prisma's default namespace — leave it.

### 6.2 `prisma/schema.prisma` at a glance

```prisma
generator client { provider = "prisma-client-js" }

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")   // never hard-code a connection string
}
```

Phase 1 ships the **complete** schema for all 8 phases (27 models, 17 enums) so later phases only
add code, never a redesign: `User`, `StudentProfile`, `InstructorProfile`, `Category`, `Course`,
`Lesson`, `Enrollment`, `LessonProgress`, `Quiz`, `Question`, `QuestionOption`, `QuizAttempt`,
`QuizAnswer`, `Assignment`, `Submission`, `Project`, `StudyGroup`, `GroupMember`, `Message`,
`Notification`, `Achievement`, `UserAchievement`, `LearningRoadmap`, `RoadmapMilestone`,
`AIConversation`, `AIMessage`, `Report`.

Full reference: **[DATABASE.md](DATABASE.md)**.

### 6.3 Migration workflow you will repeat in every phase

```powershell
# after editing schema.prisma
npx prisma format                       # tidy the schema
npx prisma validate                     # catch errors before touching the DB
npx prisma migrate dev --name add_courses   # create + apply + regenerate client

# inspecting
npx prisma studio                       # GUI at http://localhost:5555
psql -U postgres -d skillloop -c "\dt"  # list tables in the terminal
```

`prisma migrate dev` writes SQL into `prisma/migrations/<timestamp>_<name>/migration.sql`.
**Commit those files** — they are the reproducible history of your database and are part of your
project report ("database evolution").

### 6.4 Secrets

| Variable | Where it lives | Client-visible? |
| --- | --- | --- |
| `DATABASE_URL` | `.env` (server only) | ❌ never |
| `AUTH_SECRET` | `.env` (server only) | ❌ never |
| `AI_API_KEY` | `.env` (server only) | ❌ never |
| `CLOUDINARY_*` | `.env` (server only) | ❌ never |
| `NEXT_PUBLIC_*` | `.env` | ✅ inlined into the bundle |

Rule: **anything without the `NEXT_PUBLIC_` prefix is safe to put in a server file and unsafe to
reference from a `"use client"` component.** `.env` is already in `.gitignore`; only
`.env.example` (with empty placeholders) is committed.

---

## 7. How to run the application

```powershell
npm run dev          # development, hot reload → http://localhost:3000
npm run build        # production build (also type-checks and lints)
npm run start        # serve the production build
npm run dev -- -p 3001   # if port 3000 is taken
```

### Routes in Phase 1

| Route | Type | Expected |
| --- | --- | --- |
| `/` | Static (SSG) | Landing page, 200 |
| `/login` | Static | Phase 2 placeholder, 200, `noindex` |
| `/register` | Static | Phase 2 placeholder, 200, `noindex` |
| `/api/health` | Dynamic | `200` + `{"status":"ok","database":"connected"}` · `503` when the DB is down |
| `/robots.txt`, `/sitemap.xml`, `/icon.svg` | Static | Generated by Next.js |
| anything else | — | Branded 404, HTTP 404 |

### Production sanity check

```powershell
npm run build
npm run start
# then repeat the browser checks below against http://localhost:3000
```

---

## 8. Testing procedures

### 8.1 Static checks (run these first, they catch most problems)

```powershell
npm run typecheck    # expect: no output (exit code 0)
npm run lint         # expect: no output (exit code 0)
npm run build        # expect: "✓ Compiled successfully" + route table
```

### 8.2 API test

```powershell
Invoke-RestMethod http://localhost:3000/api/health
```

Expected (PostgreSQL running):

```text
status       : ok
service      : skillloop
database     : connected
latencyMs    : 110
timestamp    : 2026-10-31T09:59:12.993Z
environment  : development
```

Now test the failure path — stop the database and call it again:

```powershell
Stop-Service postgresql-x64-16 -Force     # PowerShell as Administrator
Invoke-WebRequest http://localhost:3000/api/health | Select-Object StatusCode
# → 503, body: {"status":"degraded","database":"unavailable", …}
Start-Service postgresql-x64-16
```

This proves the endpoint reports reality instead of always returning "ok".

### 8.3 Database test

```powershell
psql -U postgres -d skillloop -c "\dt"       # 27 tables + _prisma_migrations
psql -U postgres -d skillloop -c "\d \"User\""   # inspect columns/indexes of one table
npx prisma studio                            # visual confirmation
```

### 8.4 Browser test checklist (manual)

Run `npm run dev`, then walk through this list. Every row was executed with an automated
headless Chromium run during development; the "Expected" column is what you should see.

| # | Action | Expected |
| --- | --- | --- |
| 1 | Open `/` at 1440×900 | Hero, no horizontal scrollbar |
| 2 | Resize to 390 px wide | Hamburger appears; content stacks; **no sideways scroll** |
| 3 | Click a navbar link (e.g. Features) | Smooth scroll, heading not hidden under the navbar |
| 4 | Click "Wk 6" in the roadmap card | Panel title changes to "SQL for analysts" |
| 5 | Click "Mark complete" | Button becomes "Completed"; counter `2/8 → 3/8` |
| 6 | Click "Generate roadmap" | Blue info note explains live generation arrives in Phase 5 |
| 7 | Switch role tab to Instructor | Headline and capability list change |
| 8 | Open FAQ item 4 | Expands; item 1 collapses (single-open behaviour) |
| 9 | Mobile: open menu, press `Escape` | Drawer closes; page scroll works again |
| 10 | Tab through the page | Focus ring visible on every control; skip-link appears first |
| 11 | Visit `/does-not-exist` | Branded 404 with working buttons |
| 12 | Visit `/register` | "Coming in Phase 2" page — no broken form |

### 8.5 Results recorded for this phase

| Check | Result |
| --- | --- |
| `npm run typecheck` | ✅ 0 errors |
| `npm run lint` | ✅ 0 errors / 0 warnings |
| `npm run build` | ✅ 9 routes, first-load JS 126 kB for `/` |
| `prisma validate` + `migrate dev` | ✅ 27 tables created in PostgreSQL |
| `GET /api/health` (DB up/down) | ✅ 200 / 503 as designed |
| Browser interaction suite | ✅ 15/15 checks passed, 0 console errors |
| Responsive audit (320/360/390/820/1440) | ✅ no horizontal overflow |

Details and environment: **[TESTING.md](TESTING.md)**.

---

## 9. Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| `Environment variable not found: DATABASE_URL` | `.env` missing or not saved | `Copy-Item .env.example .env`, fill it in, restart `npm run dev` |
| `Can't reach database server at localhost:5432` | PostgreSQL service stopped | `Start-Service postgresql-x64-16` (Admin) or Services → start it |
| `P1000 / password authentication failed` | Wrong password or unescaped `@` | Fix `DATABASE_URL`, percent-encode special characters |
| `database "skillloop" does not exist` | DB not created | `psql -U postgres -c "CREATE DATABASE skillloop;"` |
| `Port 3000 is in use` | Another dev server | `npm run dev -- -p 3001` |
| Styles missing / classes ignored | Tailwind `content` globs or cache | Restart dev server; check `tailwind.config.ts` content paths |
| `EPERM` during build | OneDrive/antivirus lock | Move project out of OneDrive; close editors holding files |
| `next: command not found` | `npm install` not run | `npm install` |
| Fonts fail to download | Offline build | Build once online (fonts are downloaded at build time and then self-hosted) |
| Prisma client types stale | Schema changed | `npx prisma generate` |

---

## 10. Implementation decisions (defence notes)

These are the questions a panel is most likely to ask, with the answer baked into the code.

**1. Why Next.js App Router instead of separate React + Express?**
One deployable unit; React Server Components render data-heavy dashboards on the server (no
loading flash, no leaking DB credentials), while route handlers provide the REST API. Later phases
add a custom Node server only for Socket.IO, keeping everything else on Next.js.

**2. Why PostgreSQL + Prisma rather than MongoDB?**
The domain is deeply relational (student → enrollment → lesson progress → quiz attempts). Foreign
keys, unique constraints (`@@unique([studentId, courseId])`) and transactions prevent duplicate
enrolments and orphaned rows; Prisma gives type-safe queries and migrations that can be shown as
SQL in the report.

**3. Why is the whole 27-table schema created in Phase 1?**
Because the landing page, the roadmap feature and the dashboards all read the same entities.
Designing the schema once — with indexes and constraints — avoids migrations that break earlier
phases. Phase 1 only *uses* `POST /api/health`; the other tables stay empty until their phase.

**4. Why is the road map demo static instead of calling AI now?**
The prompt is honest by design: Phase 5 adds the server route, rate limiting, prompt versioning and
persistence. The UI already consumes the same data shape (`RoadmapWeek`) the database returns, so
swapping in the real API is a data-source change, not a redesign. A placeholder that pretends to be
AI would be a defect, not a feature.

**5. Why `"use client"` on only five components?**
Server Components cut the JavaScript shipped to the browser (~126 kB first load) and let the page
stay static and cache-friendly. Interactivity is isolated to where state genuinely lives.

**6. How is the design made consistent?**
All colours, radii, shadows and animations are tokens in `tailwind.config.ts`; all spacing rhythm
comes from `Container` + `SectionHeading`; all buttons come from one `buttonStyles()` function.
There is no ad-hoc hex colour anywhere in the components.

**7. How is security handled before login even exists?**
`.env` is git-ignored; `DATABASE_URL` is never imported into client code; `src/lib/env.ts` validates
server environment variables with Zod at startup; the root layout ships no secrets; Prisma is
imported only from server files. Phase 2 adds bcrypt, Auth.js sessions, middleware route guards and
per-route role checks — the plan is documented in `docs/ARCHITECTURE.md`.

**8. What would you do differently with more time?**
Add automated visual-regression tests, extract the roadmap data into `prisma/seed.ts` so the demo
matches the database exactly, and add i18n (Nepali/English) — all listed in the Phase 8 backlog.

---

## 11. Before starting Phase 2

1. ✅ `.env` filled in, `npx prisma migrate dev` applied, `npm run dev` working.
2. ✅ `npm run typecheck`, `npm run lint`, `npm run build` all clean.
3. ✅ `/api/health` returns 200 with `"database":"connected"`.
4. Commit and push so Phase 1 is safe:

```powershell
git init
git add .
git commit -m "Phase 1: foundation, design system, landing page, Prisma schema"
git branch -M main
git remote add origin https://github.com/<your-username>/skillloop.git
git push -u origin main
```

**Phase 2 will add:** `next-auth@5` + `bcryptjs`, a `Credentials` provider with Zod-validated
registration, `StudentProfile`/`InstructorProfile` creation on signup, JWT session strategy with
`role` claims, a `middleware.ts` route guard, and real login/register pages replacing
`PhasePlaceholder`. Tell me when Phase 1 is running on your machine and we will start there.
