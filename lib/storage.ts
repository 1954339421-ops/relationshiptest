// ============================================================
// localStorage Persistence Helpers
// ============================================================

import type { Answer, TestProgress, DimensionScores, TestResult } from "@/types";

const STORAGE_KEYS = {
  PROGRESS: "relationship-test-progress",
  RESULT: "relationship-test-result",
  STATS: "relationship-test-stats",
} as const;

// ---- Test Progress (answers + current question) ----

export function saveProgress(progress: TestProgress): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));
  } catch (e) {
    console.warn("Failed to save test progress:", e);
  }
}

export function loadProgress(): TestProgress | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PROGRESS);
    if (!raw) return null;
    return JSON.parse(raw) as TestProgress;
  } catch (e) {
    console.warn("Failed to load test progress:", e);
    return null;
  }
}

export function clearProgress(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(STORAGE_KEYS.PROGRESS);
  } catch (e) {
    console.warn("Failed to clear test progress:", e);
  }
}

// ---- Test Result ----

export function saveResult(result: TestResult): void {
  if (typeof window === "undefined") return;
  try {
    // Don't store the full archetype objects (too large),
    // store just the id and scores. The UI will re-hydrate from data files.
    const slim = {
      primaryArchetypeId: result.primaryArchetype.id,
      secondaryArchetypeId: result.secondaryArchetype?.id ?? null,
      scores: result.scores,
      distanceToPrimary: result.distanceToPrimary,
      distanceToSecondary: result.distanceToSecondary,
    };
    localStorage.setItem(STORAGE_KEYS.RESULT, JSON.stringify(slim));
  } catch (e) {
    console.warn("Failed to save test result:", e);
  }
}

export function loadResult(): {
  primaryArchetypeId: string;
  secondaryArchetypeId: string | null;
  scores: DimensionScores;
  distanceToPrimary: number;
  distanceToSecondary: number | null;
} | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.RESULT);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    console.warn("Failed to load test result:", e);
    return null;
  }
}

export function clearResult(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(STORAGE_KEYS.RESULT);
  } catch (e) {
    console.warn("Failed to clear test result:", e);
  }
}

// ---- Utility ----

export function hasSavedProgress(): boolean {
  return loadProgress() !== null;
}

export function hasSavedResult(): boolean {
  return loadResult() !== null;
}

export function clearAll(): void {
  clearProgress();
  clearResult();
}
