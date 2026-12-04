# SkillLoop — Phase 1 Test Report

**Phase:** 1 — Foundation
**Result:** ✅ all executed checks passed after three defects were found and fixed (see §9)

---

## 1. Verification environment

| Item | Value used while building |
| --- | --- |
| Node.js | 20.20.2 |
| npm | 10.8.2 |
| PostgreSQL | 17 (schema targets 16+, identical SQL for both) |
| Next.js | 15.5.28 |
| Browser for UI tests | Headless Chromium (Playwright driver, viewports 320–1440 px) |

> The development sandbox used to build Phase 1 was Linux, with a real local PostgreSQL instance.
> The Windows 11 commands in [PHASE-1-GUIDE.md](PHASE-1-GUIDE.md) are the equivalent PowerShell
> steps; they use the same npm/Prisma/psql tooling and no OS-specific code exists in the project.
> Re-run §2–§5 on your machine after installing — that is your evidence for the report.

---

## 2. Static checks

| Command | Expected | Actual |
| --- | --- | --- |
| `npm run typecheck` (`tsc --noEmit`) | 0 errors | ✅ 0 errors |
| `npm run lint` (`eslint .`) | 0 errors, 0 warnings | ✅ clean |
| `npx prisma validate` | schema valid | ✅ "The schema at prisma/schema.prisma is valid 🚀" |
| `npm run build` | compiles, lints, prerenders | ✅ "✓ Compiled successfully", 9 routes |

Build output (recorded):

```text
Route (app)                              Size  First Load JS
┌ ○ /                                 10.9 kB         126 kB
├ ○ /_not-found                         133 B         103 kB
├ ƒ /api/health                         133 B         103 kB
├ ○ /icon.svg                             0 B            0 B
├ ○ /login                            1.49 kB         108 kB
├ ○ /register                         1.49 kB         108 kB
├ ○ /robots.txt                         133 B         103 kB
└ ○ /sitemap.xml                        133 B         103 kB
+ First Load JS shared by all                       103 kB
```

`○` static · `ƒ` dynamic — the landing page prerenders to static HTML, `/api/health` stays dynamic.

---

## 3. Database tests

| Test | Command | Result |
| --- | --- | --- |
| Migration applies cleanly | `npx prisma migrate dev --name init` | ✅ `Applying migration 20261031095044_init` → "Your database is now in sync with your schema" |
| Prisma Client generates | (same command) | ✅ `Generated Prisma Client (v6.19.3)` |
| Tables exist | `psql -U postgres -d skillloop -c "\dt"` | ✅ 27 tables + `_prisma_migrations` = 28 relations |
| Health endpoint reaches DB | `GET /api/health` | ✅ `200 {"database":"connected","latencyMs":110}` |

Tables confirmed by `\dt`:
`AIConversation, AIMessage, Achievement, Assignment, Category, Course, Enrollment, GroupMember,
InstructorProfile, LearningRoadmap, Lesson, LessonProgress, Message, Notification, Project,
Question, QuestionOption, Quiz, QuizAnswer, QuizAttempt, Report, RoadmapMilestone, StudentProfile,
StudyGroup, Submission, User, UserAchievement`

---

## 4. API tests

| Scenario | Request | Expected | Actual |
| --- | --- | --- | --- |
| Healthy | `GET /api/health` with PostgreSQL running | `200` + `status: ok` | ✅ 200, latency 110 ms |
| Degraded | stop PostgreSQL service, then `GET /api/health` | `503` + `status: degraded` | ✅ 503, `{"status":"degraded","database":"unavailable"}` |
| Recovery | start PostgreSQL, repeat | `200` again | ✅ 200 (no restart of Next.js required) |
| 404 handling | `GET /does-not-exist` | branded 404 page, HTTP 404 | ✅ |
| Route exists | `GET /register` | `200`, `noindex` | ✅ |

The degraded case is the important one: it proves the endpoint reflects reality instead of
returning a hard-coded `ok`.

---

## 5. UI interaction tests (headless Chromium)

Automated suite against `http://localhost:3000` — **15/15 passed**, zero console errors.

| # | Check | Result |
| --- | --- | --- |
| 1 | Roadmap week tab switches panel content ("Cleaning messy…" → "SQL for analysts") | ✅ PASS |
| 2 | "Mark complete" updates roadmap counter `2/8 → 3/8` | ✅ PASS |
| 3 | "Generate roadmap" reveals the Phase 5 status note | ✅ PASS |
| 4 | Role tab switches panel (Student → Instructor headline) | ✅ PASS |
| 5 | FAQ item 4 starts collapsed (`aria-expanded="false"`) | ✅ PASS |
| 6 | FAQ item 4 expands on click | ✅ PASS |
| 7 | FAQ is single-open (item 1 auto-collapses) | ✅ PASS |
| 8 | Navbar anchor scrolls to `#features` | ✅ PASS |
| 9 | `/register` responds 200 | ✅ PASS |
| 10 | No console/page errors (desktop) | ✅ PASS |
| 11 | Mobile menu toggle visible at 390 px | ✅ PASS |
| 12 | Mobile drawer opens with `role="dialog"` | ✅ PASS |
| 13 | Body scroll locked while drawer open | ✅ PASS |
| 14 | `Escape` closes the drawer (`aria-expanded="false"`) | ✅ PASS |
| 15 | No page errors (mobile) | ✅ PASS |

---

## 6. Responsive / layout audit

Automated audit: turn off the `overflow-x-clip` safety net, then compare each section's width with
the viewport width.

| Viewport | `document.scrollWidth` | Sections overflowing | Horizontal scrollbar |
| --- | --- | --- | --- |
| 320 px | 320 | none | none |
| 360 px | 360 | none | none |
| 390 px | 390 | none | none |
| 820 px (tablet) | 820 | none | none |
| 1440 px (desktop) | 1440 | none | none |

Remaining elements wider than the viewport are **intentional decorative blurs** inside
`overflow-hidden` sections, plus a `<code>` block inside an `overflow-x-auto` `<pre>` (it scrolls).

---

## 7. Accessibility checks

| Check | Method | Result |
| --- | --- | --- |
| Skip-to-content link | keyboard Tab from page load | ✅ appears first, jumps to `#main` |
| Focus visibility | Tab through navbar, CTAs, tabs, accordion | ✅ brand focus ring on every interactive element |
| Tabs semantics | DOM inspection | ✅ `role="tablist"`, `role="tab"`, `aria-selected`, `aria-controls`, `role="tabpanel"` |
| Accordion semantics | DOM inspection | ✅ `aria-expanded` + `aria-controls` + `hidden` |
| Drawer semantics | DOM inspection | ✅ `aria-expanded`, `aria-controls`, `role="dialog"`, `aria-modal` |
| Progress bars | DOM inspection | ✅ `role="progressbar"` with `aria-valuenow/min/max` |
| Reduced motion | emulate `prefers-reduced-motion: reduce` | ✅ animations and smooth scroll disabled |
| Decorative graphics | DOM inspection | ✅ all decorative SVGs/icons `aria-hidden="true"` |
| Heading order | DOM inspection | ✅ one `h1`, sections use `h2`, cards `h3`/`h4` |
| Language & landmarks | DOM inspection | ✅ `<html lang="en">`, `header/nav/main/footer` |

---

## 8. Content honesty checks

| Check | Result |
| --- | --- |
| No fabricated "it works" — AI chat states "connects in Phase 5" | ✅ |
| `/login`, `/register` clearly labelled "Coming in Phase 2" | ✅ |
| Statistics labelled "illustrative figures for the Phase 1 demo" | ✅ |
| Testimonials labelled as sample stories for the design pilot | ✅ |
| No secret keys present in any client component (`grep NEXT_PUBLIC_` / `.env` usage) | ✅ |

---

## 9. Defects found and fixed during Phase 1

| # | Defect | Root cause | Fix |
| --- | --- | --- | --- |
| 1 | Build failed: `Module '"lucide-react"' has no exported member 'Github'` | lucide-react v1 removed brand icons | Replaced with inline SVG marks in `src/components/ui/SocialMarks.tsx` |
| 2 | Page scrolled sideways on phones; AI section cards stretched to 563 px | Long `<pre>` inside a grid/flex item with default `min-width:auto` | `min-w-0` on the grid/flex items + `overflow-x-auto` on the `<pre>` + `overflow-x-clip` safety net |
| 3 | Same overflow class of bug in the roadmap cards and testimonial cards (found by an automated section audit at 320 px) | Missing `min-w-0` on grid items | Added to roadmap panels, feature cards, testimonial figures |
| 4 | Duplicated brand suffix in `<title>` ("… · SkillLoop") | Page title inherited the root template | `title: { absolute: … }` on the landing page |
| 5 | Floating mock cards overlapped real UI text | Absolute positioning too far inside the card | Repositioned to hang off the card corners; the AI quotation moved into normal flow |

Each fix was re-verified with the full suite (typecheck, lint, build, interaction tests, layout
audit) before moving on.

---

## 10. Known limitations (by design in Phase 1)

- No authentication: sessions, protected routes and roles arrive in Phase 2.
- `/login` and `/register` are labelled placeholders — they intentionally contain no form.
- Landing-page statistics, testimonials and the roadmap demo are illustrative constants, not data
  from PostgreSQL. The roadmap demo is labelled "Demo" in the UI.
- No automated unit/E2E test suite committed yet (Playwright and Vitest land in Phase 8); the tests
  above were executed against the running build and are reproducible manually.
- Only English is supported; i18n is a Phase 8 backlog item.

---

## 11. How to reproduce this report on Windows 11

```powershell
cd C:\dev\skillloop
npm install
Copy-Item .env.example .env      # then set DATABASE_URL
psql -U postgres -c "CREATE DATABASE skillloop;"
npx prisma migrate dev --name init

# 1) static checks
npm run typecheck
npm run lint
npm run build

# 2) API tests
npm run dev                      # in a second terminal
Invoke-RestMethod http://localhost:3000/api/health
Stop-Service postgresql-x64-16 -Force
Invoke-WebRequest  http://localhost:3000/api/health | Select-Object StatusCode   # 503
Start-Service postgresql-x64-16

# 3) database
psql -U postgres -d skillloop -c "\dt"
npx prisma studio

# 4) browser checks — walk the 12-row checklist in PHASE-1-GUIDE.md §8.4
#    (DevTools → Toggle device toolbar → test 320/390/768/1440 px and confirm
#     no horizontal scrollbar appears)
```

Capture screenshots of each step for your report appendix; `docs/screenshots/` already holds four
reference images of the running application.
