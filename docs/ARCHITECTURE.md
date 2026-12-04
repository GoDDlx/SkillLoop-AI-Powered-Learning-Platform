# SkillLoop — System Architecture

> Phase 1 documents the foundation; the diagrams already show the target architecture of all
> phases, with Phase 1 boundaries marked. Anything not marked "Phase 1" is planned, not built.

---

## 1. High-level architecture

```mermaid
flowchart TB
    subgraph Client["Browser (desktop + mobile)"]
        UI["React 19 UI<br/>Server & Client Components"]
        RT["Socket.IO client<br/><i>Phase 6</i>"]
    end

    subgraph Next["Next.js 15 — one deployable unit"]
        direction TB
        RSC["Server Components<br/>render on the server"]
        CC["Client Components<br/>Navbar, Roadmap, FAQ, Role tabs"]
        API["Route Handlers (REST)<br/>/api/*"]
        AUTH["Auth.js (Phase 2)<br/>session + RBAC"]
        AI["AI service layer (Phase 5)<br/>prompting, rate limiting"]
        PRISMA["Prisma Client<br/>type-safe data access"]
    end

    subgraph Infra["Infrastructure"]
        PG[("PostgreSQL 16/17")]
        CLOUD[("Cloudinary<br/><i>Phase 4</i>")]
        LLM["AI provider API<br/><i>Phase 5</i>"]
        WS["Socket.IO server<br/><i>Phase 6</i>"]
    end

    UI --> RSC
    UI --> CC
    CC -->|fetch| API
    RT <--> WS
    RSC --> PRISMA
    API --> AUTH
    API --> PRISMA
    API --> AI
    AI --> LLM
    API --> CLOUD
    PRISMA --> PG
    WS --> PG
```

**Design rule:** the browser never talks to PostgreSQL, the AI provider or Cloudinary directly.
Every secret stays on the server; every mutation goes through a route handler or server action that
first checks the session and role.

---

## 2. Request lifecycle (Phase 1, landing page)

```mermaid
sequenceDiagram
    participant B as Browser
    participant N as Next.js Server
    participant P as Prisma → PostgreSQL

    B->>N: GET /
    N->>N: (marketing)/layout.tsx → Navbar + main + Footer
    N->>N: page.tsx composes 10 section components
    N-->>B: HTML (streamed) + 126 kB JS
    Note over B,N: Server Components ship no JS;<br/>only 5 components hydrate
    B-->>N: GET /api/health (optional check)
    N->>P: SELECT 1
    P-->>N: ok
    N-->>B: 200 {"status":"ok","database":"connected"}
```

## 3. Request lifecycle (future — protected API)

```mermaid
sequenceDiagram
    participant B as Browser
    participant M as middleware.ts
    participant R as Route handler
    participant Z as Zod schema
    participant D as Prisma
    participant PG as PostgreSQL

    B->>M: POST /api/courses (cookie session)
    alt no / expired session
        M-->>B: 401 redirect to /login
    else session ok
        M->>R: forward request
        R->>R: requireRole("INSTRUCTOR")
        R->>Z: validate body
        Z-->>R: typed payload
        R->>D: prisma.course.create(...)
        D->>PG: INSERT
        PG-->>D: row
        R-->>B: 201 Created
    end
```

Defence in depth: middleware stops anonymous traffic early, the handler re-checks the role
(never trust the middleware alone), Zod validates shape/types, Prisma parameterises SQL.

---

## 4. Folder architecture and why

```text
src/app/
  (marketing)/   → public pages, share the navbar/footer shell
  (auth)/        → centred auth shell, no navbar
  (dashboard)/   → Phase 3: sidebar + topbar shell, protected
  api/           → REST endpoints, grouped by resource
src/components/
  ui/            → design-system primitives (no business logic)
  layout/        → chrome: Navbar, Footer, PhasePlaceholder
  landing/       → landing sections (one concern per file)
  dashboard/     → Phase 3 feature components
src/lib/         → prisma.ts, env.ts, site.ts, utils.ts, validations/
src/types/       → shared contracts
prisma/          → schema + migrations
```

**Route groups `(name)`** do not appear in the URL — they let different areas of the product have
different layouts without repeating the chrome. That is why the dashboards (Phase 3) will not
inherit the marketing navbar.

**Why `src/`?** Keeps application code separate from config (`tailwind.config.ts`, `next.config.ts`)
and from non-code assets, and it is the layout most Next.js documentation uses today.

---

## 5. Rendering strategy

| Area | Strategy | Reason |
| --- | --- | --- |
| Landing page `/` | Static (prerendered at build) | Content changes rarely; fastest possible TTFB, cacheable on any CDN |
| `/login`, `/register` | Static + client form (Phase 2) | Form is interactive, page shell is static |
| Dashboards (Phase 3) | Dynamic Server Components | Per-user data, must never be cached publicly |
| `/api/health` | `force-dynamic` | Must reflect live database state |
| Course catalogue (Phase 4) | Server-rendered with `revalidate` | SEO-friendly, periodically refreshed |

Interactive islands are marked `"use client"`: `Navbar`, `RoadmapSection`, `RolesSection`,
`FAQSection`, `CountUp`. Everything else is a Server Component.

---

## 6. Design system architecture

```text
tailwind.config.ts  (tokens: colour, radius, shadow, animation, type scale)
        │
        ├── src/app/globals.css      (base layer, .section, .glass-panel, .text-gradient)
        │
        ├── src/components/ui/*      (Button, Badge, Avatar, ProgressBar/Ring, Container,
        │                             SectionHeading, BrandLogo, CountUp, SocialMarks)
        │
        └── src/components/landing/* (compose primitives into sections)
```

Rules that keep the UI consistent as phases are added:

1. No raw hex colours in components — only `brand-*`, `ink-*`, `lavender-*`, `success/warning/danger`.
2. Only `Button`/`ButtonLink` may define button styling (`buttonStyles()`).
3. Every section starts with `Container` and (usually) `SectionHeading` so spacing matches.
4. Icons always come from `lucide-react` (except brand glyphs, which live in `SocialMarks.tsx`).
5. Any new component must pass `npm run typecheck` and `npm run lint` before it is committed.

---

## 7. Data model overview

27 models grouped by concern (full detail in [DATABASE.md](DATABASE.md)):

```mermaid
erDiagram
    User ||--o| StudentProfile : "has"
    User ||--o| InstructorProfile : "has"
    User ||--o{ Course : "teaches"
    Category ||--o{ Course : "groups"
    Course ||--o{ Lesson : "contains"
    Course ||--o{ Enrollment : "receives"
    User ||--o{ Enrollment : "enrols"
    Enrollment ||--o{ LessonProgress : "tracks"
    Lesson ||--o{ LessonProgress : "recorded in"
    Course ||--o{ Quiz : "has"
    Quiz ||--o{ Question : "contains"
    Question ||--o{ QuestionOption : "offers"
    Quiz ||--o{ QuizAttempt : "attempted"
    User ||--o{ QuizAttempt : "takes"
    QuizAttempt ||--o{ QuizAnswer : "records"
    Course ||--o{ Assignment : "has"
    Assignment ||--o{ Submission : "receives"
    User ||--o{ Submission : "submits"
    User ||--o{ Project : "publishes"
    User ||--o{ StudyGroup : "owns"
    StudyGroup ||--o{ GroupMember : "includes"
    User ||--o{ GroupMember : "joins"
    StudyGroup ||--o{ Message : "contains"
    User ||--o{ Notification : "receives"
    Achievement ||--o{ UserAchievement : "awarded as"
    User ||--o{ UserAchievement : "earns"
    User ||--o{ LearningRoadmap : "generates"
    LearningRoadmap ||--o{ RoadmapMilestone : "breaks into"
    User ||--o{ AIConversation : "starts"
    AIConversation ||--o{ AIMessage : "contains"
    User ||--o{ Report : "files"
```

---

## 8. Security architecture

| Layer | Control | Phase |
| --- | --- | --- |
| Transport | HTTPS in production (`AUTH_URL` set to https) | 8 |
| Secrets | `.env` git-ignored; server-only imports; `env.ts` Zod validation | **1** ✅ |
| Passwords | `bcrypt` hash (cost 12), never returned by any query | 2 |
| Sessions | Auth.js JWT in HTTP-only, `SameSite=Lax`, `Secure` cookies | 2 |
| Route access | `middleware.ts` guards `/dashboard`, `/instructor`, `/admin` | 2 |
| Authorisation | `requireRole()` re-checked inside every handler (never UI-only) | 2–4 |
| Input validation | Zod schemas for every request body/query | 2+ |
| Rate limiting | per-user token bucket on AI routes (20 req/hour) | 5 |
| File uploads | server-side MIME/size checks, signed Cloudinary uploads | 4 |
| SQL injection | Prisma parameterised queries only | **1** ✅ |
| XSS | React escaping by default; no `dangerouslySetInnerHTML` anywhere | **1** ✅ |
| CSRF | Auth.js CSRF token + same-site cookies; mutations are POST/PATCH/DELETE | 2 |
| Logging | errors logged server-side, safe messages returned to the client | **1** ✅ (`/api/health`) |

---

## 9. Phase map

| Phase | Architectural addition |
| --- | --- |
| 1 ✅ | App shell, design system, Prisma schema, health API |
| 2 | Auth.js, RBAC, middleware, Zod validation helpers |
| 3 | `(dashboard)` route group, sidebar shell, role-specific pages |
| 4 | Course/lesson/enrollment APIs, Cloudinary uploads, progress recalculation |
| 5 | AI service layer (`src/lib/ai/`), prompt templates, rate limiting |
| 6 | Custom server for Socket.IO, chat/notification events |
| 7 | Aggregation queries for analytics, public portfolio route, badges engine |
| 8 | Vitest + Playwright suites, CI, deployment, report diagrams |
