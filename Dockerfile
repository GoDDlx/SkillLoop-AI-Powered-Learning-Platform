# =============================================================================
#  SkillLoop — production Docker image
#  Multi-stage build:
#    deps    → install dependencies once (cacheable)
#    builder → prisma generate + next build (standalone output)
#    runner  → tiny runtime image, non-root user, migrations on boot
#
#  Build:  docker build -t skillloop:latest .
#  Run:    docker compose up --build      (app + PostgreSQL)
# =============================================================================
# syntax=docker/dockerfile:1

# ---------------------------------------------------------------- base
FROM node:22-bookworm-slim AS base
ENV NEXT_TELEMETRY_DISABLED=1
WORKDIR /app
# openssl + ca-certificates are required by the Prisma query engine
RUN apt-get update \
 && apt-get install -y --no-install-recommends openssl ca-certificates \
 && rm -rf /var/lib/apt/lists/*

# ---------------------------------------------------------------- deps
FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci

# ---------------------------------------------------------------- builder
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# `prisma generate` only reads the schema, but Prisma insists the env var exists.
# This placeholder is never used to connect — the real URL is injected at runtime.
ENV DATABASE_URL="postgresql://build:build@localhost:5432/build?schema=public"

RUN npx prisma generate
RUN npm run build

# ---------------------------------------------------------------- runner
FROM base AS runner
ENV NODE_ENV=production \
    PORT=3000 \
    HOSTNAME=0.0.0.0 \
    NEXT_TELEMETRY_DISABLED=1

# Run as a non-root user
RUN groupadd --system --gid 1001 nodejs \
 && useradd --system --uid 1001 --gid nodejs nextjs

# 1) The self-contained Next.js server (only traced dependencies inside)
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
# 2) Static assets — NOT included in the standalone output
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
# 3) Prisma runtime (query engine + generated client). Next usually traces these,
#    copying explicitly makes the image immune to tracing changes.
COPY --from=builder --chown=nextjs:nodejs /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=builder --chown=nextjs:nodejs /app/node_modules/@prisma ./node_modules/@prisma
# 4) Schema + migration history so the container can bring the DB up to date
COPY --from=builder --chown=nextjs:nodejs /app/prisma ./prisma

# 5) Prisma CLI in an isolated prefix, so `migrate deploy` needs no app
#    dependencies and never mutates the traced node_modules tree.
RUN mkdir -p /opt/prisma-cli && cd /opt/prisma-cli \
 && npm init -y > /dev/null \
 && npm install --no-save --no-audit --no-fund prisma@6.19.3 \
 && npm cache clean --force > /dev/null 2>&1

COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

USER nextjs
EXPOSE 3000

# Healthcheck uses Node itself — the image has no curl/wget
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||3000)+'/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

ENTRYPOINT ["docker-entrypoint.sh"]
CMD ["node", "server.js"]
