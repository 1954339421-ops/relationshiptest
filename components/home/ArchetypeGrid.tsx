"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { ArchetypeIcon } from "@/components/illustrations/ArchetypeIcons";

export function ArchetypeGrid() {
  const { t, name, archetypes } = useI18n();

  return (
    <section className="px-4 py-10 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-brand-text text-center mb-2 font-heading">
        {t("home.archetypes_title")}
      </h2>
      <p className="text-sm text-brand-text-light text-center mb-8">
        {t("home.archetypes_subtitle")}
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {archetypes.map((archetype, i) => {
          return (
            <motion.div
              key={archetype.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="paper-card paper-card-hover p-4 text-center cursor-pointer group relative overflow-hidden"
            >
              <div
                className="absolute -top-0.5 right-4 w-8 h-2.5 rounded-sm opacity-35 -rotate-3"
                style={{ backgroundColor: archetype.color }}
              />
              <div className="w-16 h-16 mx-auto mb-2 group-hover:scale-110 transition-transform duration-300">
                <ArchetypeIcon id={archetype.id} className="w-full h-full" />
              </div>
              <h3 className="font-semibold text-brand-text text-sm">{name(archetype.name)}</h3>
              <p className="text-xs text-brand-text-light mt-1 leading-relaxed line-clamp-2">
                {archetype.tagline}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
