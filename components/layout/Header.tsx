"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";

export function Header() {
  const { t } = useI18n();

  return (
    <header className="sticky top-0 z-50 bg-brand/80 backdrop-blur-md border-b border-brand-accent/20">
      <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 text-brand-text font-semibold text-lg hover:opacity-80 transition-opacity"
        >
          <Heart className="w-5 h-5 text-brand-accent fill-brand-accent" />
          <span className="hidden sm:inline">{t("nav.home")}</span>
        </Link>
        <nav className="flex items-center gap-2 text-sm text-brand-text-light">
          <Link href="/test" className="hover:text-brand-text transition-colors px-2">
            {t("nav.start_test")}
          </Link>
          <LanguageToggle />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
