"use client";

import { useMemo } from "react";
import type { Answer, TestResult, Question, Archetype } from "@/types";
import { calculateDimensionScores, euclideanDistance } from "@/lib/scoring";
import { matchArchetype } from "@/lib/matching";
import { saveResult, loadResult } from "@/lib/storage";

/**
 * Given answers + data, compute and cache the test result.
 */
export function useResult(
  answers: Answer[],
  questions: Question[],
  archetypes: Archetype[]
): TestResult | null {
  const result = useMemo(() => {
    if (answers.length !== 24) return null;
    const scores = calculateDimensionScores(answers, questions);
    const match = matchArchetype(scores, archetypes);
    saveResult(match);
    return match;
  }, [answers, questions, archetypes]);

  return result;
}

/**
 * Re-hydrate a full TestResult from stored IDs.
 */
export function useStoredResult(archetypes: Archetype[]): TestResult | null {
  return useMemo(() => {
    const slim = loadResult();
    if (!slim) return null;

    const primary = archetypes.find((a) => a.id === slim.primaryArchetypeId);
    if (!primary) return null;

    const secondary = slim.secondaryArchetypeId
      ? archetypes.find((a) => a.id === slim.secondaryArchetypeId) ?? null
      : null;

    const userVector: [number, number, number, number] = [
      slim.scores.initiative,
      slim.scores.expression,
      slim.scores.rhythm,
      slim.scores.memory,
    ];

    const distancePrimary = euclideanDistance(userVector, primary.prototype);
    const distanceSecondary = secondary
      ? euclideanDistance(userVector, secondary.prototype)
      : null;

    const distances: Record<string, number> = {};
    for (const a of archetypes) {
      distances[a.id] = euclideanDistance(userVector, a.prototype);
    }

    return {
      primaryArchetype: primary,
      secondaryArchetype: secondary,
      scores: slim.scores,
      distances,
      distanceToPrimary: distancePrimary,
      distanceToSecondary: distanceSecondary,
    };
  }, [archetypes]);
}
