"use client";

import { motion } from "framer-motion";
import { Share2, Download, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";

interface ShareSectionProps {
  onRestart: () => void;
  archetypeName: string;
  archetypeEmoji: string;
}

export function ShareSection({ onRestart, archetypeName, archetypeEmoji }: ShareSectionProps) {
  const { t } = useI18n();

  const handleShare = async () => {
    const text = `🫶 My relationship archetype: ${archetypeEmoji} ${archetypeName}\n\nDiscover yours!`;
    if (navigator.share) {
      try { await navigator.share({ text, title: "Relationship Archetype Test" }); } catch { /* cancelled */ }
    } else {
      await navigator.clipboard.writeText(text);
      alert(t("results.copied"));
    }
  };

  const handleDownload = () => { alert(t("results.download_soon")); };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
      className="flex flex-col sm:flex-row gap-3 justify-center py-6 max-w-md mx-auto px-4"
    >
      <button onClick={handleShare} className="flex items-center justify-center gap-2 px-6 py-3.5 bg-brand-accent text-white rounded-full font-medium shadow-lg shadow-brand-accent/20 hover:shadow-xl hover:shadow-brand-accent/25 hover:scale-[1.02] active:scale-95 transition-all duration-300">
        <Share2 className="w-4 h-4" />{t("results.share")}
      </button>
      <button onClick={handleDownload} className="flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-brand-text rounded-full font-medium border-2 border-brand-accent/25 hover:border-brand-accent/50 hover:scale-[1.02] active:scale-95 transition-all duration-300 shadow-sm">
        <Download className="w-4 h-4" />{t("results.download")}
      </button>
      <Link href="/test" onClick={onRestart} className="flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-brand-text-light rounded-full font-medium border border-brand-accent/15 hover:border-brand-accent/35 hover:scale-[1.02] active:scale-95 transition-all duration-300">
        <RotateCcw className="w-4 h-4" />{t("results.retake")}
      </Link>
    </motion.div>
  );
}
