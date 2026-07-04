"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import {
  InitiativeIcon,
  ExpressionIcon,
  RhythmIcon,
  MemoryIcon,
} from "@/components/illustrations/DimensionIcons";

const iconComponents: Record<string, React.ComponentType<{ className?: string }>> = {
  initiative: InitiativeIcon,
  expression: ExpressionIcon,
  rhythm: RhythmIcon,
  memory: MemoryIcon,
};

const tapeColors = ["#F6A8B8", "#D4B8E8", "#B8D8E0", "#FFD4B8"];

export function DimensionCards() {
  const { t, name, dimensions } = useI18n();

  return (
    <section className="px-4 py-10 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-brand-text text-center mb-2 font-heading">
        {t("home.dimensions_title")}
      </h2>
      <p className="text-sm text-brand-text-light text-center mb-8">
        {t("home.dimensions_subtitle")}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {dimensions.map((dim, i) => {
          const IconComponent = iconComponents[dim.id];
          return (
            <motion.div
              key={dim.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.45 }}
              className="paper-card paper-card-hover p-5 overflow-hidden"
            >
              <div
                className="absolute -top-1 left-6 w-14 h-4 rounded-sm -rotate-2 opacity-40"
                style={{ backgroundColor: tapeColors[i] }}
              />
              <div className="flex items-start gap-3">
                <div className="w-16 h-16 flex-shrink-0">
                  {IconComponent && <IconComponent className="w-full h-full" />}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-brand-text text-lg">
                    {name(dim.name)}
                  </h3>
                  <p className="text-sm text-brand-text-light mt-1 leading-relaxed">
                    {dim.description}
                  </p>
                  <div className="mt-3 flex items-center gap-2 text-xs text-brand-text-light/60">
                    <span>{dim.lowLabel}</span>
                    <div className="flex-1 h-1.5 bg-brand-accent/15 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-brand-accent/40 rounded-full"
                        style={{ width: "50%" }}
                      />
                    </div>
                    <span>{dim.highLabel}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
