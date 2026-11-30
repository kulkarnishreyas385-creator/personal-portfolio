"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { useMemo, useState } from "react";
import { ReadinessBadge } from "@/components/ui/ReadinessBadge";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getOrderedDomains } from "@/data";
import { cn } from "@/lib/cn";
import { getPortfolioIcon } from "@/lib/icon-map";
import type { DomainReadiness } from "@/types/portfolio";

const readinessFilters: Array<"All" | DomainReadiness> = [
  "All",
  "Practical Experience",
  "Foundational Knowledge",
  "Currently Learning",
  "Currently Exploring",
];

export function DomainsSection() {
  const orderedDomains = useMemo(() => getOrderedDomains(), []);
  const [selectedReadiness, setSelectedReadiness] = useState<"All" | DomainReadiness>(
    "All"
  );
  const [expandedId, setExpandedId] = useState<string | null>(
    orderedDomains[0]?.id ?? null
  );

  const visibleDomains = useMemo(() => {
    if (selectedReadiness === "All") return orderedDomains;
    return orderedDomains.filter((d) => d.status === selectedReadiness);
  }, [orderedDomains, selectedReadiness]);

  return (
    <section
      id="domains"
      className="bg-bg-secondary/45 border-border-subtle border-y py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Technical Domains"
            title="Multi-Domain Engineering & Exploration"
            description="Each technical domain clearly distinguishes between practical experience, foundational knowledge, and areas I am actively learning or exploring."
          />
        </Reveal>

        <Reveal delay={0.06} className="mt-8 flex flex-wrap gap-2">
          {readinessFilters.map((filter) => {
            const active = selectedReadiness === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedReadiness(filter)}
                className={cn(
                  "rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm",
                  active
                    ? "from-accent-primary to-accent-secondary border-transparent bg-gradient-to-r text-white shadow-sm"
                    : "surface-card text-text-secondary hover:border-accent-primary/50 hover:text-text-main"
                )}
              >
                {filter}
              </button>
            );
          })}
        </Reveal>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {visibleDomains.map((domain, idx) => {
            const Icon = getPortfolioIcon(domain.icon);
            const isExpanded = expandedId === domain.id;

            return (
              <Reveal key={domain.id} delay={Math.min(idx * 0.03, 0.2)}>
                <article className="surface-card hover:border-accent-primary/50 flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="from-accent-primary/15 to-accent-secondary/15 text-accent-primary inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <h3 className="font-heading text-text-main text-lg font-bold">
                          {domain.title}
                        </h3>
                      </div>
                      <ReadinessBadge status={domain.status} />
                    </div>

                    <p className="text-text-secondary mt-3 text-sm leading-relaxed">
                      {domain.summary}
                    </p>
                  </div>

                  <div className="mt-5">
                    <div className="flex flex-wrap gap-2">
                      {(isExpanded ? domain.topics : domain.topics.slice(0, 4)).map(
                        (topic) => (
                          <span
                            key={topic}
                            className="border-border-subtle bg-bg-secondary/70 text-text-main rounded-lg border px-2.5 py-1 text-xs font-medium"
                          >
                            {topic}
                          </span>
                        )
                      )}
                    </div>

                    {domain.topics.length > 4 ? (
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : domain.id)}
                        aria-expanded={isExpanded}
                        className="text-accent-primary mt-3 inline-flex items-center gap-1 text-xs font-semibold hover:underline"
                      >
                        <span>
                          {isExpanded
                            ? "Show fewer topics"
                            : `Show all ${domain.topics.length} topics`}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
