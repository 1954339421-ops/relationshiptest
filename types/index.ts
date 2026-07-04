// ============================================================
// Relationship Archetype Test — Core Type Definitions
// ============================================================

/** Four relationship dimensions */
export type DimensionId = "initiative" | "expression" | "rhythm" | "memory";

/** Likert scale answer value (1-5) */
export type LikertValue = 1 | 2 | 3 | 4 | 5;

/** A single test question */
export interface Question {
  id: number;
  dimension: DimensionId;
  weight: number;
  /** If true, the score should be inverted (6 - value) */
  reverse: boolean;
  text: string;
  description: string;
  /** @default ["非常不同意","不同意","一般","同意","非常同意"] */
  options?: LikertOption[];
}

export type LikertOption =
  | "非常不同意"
  | "不同意"
  | "一般"
  | "同意"
  | "非常同意";

/** User's answer to a single question */
export interface Answer {
  questionId: number;
  value: LikertValue;
}

/** Computed scores for each dimension (1.0 – 5.0) */
export interface DimensionScores {
  initiative: number;
  expression: number;
  rhythm: number;
  memory: number;
}

/** Four-dimensional coordinate vector */
export type ScoreVector = [number, number, number, number];

/** A relationship archetype definition */
export interface Archetype {
  id: string;
  name: {
    zh: string;
    en: string;
  };
  /** One-line tagline in Chinese */
  tagline: string;
  /** Prototype coordinate [initiative, expression, rhythm, memory] */
  prototype: ScoreVector;
  /** Full description (~500 chars) */
  description: string;
  strengths: string[];
  blindSpots: string[];
  compatibleWith: string[];
  conflictWith: string[];
  relationshipAdvice: string;
  growthAdvice: string;
  healingQuote: string;
  /** Emoji or icon representing this archetype */
  emoji: string;
  /** Primary color for this archetype */
  color: string;
}

/** Dimension metadata */
export interface Dimension {
  id: DimensionId;
  name: {
    zh: string;
    en: string;
  };
  shortName: string;
  description: string;
  lowLabel: string;
  highLabel: string;
  icon: string;
}

/** Complete test result */
export interface TestResult {
  primaryArchetype: Archetype;
  secondaryArchetype: Archetype | null;
  scores: DimensionScores;
  distances: Record<string, number>;
  distanceToPrimary: number;
  distanceToSecondary: number | null;
}

/** Test progress stored in localStorage */
export interface TestProgress {
  answers: Answer[];
  currentQuestionIndex: number;
  startedAt: string;
}

/** Anonymous stats payload */
export interface StatsPayload {
  archetype: string;
  scores: DimensionScores;
  completedAt: string;
  totalTimeMs: number;
}
