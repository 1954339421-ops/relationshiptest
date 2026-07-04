"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { HeroIllustration } from "@/components/illustrations/HeroIllustration";
import { WatercolorBlob } from "@/components/illustrations/DecorativeElements";

export function HeroSection() {
  const { t } = useI18n();

  return (
    <section className="relative overflow-hidden px-4 pt-12 pb-16 md:pt-20 md:pb-28 text-center">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-20 -left-20 w-72 h-72">
          <WatercolorBlob color="#F6A8B8" />
        </div>
        <div className="absolute -bottom-10 -right-10 w-64 h-64">
          <WatercolorBlob color="#D4B8E8" />
        </div>
        <div className="absolute top-1/2 left-1/3 w-48 h-48 opacity-60">
          <WatercolorBlob color="#FFD4B8" />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <div className="mb-2 max-w-xs mx-auto animate-float">
          <HeroIllustration className="w-full h-auto" />
        </div>

        <h1 className="text-3xl md:text-5xl font-bold text-brand-text mb-3 tracking-tight font-heading">
          {t("hero.title")}
        </h1>

        <p className="text-lg md:text-xl text-brand-text-light mb-1 max-w-md mx-auto leading-relaxed">
          {t("hero.subtitle")}
        </p>

        <p className="text-sm text-brand-text-light/60 mb-8 max-w-sm mx-auto">
          {t("hero.desc")}
        </p>

        <Link
          href="/test"
          className="inline-flex items-center gap-2.5 px-10 py-4 bg-brand-accent text-white rounded-full text-lg font-medium shadow-lg shadow-brand-accent/20 hover:shadow-xl hover:shadow-brand-accent/25 hover:scale-[1.03] active:scale-95 transition-all duration-300"
        >
          <Heart className="w-5 h-5" />
          {t("hero.cta")}
          <ArrowRight className="w-4 h-4" />
        </Link>

        <div className="flex justify-center -mt-2">
          <div className="w-32 h-3 bg-brand-accent/25 rounded-sm -rotate-1" />
        </div>
      </motion.div>
    </section>
  );
}
