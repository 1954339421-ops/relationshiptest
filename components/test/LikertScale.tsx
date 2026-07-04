"use client";

import { motion } from "framer-motion";
import type { LikertValue } from "@/types";
import { useI18n } from "@/lib/i18n";

interface LikertScaleProps {
  value: LikertValue | undefined;
  onChange: (value: LikertValue) => void;
}

const emojis = ["😕", "🤔", "😐", "😊", "💖"];

export function LikertScale({ value, onChange }: LikertScaleProps) {
  const { t } = useI18n();

  const options = [
    { value: 1 as LikertValue, label: t("likert.1"), emoji: emojis[0] },
    { value: 2 as LikertValue, label: t("likert.2"), emoji: emojis[1] },
    { value: 3 as LikertValue, label: t("likert.3"), emoji: emojis[2] },
    { value: 4 as LikertValue, label: t("likert.4"), emoji: emojis[3] },
    { value: 5 as LikertValue, label: t("likert.5"), emoji: emojis[4] },
  ];

  return (
    <div className="flex flex-col sm:flex-row gap-2 sm:gap-2.5 w-full">
      {options.map((option) => {
        const isSelected = value === option.value;
        return (
          <motion.button
            key={option.value}
            onClick={() => onChange(option.value)}
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.03 }}
            className={`
              flex sm:flex-col items-center sm:text-center gap-2 sm:gap-1
              px-2.5 py-3 sm:py-4 rounded-2xl border-2 transition-all duration-200
              flex-1 cursor-pointer
              ${
                isSelected
                  ? "border-brand-accent bg-brand-accent/8 shadow-md shadow-brand-accent/8"
                  : "border-brand-accent/15 bg-white/80 hover:border-brand-accent/35 hover:bg-brand-bg-secondary/80"
              }
            `}
          >
            <span className="text-lg sm:text-xl">{option.emoji}</span>
            <span
              className={`text-[11px] sm:text-xs font-medium leading-tight ${
                isSelected ? "text-brand-accent" : "text-brand-text-light/70"
              }`}
            >
              {option.label}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
