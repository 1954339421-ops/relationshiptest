"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { Question, LikertValue } from "@/types";
import { useI18n } from "@/lib/i18n";
import { LikertScale } from "./LikertScale";
import { WashiTape, StickerHeart } from "@/components/illustrations/DecorativeElements";

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  selectedValue: LikertValue | undefined;
  onAnswer: (questionId: number, value: LikertValue) => void;
}

export function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  selectedValue,
  onAnswer,
}: QuestionCardProps) {
  const { t } = useI18n();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={question.id}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -40 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="paper-card p-6 sm:p-8 max-w-lg mx-auto relative overflow-hidden"
      >
        <div className="absolute -top-1 left-8">
          <WashiTape color="#F6A8B8" className="w-14 h-4" />
        </div>
        <div className="absolute -top-1 right-12">
          <WashiTape color="#D4E8F0" className="w-10 h-4" />
        </div>
        <div className="absolute -bottom-2 -right-2 opacity-50">
          <StickerHeart className="w-10 h-10" />
        </div>

        <div className="text-xs text-brand-text-light/50 mb-4">
          {t("test.question_number").replace("{n}", String(questionNumber)).replace("{t}", String(totalQuestions))}
        </div>

        <h3 className="text-xl sm:text-2xl font-semibold text-brand-text mb-2 leading-relaxed font-heading">
          {question.text}
        </h3>

        {question.description && (
          <p className="text-sm text-brand-text-light mb-6 italic leading-relaxed">
            💭 {question.description}
          </p>
        )}

        <LikertScale value={selectedValue} onChange={(v) => onAnswer(question.id, v)} />

        {selectedValue && (
          <motion.p
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center text-sm text-brand-accent mt-5 font-medium"
          >
            {selectedValue <= 2 ? t("test.thanks_low") : selectedValue === 3 ? t("test.thanks_mid") : t("test.thanks_high")}
          </motion.p>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
