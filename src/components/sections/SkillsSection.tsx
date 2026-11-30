"use client";

import { useMemo, useState } from "react";
import { ReadinessBadge } from "@/components/ui/ReadinessBadge";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillCategoriesData } from "@/data";
import { cn } from "@/lib/cn";
import { getPortfolioIcon } from "@/lib/icon-map";
import type { SkillCategoryId } from "@/types/portfolio";

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<"all" | SkillCategoryId>(
    "all"
  );

  const visibleCategories = useMemo(() => {
    if (selectedCategory === "all") return skillCategoriesData;
    return skillCategoriesData.filter((cat) => cat.id === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="skills" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Technical Skills"
            title="Tools, Languages & Technologies"
            description="Categorized capabilities built through coursework, internship engineering, and continuous exploration—without arbitrary percentages or progress bars."
          />
        </Reveal>

        <Reveal delay={0.06} className="mt-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm",
              selectedCategory === "all"
                ? "from-accent-primary to-accent-secondary border-transparent bg-gradient-to-r text-white shadow-sm"
                : "surface-card text-text-secondary hover:border-accent-primary/50 hover:text-text-main"
            )}
          >
            All Categories ({skillCategoriesData.length})
          </button>

          {skillCategoriesData.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  "rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm",
                  active
                    ? "from-accent-primary to-accent-secondary border-transparent bg-gradient-to-r text-white shadow-sm"
                    : "surface-card text-text-secondary hover:border-accent-primary/50 hover:text-text-main"
                )}
              >
                {category.title}
              </button>
            );
          })}
        </Reveal>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const Icon = getPortfolioIcon(category.icon);
            return (
              <Reveal key={category.id} delay={Math.min(idx * 0.04, 0.2)}>
                <div className="surface-card hover:border-accent-primary/50 flex h-full flex-col rounded-2xl p-6 hover:-translate-y-0.5">
                  <div className="mb-4 flex items-start gap-3">
                    <span className="from-accent-primary/15 to-accent-secondary/15 text-accent-primary inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-heading text-text-main text-base font-bold">
                        {category.title}
                      </h3>
                      <p className="text-text-secondary mt-0.5 text-xs leading-relaxed">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-auto space-y-2.5 pt-2">
                    {category.items.map((skill) => (
                      <li
                        key={skill.name}
                        className="border-border-subtle bg-bg-secondary/50 flex items-center justify-between gap-2 rounded-xl border px-3 py-2"
                      >
                        <span className="text-text-main text-sm font-medium">
                          {skill.name}
                        </span>
                        <ReadinessBadge status={skill.readiness} />
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
