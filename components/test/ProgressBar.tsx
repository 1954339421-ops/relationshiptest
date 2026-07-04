"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useI18n } from "@/lib/i18n";

interface ProgressBarProps {
  current: number;
  total: number;
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const { t } = useI18n();
  const percentage = Math.round((current / total) * 100);

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2 text-sm text-brand-text-light/70">
        <span className="flex items-center gap-1.5">
          <Heart className="w-3.5 h-3.5 text-brand-accent fill-brand-accent" />
          <span>{t("test.progress")}</span>
        </span>
        <span className="text-xs">{current}/{total} · {percentage}%</span>
      </div>
      <div className="h-2.5 bg-brand-accent/10 rounded-full overflow-hidden shadow-inner">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-brand-accent/70 to-brand-accent"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
