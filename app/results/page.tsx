"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useStoredResult } from "@/hooks/useResult";
import { useI18n } from "@/lib/i18n";
import { clearAll } from "@/lib/storage";
import { TypeHero } from "@/components/results/TypeHero";
import { RadarChartView } from "@/components/results/RadarChart";
import { DimensionBreakdown } from "@/components/results/DimensionBreakdown";
import { ArchetypeAnalysis } from "@/components/results/ArchetypeAnalysis";
import { CompatibilityMatrix } from "@/components/results/CompatibilityMatrix";
import { ShareSection } from "@/components/results/ShareSection";
import { ConfettiEffect } from "@/components/results/ConfettiEffect";
import { WatercolorBlob } from "@/components/illustrations/DecorativeElements";

function HandDrawnDivider() {
  return (
    <div className="flex items-center justify-center gap-1 py-3">
      <span className="text-brand-accent/25 text-xs">~</span>
      <span className="text-brand-accent/25 text-xs">~</span>
      <span className="text-brand-accent/35 text-sm">✦</span>
      <span className="text-brand-accent/25 text-xs">~</span>
      <span className="text-brand-accent/25 text-xs">~</span>
    </div>
  );
}

export default function ResultsPage() {
  const router = useRouter();
  const { t, name, archetypes } = useI18n();
  const result = useStoredResult(archetypes);

  useEffect(() => {
    if (!result) router.replace("/test");
  }, [result, router]);

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center paper-texture">
        <p className="text-brand-text-light">{t("results.loading")}</p>
      </div>
    );
  }

  const { primaryArchetype, secondaryArchetype, scores } = result;

  return (
    <div className="min-h-screen paper-texture relative">
      <ConfettiEffect />
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-10 -left-10 w-48 h-48 opacity-50"><WatercolorBlob color="#F6A8B8" /></div>
        <div className="absolute top-1/3 -right-10 w-56 h-56 opacity-40"><WatercolorBlob color="#D4B8E8" /></div>
      </div>

      <TypeHero archetype={primaryArchetype} />
      <section className="px-4 py-2"><RadarChartView scores={scores} /></section>
      <HandDrawnDivider />
      <section className="px-4 py-2"><DimensionBreakdown scores={scores} /></section>
      <HandDrawnDivider />
      <section className="px-4 py-4"><ArchetypeAnalysis archetype={primaryArchetype} /></section>

      {secondaryArchetype && (
        <>
          <HandDrawnDivider />
          <section className="px-4 py-4">
            <TypeHero archetype={secondaryArchetype} isSecondary />
            <p className="text-center text-sm text-brand-text-light mt-2 px-4 max-w-sm mx-auto">{t("results.secondary_note")}</p>
          </section>
        </>
      )}

      <HandDrawnDivider />
      <section className="px-4 py-4"><CompatibilityMatrix archetype={primaryArchetype} allArchetypes={archetypes} /></section>
      <section className="px-4 py-4">
        <ShareSection onRestart={() => clearAll()} archetypeName={name(primaryArchetype.name)} archetypeEmoji={primaryArchetype.emoji} />
      </section>
    </div>
  );
}
