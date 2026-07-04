// ============================================================
// Archetype Matching — Nearest-prototype Euclidean distance
// ============================================================

import type { Archetype, DimensionScores, TestResult } from "@/types";
import { euclideanDistance, scoresToVector } from "./scoring";

/**
 * Distance threshold for secondary archetype.
 * If the second-closest archetype is within this distance of the primary,
 * it is assigned as a secondary archetype.
 */
const SECONDARY_THRESHOLD = 0.8;

/**
 * Match user scores to the closest archetype(s) using nearest-prototype matching.
 * Returns the primary archetype and optionally a secondary if close enough.
 */
export function matchArchetype(
  scores: DimensionScores,
  archetypes: Archetype[]
): TestResult {
  const userVector = scoresToVector(scores);

  // Compute distances to all archetype prototypes
  const distances: { archetype: Archetype; distance: number }[] = archetypes.map(
    (archetype) => ({
      archetype,
      distance: euclideanDistance(userVector, archetype.prototype),
    })
  );

  // Sort by distance (ascending)
  distances.sort((a, b) => a.distance - b.distance);

  const closest = distances[0];
  const secondClosest = distances[1];

  // Determine secondary archetype
  const diffToSecondary = secondClosest.distance - closest.distance;
  const hasSecondary = diffToSecondary < SECONDARY_THRESHOLD;

  // Build distances record
  const distanceRecord: Record<string, number> = {};
  for (const d of distances) {
    distanceRecord[d.archetype.id] = roundToFour(d.distance);
  }

  return {
    primaryArchetype: closest.archetype,
    secondaryArchetype: hasSecondary ? secondClosest.archetype : null,
    scores,
    distances: distanceRecord,
    distanceToPrimary: roundToFour(closest.distance),
    distanceToSecondary: hasSecondary
      ? roundToFour(secondClosest.distance)
      : null,
  };
}

function roundToFour(n: number): number {
  return Math.round(n * 10000) / 10000;
}
