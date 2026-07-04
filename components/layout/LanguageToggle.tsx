"use client";

import { useI18n } from "@/lib/i18n";
import { Globe } from "lucide-react";

export function LanguageToggle() {
  const { lang, setLang, t } = useI18n();

  return (
    <button
      onClick={() => setLang(lang === "zh" ? "en" : "zh")}
      className="flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-brand-accent/20 text-xs font-medium text-brand-text-light hover:bg-brand-accent/8 hover:text-brand-text transition-all duration-200"
      aria-label="Switch language"
    >
      <Globe className="w-3 h-3" />
      <span>{t("lang.switch")}</span>
    </button>
  );
}
