"use client";

import { motion } from "motion/react";
import { SKILL_CATEGORIES } from "@/lib/portfolio-data";
import { SkillBrandLogo } from "@/components/BrandLogos";

interface SkillsSectionProps {
  selectedSkill: string | null;
  onSelectSkill: (skillName: string) => void;
}

export default function SkillsSection({
  selectedSkill,
  onSelectSkill,
}: SkillsSectionProps) {
  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="portfolio-section max-w-[1200px] mx-auto px-6 md:px-12 pb-28"
    >
      <div className="flex items-center gap-6 mb-8">
        <h2 className="text-[32px] font-semibold leading-[1.25] tracking-[-0.03em] text-heading whitespace-nowrap">
          Technical Skills
        </h2>
        <div className="h-px flex-1 bg-border" aria-hidden="true" />
      </div>

      <div className="flex flex-col gap-8">
        {SKILL_CATEGORIES.map((category) => (
          <div key={category.id} className="flex flex-col gap-4">
            <h3 className="text-[20px] font-semibold leading-[1.4] text-heading">
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.items.map((item) => {
                const isSelected = selectedSkill === item.name;
                return (
                  <button
                    key={item.name}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelectSkill(item.name)}
                    title={`Filter projects by ${item.name}`}
                    className={`inline-flex items-center gap-2 px-3 py-2.5 rounded-[8px] text-[14px] font-medium leading-[1.5] whitespace-nowrap shrink-0 border transition-colors duration-200 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      isSelected
                        ? "bg-primary/12 border-primary text-heading"
                        : "bg-surface border-border text-body hover:border-primary hover:text-heading"
                    }`}
                  >
                    <span
                      className="w-5 h-5 flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <SkillBrandLogo
                        logoKey={item.logoKey}
                        logoUrl={item.logoUrl}
                      />
                    </span>
                    <span>{item.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
