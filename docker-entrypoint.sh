#!/bin/sh
# =============================================================================
#  SkillLoop container entrypoint
#  1. applies pending Prisma migrations (idempotent — safe on every boot)
#  2. hands control to the CMD (node server.js)
# =============================================================================
set -e

if [ -z "$DATABASE_URL" ]; then
  echo "[skillloop] ERROR: DATABASE_URL is not set." >&2
  echo "[skillloop] Set it in docker-compose.yml or with -e DATABASE_URL=..." >&2
  exit 1
fi

echo "[skillloop] Applying database migrations..."
/opt/prisma-cli/node_modules/.bin/prisma migrate deploy --schema=/app/prisma/schema.prisma

echo "[skillloop] Starting web server on ${HOSTNAME:-0.0.0.0}:${PORT:-3000}"
exec "$@"
