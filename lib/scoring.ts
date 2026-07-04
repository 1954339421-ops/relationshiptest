// ============================================================
// Scoring Engine — Pure functions, no UI dependencies
// ============================================================

import type {
  Answer,
  Question,
  DimensionId,
  DimensionScores,
  ScoreVector,
} from "@/types";

/**
 * Calculate average score for each dimension from user answers.
 * Handles reverse-scored items automatically.
 */
export function calculateDimensionScores(
  answers: Answer[],
  questions: Question[]
): DimensionScores {
  // Build a lookup map for questions
  const questionMap = new Map<number, Question>();
  for (const q of questions) {
    questionMap.set(q.id, q);
  }

  // Group answers by dimension
  const dimensionAnswers: Record<DimensionId, { total: number; count: number }> =
    {
      initiative: { total: 0, count: 0 },
      expression: { total: 0, count: 0 },
      rhythm: { total: 0, count: 0 },
      memory: { total: 0, count: 0 },
    };

  for (const answer of answers) {
    const question = questionMap.get(answer.questionId);
    if (!question) {
      console.warn(`Question ${answer.questionId} not found, skipping.`);
      continue;
    }

    // Apply reverse scoring: reverse ? 6 - value : value
    let adjustedValue = answer.value;
    if (question.reverse) {
      adjustedValue = (6 - answer.value) as typeof answer.value;
    }

    // Apply weight
    const weightedValue = adjustedValue * question.weight;

    dimensionAnswers[question.dimension].total += weightedValue;
    dimensionAnswers[question.dimension].count += question.weight;
  }

  // Calculate averages (1-5 scale)
  const scores: DimensionScores = {
    initiative:
      dimensionAnswers.initiative.count > 0
        ? roundToTwo(
            dimensionAnswers.initiative.total / dimensionAnswers.initiative.count
          )
        : 3,
    expression:
      dimensionAnswers.expression.count > 0
        ? roundToTwo(
            dimensionAnswers.expression.total /
              dimensionAnswers.expression.count
          )
        : 3,
    rhythm:
      dimensionAnswers.rhythm.count > 0
        ? roundToTwo(
            dimensionAnswers.rhythm.total / dimensionAnswers.rhythm.count
          )
        : 3,
    memory:
      dimensionAnswers.memory.count > 0
        ? roundToTwo(
            dimensionAnswers.memory.total / dimensionAnswers.memory.count
          )
        : 3,
  };

  return scores;
}

/**
 * Convert DimensionScores to a 4D vector [initiative, expression, rhythm, memory].
 */
export function scoresToVector(scores: DimensionScores): ScoreVector {
  return [scores.initiative, scores.expression, scores.rhythm, scores.memory];
}

/**
 * Euclidean distance between two 4D vectors.
 */
export function euclideanDistance(a: ScoreVector, b: ScoreVector): number {
  return Math.sqrt(
    Math.pow(a[0] - b[0], 2) +
      Math.pow(a[1] - b[1], 2) +
      Math.pow(a[2] - b[2], 2) +
      Math.pow(a[3] - b[3], 2)
  );
}

/**
 * Verify that all answers are present (all 24 questions answered).
 */
export function isTestComplete(answers: Answer[], totalQuestions: number = 24): boolean {
  return answers.length === totalQuestions;
}

function roundToTwo(n: number): number {
  return Math.round(n * 100) / 100;
}
