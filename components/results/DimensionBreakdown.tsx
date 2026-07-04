"use client";

import { motion } from "framer-motion";
import type { DimensionScores } from "@/types";
import { useI18n } from "@/lib/i18n";

interface DimensionBreakdownProps {
  scores: DimensionScores;
}

export function DimensionBreakdown({ scores }: DimensionBreakdownProps) {
  const { t, name, dimensions } = useI18n();

  const data = dimensions.map((dim) => ({
    ...dim,
    score: scores[dim.id],
  }));

  return (
    <div className="space-y-4 max-w-md mx-auto">
      <h3 className="text-lg font-semibold text-brand-text text-center mb-4">{t("results.radar_title")}</h3>
      {data.map((dim, i) => (
        <motion.div key={dim.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 * i, duration: 0.4 }} className="space-y-1">
          <div className="flex justify-between items-center text-sm">
            <span className="font-medium text-brand-text flex items-center gap-1">
              <span>{dim.icon}</span>{name(dim.name)}
            </span>
            <span className="text-brand-accent font-semibold">{dim.score.toFixed(1)}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-brand-text-light/60">
            <span>{dim.lowLabel}</span>
            <div className="flex-1 h-1.5 bg-brand-accent/15 rounded-full overflow-hidden">
              <motion.div className="h-full bg-brand-accent/60 rounded-full" initial={{ width: 0 }} animate={{ width: `${(dim.score / 5) * 100}%` }} transition={{ duration: 0.8, delay: 0.2 + i * 0.1 }} />
            </div>
            <span>{dim.highLabel}</span>
          </div>
          <p className="text-xs text-brand-text-light/70 mt-1">{dim.description}</p>
        </motion.div>
      ))}
    </div>
  );
}
