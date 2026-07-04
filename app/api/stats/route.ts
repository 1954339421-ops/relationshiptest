// ============================================================
// Anonymous Stats API — Collect minimal, anonymized data
// for future quiz optimization
// ============================================================

import { NextResponse } from "next/server";

// In-memory store (replace with a real DB for production)
let stats: {
  totalCompletions: number;
  archetypeCounts: Record<string, number>;
  dimensionTotals: {
    initiative: { sum: number; count: number };
    expression: { sum: number; count: number };
    rhythm: { sum: number; count: number };
    memory: { sum: number; count: number };
  };
  completionTimesMs: number[];
} = {
  totalCompletions: 0,
  archetypeCounts: {},
  dimensionTotals: {
    initiative: { sum: 0, count: 0 },
    expression: { sum: 0, count: 0 },
    rhythm: { sum: 0, count: 0 },
    memory: { sum: 0, count: 0 },
  },
  completionTimesMs: [],
};

// Rate limiting: only accept one submission per IP per 5 minutes
const ipCooldowns = new Map<string, number>();

export async function POST(request: Request) {
  try {
    // Basic rate limiting
    const ip =
      request.headers.get("x-forwarded-for") ??
      request.headers.get("x-real-ip") ??
      "unknown";
    const now = Date.now();
    const lastSubmission = ipCooldowns.get(ip);
    if (lastSubmission && now - lastSubmission < 300_000) {
      return NextResponse.json(
        { error: "Too many requests. Please wait before submitting again." },
        { status: 429 }
      );
    }
    ipCooldowns.set(ip, now);

    const body = await request.json();

    // Validate required fields
    if (!body.archetype || !body.scores || !body.totalTimeMs) {
      return NextResponse.json(
        { error: "Missing required fields: archetype, scores, totalTimeMs" },
        { status: 400 }
      );
    }

    // Update archetype counts
    stats.archetypeCounts[body.archetype] =
      (stats.archetypeCounts[body.archetype] ?? 0) + 1;

    // Update dimension totals
    for (const dim of ["initiative", "expression", "rhythm", "memory"] as const) {
      if (typeof body.scores[dim] === "number") {
        stats.dimensionTotals[dim].sum += body.scores[dim];
        stats.dimensionTotals[dim].count += 1;
      }
    }

    // Track completion time
    stats.completionTimesMs.push(body.totalTimeMs);
    // Keep only last 1000 entries
    if (stats.completionTimesMs.length > 1000) {
      stats.completionTimesMs.shift();
    }

    stats.totalCompletions += 1;

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}

export async function GET() {
  // Compute summary stats
  const avgScores: Record<string, number> = {};
  for (const dim of ["initiative", "expression", "rhythm", "memory"] as const) {
    const t = stats.dimensionTotals[dim];
    avgScores[dim] = t.count > 0 ? Math.round((t.sum / t.count) * 100) / 100 : 0;
  }

  const avgCompletionTimeMs =
    stats.completionTimesMs.length > 0
      ? Math.round(
          stats.completionTimesMs.reduce((a, b) => a + b, 0) /
            stats.completionTimesMs.length
        )
      : 0;

  // Distribution (percentages)
  const distribution: Record<string, number> = {};
  for (const [key, count] of Object.entries(stats.archetypeCounts)) {
    distribution[key] =
      stats.totalCompletions > 0
        ? Math.round((count / stats.totalCompletions) * 10000) / 100
        : 0;
  }

  return NextResponse.json({
    totalCompletions: stats.totalCompletions,
    distribution,
    avgScores,
    avgCompletionTimeMs,
  });
}
