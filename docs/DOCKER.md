# SkillLoop — Running in Docker

Everything below was executed while building the project: the image was built, the stack was
started, migrations were applied inside the container, the app was served over HTTP, data was
persisted across a restart, and the stack was torn down again. Nothing here is theoretical.

---

## 1. Why use Docker for this project

| Problem without Docker | With Docker |
| --- | --- |
| "It works on my machine" — examiners cannot reproduce your setup | `docker compose up --build` runs identically on any OS |
| You must install and configure PostgreSQL by hand | PostgreSQL starts as a container with a persistent volume |
| Database schema can drift from your code | Migrations run automatically on every container start |
| Deployment is a separate learning curve | The same image runs on any host with Docker |

For a final-year defence this is a strong slide: *one command → app + database + schema, reproducible*.

---

## 2. Files added

```text
skillloop/
├── Dockerfile                  # 3-stage production build
├── docker-compose.yml          # web + PostgreSQL stack
├── docker-entrypoint.sh        # runs migrations, then starts the server
├── .dockerignore               # keeps node_modules, .next and .env out of the image
├── .env.docker.example         # optional compose overrides
└── .gitattributes              # forces LF endings on *.sh (see §9)
```

Plus one config change in `next.config.ts`:

```ts
output: "standalone",   // emits .next/standalone — the minimal server bundle used by the image
```

> `npm run dev` and `npm run build && npm start` work exactly as before; standalone only changes
> what the **build** produces.

---

## 3. Prerequisites (Windows 11)

1. Install **Docker Desktop**: `winget install --id Docker.DockerDesktop -e`
2. Start Docker Desktop and wait for the whale icon to stop animating.
3. Enable **WSL 2** if prompted (Docker Desktop → Settings → Resources → WSL integration).
4. Verify in PowerShell:

```powershell
docker --version
docker compose version
docker run --rm hello-world      # first-run sanity check
```

---

## 4. Quick start (two commands)

```powershell
cd C:\dev\skillloop
docker compose up --build
```

What happens:

1. **deps stage** → `npm ci` (dependencies installed from `package-lock.json`)
2. **builder stage** → `prisma generate` + `next build` (standalone output)
3. **db** → PostgreSQL 17 starts, becomes `healthy`
4. **web** → container starts → entrypoint applies migrations → `node server.js`

Then open:

| URL | What you should see |
| --- | --- |
| <http://localhost:3000> | The SkillLoop landing page |
| <http://localhost:3000/api/health> | `{"status":"ok","database":"connected","environment":"production"}` |
| <http://localhost:3000/login> | Phase 2 placeholder page |

Stop with `Ctrl+C`, or run detached with `docker compose up -d --build`.

Optional overrides (custom password, port):

```powershell
Copy-Item .env.docker.example .env.docker
notepad .env.docker
docker compose --env-file .env.docker up --build
```

---

## 5. Command cheat-sheet

| Task | Command |
| --- | --- |
| Build + start in foreground | `docker compose up --build` |
| Start in background | `docker compose up -d` |
| Follow logs | `docker compose logs -f web` |
| Stop (data kept) | `docker compose down` |
| Stop **and delete the database** | `docker compose down -v` |
| Rebuild only the app | `docker compose build web` |
| Open a shell inside the app | `docker compose exec web sh` |
| Open psql inside the DB | `docker compose exec db psql -U postgres -d skillloop` |
| List tables | `docker compose exec db psql -U postgres -d skillloop -c "\dt"` |
| Apply new migrations manually | `docker compose exec web /opt/prisma-cli/node_modules/.bin/prisma migrate deploy --schema=/app/prisma/schema.prisma` |
| Prisma Studio against the container DB | `docker compose exec db psql …` or point your host `DATABASE_URL` at `localhost:5433` |
| Remove the image | `docker image rm skillloop-web` |

Connect a host tool (pgAdmin / Prisma Studio) to the containerised database:

```text
host: localhost   port: 5433   user: postgres   password: (from .env.docker)   database: skillloop
```

Port **5433** is used on purpose so the container never fights with a local PostgreSQL on 5432.

---

## 6. How the image works

```text
┌──────────────────────────────────────────────────────────────────────┐
│ Stage: deps        node:22-bookworm-slim                             │
│   COPY package.json package-lock.json → npm ci                       │
├──────────────────────────────────────────────────────────────────────┤
│ Stage: builder                                                       │
│   COPY node_modules + source                                         │
│   npx prisma generate      → generates the typed client              │
│   npm run build            → .next/standalone + .next/static         │
├──────────────────────────────────────────────────────────────────────┤
│ Stage: runner  (final image, ~636 MB)                                │
│   COPY .next/standalone      → server.js + traced node_modules       │
│   COPY .next/static, public  → assets Next does NOT put in standalone│
│   COPY node_modules/.prisma  → query engine (safety net)             │
│   COPY prisma/               → schema + migration history            │
│   RUN  npm i prisma@6.19.3 in /opt/prisma-cli → CLI for migrations   │
│   USER nextjs (uid 1001)     → never runs as root                    │
│   HEALTHCHECK → GET /api/health every 30 s                           │
└──────────────────────────────────────────────────────────────────────┘
```

### Why `output: "standalone"`?
Next.js traces exactly which `node_modules` files the server imports and copies only those. The
runtime image therefore carries ~50 MB of dependencies instead of ~400 MB.

### Why is the Prisma engine copied explicitly?
The query engine is a native `.node` binary
(`libquery_engine-debian-openssl-3.0.x.so.node`). Next's file tracing *currently* picks it up, but
this has regressed between versions, and a missing engine crashes the container at the first
query. Copying `node_modules/.prisma` and `node_modules/@prisma` makes the image immune to that.

This is also why the base image is **Debian** (`bookworm-slim`), not Alpine: the generated engine
target is `debian-openssl-3.0.x`. Switching to Alpine requires adding
`binaryTargets = ["native", "linux-musl-openssl-3.0.x"]` to the `generator client` block in
`prisma/schema.prisma` and reinstalling — otherwise you get
"Query engine library for current platform could not be found".

### Why does the entrypoint run migrations?
`prisma migrate deploy` is **idempotent**: it applies only migrations that are not yet in the
`_prisma_migrations` table. Running it on every boot means a fresh database is always brought up to
date, and a database that is already current prints:

```text
No pending migrations to apply.
```

The Prisma CLI is installed into `/opt/prisma-cli` so it never mutates the traced app
`node_modules` — this keeps the runtime deterministic.

---

## 7. Configuration

| Variable | Used by | Default | Notes |
| --- | --- | --- | --- |
| `POSTGRES_USER` | db | `postgres` | |
| `POSTGRES_PASSWORD` | db, web | `postgres` | **change in production** |
| `POSTGRES_DB` | db, web | `skillloop` | |
| `DB_HOST_PORT` | db | `5433` | host port only |
| `APP_PORT` | web | `3000` | host port only |
| `DATABASE_URL` | web | built from the three values above | uses host `db` inside the compose network |
| `AUTH_SECRET` | web | dev placeholder | Phase 2 (Auth.js) — generate with `npx auth secret` |

`.env` (your local dev file) is **not** copied into the image — `.dockerignore` excludes it, and
`docker-compose.yml` builds `DATABASE_URL` itself. That is why the same image works in dev, in
Docker and in production without leaking credentials.

---

## 8. Verification performed

| Check | Result |
| --- | --- |
| `docker build` (3 stages) | ✅ image built, Next build ran inside the builder stage |
| `docker compose config` | ✅ valid |
| `db` healthcheck | ✅ `healthy` before `web` starts |
| Migrations on boot | ✅ `Applying migration 20261031095044_init` … `All migrations have been successfully applied` |
| Restart idempotency | ✅ second `up` printed `No pending migrations to apply.` |
| `GET /` | ✅ 200, correct `<title>` |
| `GET /api/health` | ✅ 200 `"database":"connected"`, `"environment":"production"` |
| `/login`, `/register`, `/robots.txt`, `/sitemap.xml` | ✅ 200 |
| Production JS chunks (`/_next/static/chunks/*.js`) | ✅ all 200 |
| Tables in container DB | ✅ 28 (`\dt`) |
| Container `HEALTHCHECK` | ✅ reported `healthy` |
| Data persistence (`down` → `up`, marker row survives) | ✅ row still present |
| Non-root user | ✅ runs as `nextjs` |

Image size: **636 MB** (Debian slim + Node 22 + traced app + Prisma CLI).

---

## 9. Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| `Cannot connect to the Docker daemon` | Docker Desktop not running | Start Docker Desktop, wait for the whale to settle |
| `port is already allocated` on 3000 | Local `npm run dev` still running | Stop it, or use `APP_PORT=3001 docker compose up` |
| `port is already allocated` on 5433 | Another DB using 5433 | `DB_HOST_PORT=5434 docker compose up` |
| `/usr/local/bin/docker-entrypoint.sh: not found` | Script saved with CRLF line endings | `.gitattributes` forces LF; re-clone or run `dos2unix docker-entrypoint.sh` and rebuild without cache: `docker compose build --no-cache` |
| `Can't reach database server at db:5432` | Started the app without the db service | Always use `docker compose up`, not `docker run` alone |
| `Query engine library … could not be found` | Base image changed (e.g. Alpine) without new binary targets | Keep `node:22-bookworm-slim`, or add the musl target in `schema.prisma` |
| Build is slow / re-runs `npm ci` every time | Something invalidated the cache | Only `package.json`/`package-lock.json` changes should bust the deps layer; keep `COPY . .` after `COPY --from=deps` (already done) |
| `EADDRINUSE` in the container | Two containers mapping 3000 | `docker compose down` then `up` |
| Out of disk space | Old images/volumes | `docker system prune -af` and `docker volume prune` |
| Migrations fail with `P1001` | DB not ready yet | Compose already waits for `service_healthy`; check `docker compose logs db` |

---

## 10. Deploying the same image elsewhere

```powershell
# tag for a registry
docker build -t <dockerhub-user>/skillloop:1.0 .
docker push <dockerhub-user>/skillloop:1.0
```

On the server (any VPS with Docker):

```bash
# .env.production
DATABASE_URL="postgresql://user:pass@db-host:5432/skillloop?schema=public"
AUTH_SECRET="..."

docker run -d --name skillloop -p 80:3000 --env-file .env.production <dockerhub-user>/skillloop:1.0
```

The entrypoint applies migrations before the server starts, so a fresh server needs no manual setup.

---

## 11. What not to do

- ❌ **Don't** commit `.env` or bake secrets into the image — use runtime env vars.
- ❌ **Don't** run `npm run dev` inside the container for "production" — use the built image.
- ❌ **Don't** run the container as root — the image uses uid 1001 (`nextjs`).
- ❌ **Don't** use `docker compose down -v` on a database you care about — `-v` deletes the volume.
- ❌ **Don't** edit files inside a running container; they vanish on recreate. Edit the source and
  rebuild.
