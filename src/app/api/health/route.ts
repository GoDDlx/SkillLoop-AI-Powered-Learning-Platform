import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * GET /api/health
 * ------------------------------------------------------------------
 * Proves the API layer and the PostgreSQL connection are wired up.
 * Returns 200 when the database answers, 503 when it does not.
 *
 * Test in PowerShell:
 *   Invoke-RestMethod http://localhost:3000/api/health
 */
export const dynamic = "force-dynamic";

export async function GET() {
  const startedAt = Date.now();

  try {
    // Cheapest possible round-trip to PostgreSQL
    await prisma.$queryRaw`SELECT 1`;

    return NextResponse.json({
      status: "ok",
      service: "skillloop",
      database: "connected",
      latencyMs: Date.now() - startedAt,
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV ?? "development",
    });
  } catch (error) {
    // Log the real error server-side, return a safe message to the client
    console.error("[health] database check failed:", error);

    return NextResponse.json(
      {
        status: "degraded",
        service: "skillloop",
        database: "unavailable",
        hint: "Check that PostgreSQL is running and DATABASE_URL in .env is correct.",
        timestamp: new Date().toISOString(),
      },
      { status: 503 },
    );
  }
}
