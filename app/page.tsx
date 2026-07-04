"use client";

import { useI18n } from "@/lib/i18n";
import { HeroSection } from "@/components/home/HeroSection";
import { DimensionCards } from "@/components/home/DimensionCards";
import { ArchetypeGrid } from "@/components/home/ArchetypeGrid";

export default function HomePage() {
  const { t } = useI18n();

  return (
    <div className="min-h-screen paper-texture">
      <HeroSection />
      <div className="hand-drawn-divider max-w-xs mx-auto my-4" />
      <DimensionCards />
      <div className="hand-drawn-divider max-w-xs mx-auto my-4" />
      <ArchetypeGrid />
      <div className="text-center py-16 px-4 relative">
        <div className="flex justify-center mb-6">
          <div className="w-24 h-3 bg-brand-accent/30 rounded-sm -rotate-2" />
        </div>
        <p className="text-brand-text-light text-sm mb-5">{t("home.bottom_text")}</p>
        <a href="/test" className="inline-flex items-center gap-2.5 px-10 py-4 bg-brand-accent text-white rounded-full text-lg font-medium shadow-lg shadow-brand-accent/20 hover:shadow-xl hover:shadow-brand-accent/25 hover:scale-[1.03] active:scale-95 transition-all duration-300">
          {t("hero.cta")}<span>→</span>
        </a>
      </div>
    </div>
  );
}
