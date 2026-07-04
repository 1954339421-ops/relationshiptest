"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTestState } from "@/hooks/useTestState";
import { useResult } from "@/hooks/useResult";
import { useI18n } from "@/lib/i18n";
import { QuestionCard } from "@/components/test/QuestionCard";
import { ProgressBar } from "@/components/test/ProgressBar";
import { useEffect } from "react";

export default function TestPage() {
  const router = useRouter();
  const { t, questions, archetypes } = useI18n();
  const {
    currentIndex,
    answers,
    answerQuestion,
    goTo,
    goToPrevious,
    getAnswer,
    progress,
    isComplete,
  } = useTestState();

  const result = useResult(answers, questions, archetypes);

  useEffect(() => {
    if (isComplete && result) {
      router.push("/results");
    }
  }, [isComplete, result, router]);

  const currentQuestion = questions[currentIndex];
  const selectedValue = currentQuestion ? getAnswer(currentQuestion.id) : undefined;

  return (
    <div className="min-h-screen px-4 py-8 max-w-2xl mx-auto paper-texture dot-grid">
      <div className="mb-8"><ProgressBar current={progress} total={24} /></div>

      {currentQuestion && (
        <QuestionCard
          key={currentQuestion.id}
          question={currentQuestion}
          questionNumber={currentIndex + 1}
          totalQuestions={24}
          selectedValue={selectedValue}
          onAnswer={answerQuestion}
        />
      )}

      <div className="flex items-center justify-between max-w-lg mx-auto mt-6 px-2">
        <button onClick={goToPrevious} disabled={currentIndex === 0} className="flex items-center gap-1 px-4 py-2 text-sm text-brand-text-light disabled:opacity-30 hover:text-brand-text transition-colors cursor-pointer disabled:cursor-default">
          <ChevronLeft className="w-4 h-4" />{t("test.prev")}
        </button>
        <div className="hidden sm:flex items-center gap-1">
          {questions.map((_, i) => (
            <button key={i} onClick={() => goTo(i)} className={`w-2 h-2 rounded-full transition-all duration-200 cursor-pointer ${i === currentIndex ? "bg-brand-accent w-4" : getAnswer(questions[i].id) ? "bg-brand-accent/40" : "bg-brand-accent/15"}`} />
          ))}
        </div>
        <button onClick={() => { if (currentIndex < 23) goTo(currentIndex + 1); }} disabled={currentIndex === 23} className="flex items-center gap-1 px-4 py-2 text-sm text-brand-text-light disabled:opacity-30 hover:text-brand-text transition-colors cursor-pointer disabled:cursor-default">
          {t("test.next")}<ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {selectedValue && currentIndex < 23 && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center text-xs text-brand-text-light/50 mt-4">
          {t("test.auto_advance")}
        </motion.p>
      )}
    </div>
  );
}
