"use client";

import { motion } from "framer-motion";
import type { Archetype } from "@/types";
import { useI18n } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArchetypeIcon } from "@/components/illustrations/ArchetypeIcons";

interface CompatibilityMatrixProps {
  archetype: Archetype;
  allArchetypes: Archetype[];
}

function findArchetype(id: string, list: Archetype[]): Archetype | undefined {
  return list.find((a) => a.id === id);
}

export function CompatibilityMatrix({ archetype, allArchetypes }: CompatibilityMatrixProps) {
  const { t, name } = useI18n();
  const compatible = archetype.compatibleWith.map((id) => findArchetype(id, allArchetypes)).filter(Boolean) as Archetype[];
  const conflict = archetype.conflictWith.map((id) => findArchetype(id, allArchetypes)).filter(Boolean) as Archetype[];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5 }} className="max-w-lg mx-auto space-y-5">
      <Card className="paper-card border-0 shadow-none">
        <CardHeader className="pb-2"><CardTitle className="text-lg text-brand-text">{t("results.compatible_title")}</CardTitle></CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2.5">
            {compatible.map((a) => (
              <span key={a.id} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-accent/8 text-sm text-brand-text">
                <span className="w-6 h-6"><ArchetypeIcon id={a.id} className="w-full h-full" /></span>
                {name(a.name)}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>
      <Card className="paper-card border-0 shadow-none">
        <CardHeader className="pb-2"><CardTitle className="text-lg text-brand-text">{t("results.conflict_title")}</CardTitle></CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2.5">
            {conflict.map((a) => (
              <span key={a.id} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-text-light/4 text-sm text-brand-text-light">
                <span className="w-6 h-6"><ArchetypeIcon id={a.id} className="w-full h-full" /></span>
                {name(a.name)}
              </span>
            ))}
          </div>
          <p className="text-xs text-brand-text-light/50 mt-4 text-center">{t("results.conflict_note")}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
