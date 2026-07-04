"use client";

import { motion } from "framer-motion";
import type { Archetype } from "@/types";
import { useI18n } from "@/lib/i18n";
import { ArchetypeIcon } from "@/components/illustrations/ArchetypeIcons";
import { WashiTape } from "@/components/illustrations/DecorativeElements";

interface TypeHeroProps {
  archetype: Archetype;
  isSecondary?: boolean;
}

export function TypeHero({ archetype, isSecondary = false }: TypeHeroProps) {
  const { t, name } = useI18n();

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-center px-4 py-4">
      {isSecondary && (
        <div className="inline-block mb-2">
          <span className="text-xs text-brand-text-light/70 bg-brand-accent/10 px-3 py-1 rounded-full">{t("results.secondary_label")}</span>
        </div>
      )}
      <div className="w-32 h-32 mx-auto mb-3">
        <ArchetypeIcon id={archetype.id} className="w-full h-full" />
      </div>
      <h1 className={`font-heading font-bold text-brand-text mb-1 ${isSecondary ? "text-2xl" : "text-3xl md:text-4xl"}`}>{name(archetype.name)}</h1>
      <p className="text-sm text-brand-text-light mb-1">{archetype.name.en}</p>
      <div className="flex justify-center mb-3"><WashiTape color={archetype.color} className="w-16 h-3" /></div>
      <p className="text-base text-brand-text-light mt-3 italic max-w-sm mx-auto leading-relaxed">"{archetype.tagline}"</p>
    </motion.div>
  );
}
