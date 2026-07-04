"use client";

import { motion } from "framer-motion";
import type { Archetype } from "@/types";
import { useI18n } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WashiTape, StickerFlower } from "@/components/illustrations/DecorativeElements";

interface ArchetypeAnalysisProps {
  archetype: Archetype;
}

export function ArchetypeAnalysis({ archetype }: ArchetypeAnalysisProps) {
  const { t } = useI18n();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="space-y-5 max-w-lg mx-auto"
    >
      <Card className="paper-card border-0 shadow-none relative overflow-hidden">
        <div className="absolute -top-0.5 left-6">
          <WashiTape color={archetype.color} className="w-12 h-3.5" />
        </div>
        <CardHeader className="pb-2 pt-6">
          <CardTitle className="text-lg text-brand-text">{t("results.analysis_title")}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-brand-text-light leading-relaxed">{archetype.description}</p>
        </CardContent>
      </Card>

      <Card className="paper-card border-0 shadow-none relative">
        <div className="absolute -bottom-1 -right-1 opacity-40">
          <StickerFlower className="w-10 h-10" />
        </div>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg text-brand-text">{t("results.strengths_title")}</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {archetype.strengths.map((s, i) => (
              <motion.li key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.1 }} className="flex items-start gap-2 text-sm text-brand-text-light">
                <span className="text-brand-accent mt-0.5">✦</span>{s}
              </motion.li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card className="paper-card border-0 shadow-none">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg text-brand-text">{t("results.blindspots_title")}</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {archetype.blindSpots.map((b, i) => (
              <motion.li key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 + i * 0.1 }} className="flex items-start gap-2 text-sm text-brand-text-light">
                <span className="text-brand-text-light/35 mt-0.5">•</span>{b}
              </motion.li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card className="paper-card border-0 shadow-none relative">
        <div className="absolute -top-0.5 right-8"><WashiTape color="#D4E8F0" className="w-10 h-3.5" /></div>
        <CardHeader className="pb-2 pt-6">
          <CardTitle className="text-lg text-brand-text">{t("results.advice_title")}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-brand-text-light leading-relaxed">{archetype.relationshipAdvice}</p>
        </CardContent>
      </Card>

      <Card className="paper-card border-0 shadow-none">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg text-brand-text">{t("results.growth_title")}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-brand-text-light leading-relaxed">{archetype.growthAdvice}</p>
        </CardContent>
      </Card>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.6 }} className="text-center py-8 px-6">
        <div className="flex justify-center mb-4 opacity-40"><WashiTape color={archetype.color} className="w-20 h-3.5" /></div>
        <p className="text-lg text-brand-text italic leading-relaxed font-heading">"{archetype.healingQuote}"</p>
      </motion.div>
    </motion.div>
  );
}
