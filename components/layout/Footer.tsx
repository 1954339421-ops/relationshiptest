"use client";

import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="py-8 text-center text-sm text-brand-text-light">
      <p>{t("footer.tagline")}</p>
      <p className="mt-1 opacity-60">{t("footer.disclaimer")}</p>
    </footer>
  );
}
