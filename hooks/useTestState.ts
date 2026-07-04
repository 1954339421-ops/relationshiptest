"use client";

// ============================================================
// Test State Hook — Manages the full test flow with persistence
// ============================================================

import { useReducer, useEffect, useCallback } from "react";
import type { Answer, LikertValue, TestProgress } from "@/types";
import { saveProgress, loadProgress, clearProgress } from "@/lib/storage";

// ---- State ----

interface TestState {
  answers: Answer[];
  currentIndex: number;
  isRestored: boolean;
}

const initialState: TestState = {
  answers: [],
  currentIndex: 0,
  isRestored: false,
};

// ---- Actions ----

type TestAction =
  | { type: "ANSWER_QUESTION"; questionId: number; value: LikertValue }
  | { type: "GO_TO"; index: number }
  | { type: "PREVIOUS" }
  | { type: "RESTORE"; progress: TestProgress }
  | { type: "RESET" };

function testReducer(state: TestState, action: TestAction): TestState {
  switch (action.type) {
    case "ANSWER_QUESTION": {
      const existing = state.answers.findIndex(
        (a) => a.questionId === action.questionId
      );
      const newAnswer: Answer = {
        questionId: action.questionId,
        value: action.value,
      };

      const newAnswers =
        existing >= 0
          ? state.answers.map((a, i) => (i === existing ? newAnswer : a))
          : [...state.answers, newAnswer];

      // Auto-advance to next question if not on the last one
      const nextIndex = Math.min(state.currentIndex + 1, 23);

      return {
        ...state,
        answers: newAnswers,
        currentIndex: nextIndex,
      };
    }

    case "GO_TO":
      return {
        ...state,
        currentIndex: Math.max(0, Math.min(action.index, 23)),
      };

    case "PREVIOUS":
      return {
        ...state,
        currentIndex: Math.max(0, state.currentIndex - 1),
      };

    case "RESTORE":
      return {
        answers: action.progress.answers,
        currentIndex: action.progress.currentQuestionIndex,
        isRestored: true,
      };

    case "RESET":
      return { ...initialState };

    default:
      return state;
  }
}

// ---- Hook ----

export function useTestState() {
  const [state, dispatch] = useReducer(testReducer, initialState);

  // Restore saved progress on mount
  useEffect(() => {
    const saved = loadProgress();
    if (saved && saved.answers.length > 0) {
      dispatch({ type: "RESTORE", progress: saved });
    }
  }, []);

  // Persist progress on changes
  useEffect(() => {
    if (state.answers.length > 0 || state.currentIndex > 0) {
      saveProgress({
        answers: state.answers,
        currentQuestionIndex: state.currentIndex,
        startedAt:
          loadProgress()?.startedAt ?? new Date().toISOString(),
      });
    }
  }, [state.answers, state.currentIndex]);

  const answerQuestion = useCallback(
    (questionId: number, value: LikertValue) => {
      dispatch({ type: "ANSWER_QUESTION", questionId, value });
    },
    []
  );

  const goTo = useCallback((index: number) => {
    dispatch({ type: "GO_TO", index });
  }, []);

  const goToPrevious = useCallback(() => {
    dispatch({ type: "PREVIOUS" });
  }, []);

  const reset = useCallback(() => {
    clearProgress();
    dispatch({ type: "RESET" });
  }, []);

  const getAnswer = useCallback(
    (questionId: number): LikertValue | undefined => {
      return state.answers.find((a) => a.questionId === questionId)?.value;
    },
    [state.answers]
  );

  const progress = state.answers.length;
  const isComplete = state.answers.length === 24;

  return {
    ...state,
    answerQuestion,
    goTo,
    goToPrevious,
    reset,
    getAnswer,
    progress,
    isComplete,
  };
}
