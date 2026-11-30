"use client";

import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Compass,
  FolderGit2,
  GraduationCap,
  Sparkles,
  Trophy,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getUnifiedTimelineEntries, timelineCategories } from "@/data";
import { cn, isSafeHttpUrl } from "@/lib/cn";
import type { TimelineCategory, TimelineEntry } from "@/types/portfolio";

function getCategoryMeta(category: TimelineEntry["category"]) {
  switch (category) {
    case "Industry Internship":
      return {
        icon: Briefcase,
        badge:
          "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
      };
    case "Education":
      return {
        icon: GraduationCap,
        badge: "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
      };
    case "Research Publication":
      return {
        icon: BookOpen,
        badge:
          "border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300",
      };
    case "Hackathons":
      return {
        icon: Sparkles,
        badge: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
      };
    case "Workshops & Events":
      return {
        icon: Compass,
        badge: "border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
      };
    case "Achievements":
      return {
        icon: Trophy,
        badge: "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300",
      };
    default:
      return {
        icon: FolderGit2,
        badge: "border-accent-primary/30 bg-accent-primary/10 text-accent-primary",
      };
  }
}

export function ProfessionalTimelineSection() {
  const allEntries = useMemo(() => getUnifiedTimelineEntries(), []);
  const [selectedCategory, setSelectedCategory] = useState<TimelineCategory>("All");

  const visibleCategories = useMemo(() => {
    return timelineCategories.filter((cat) => {
      if (cat === "All") return true;
      return allEntries.some((entry) => entry.category === cat);
    });
  }, [allEntries]);

  const filteredEntries = useMemo(() => {
    if (selectedCategory === "All") return allEntries;
    return allEntries.filter((entry) => entry.category === selectedCategory);
  }, [allEntries, selectedCategory]);

  return (
    <section
      id="timeline"
      className="bg-bg-secondary/45 border-border-subtle border-y py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Chronological Journey"
            title="Interactive Professional & Learning Timeline"
            description="A unified view separating completed industry internship experience, academic milestones, research, project builds, and verified event participation."
          />
        </Reveal>

        <Reveal delay={0.06} className="mt-8 flex flex-wrap gap-2">
          {visibleCategories.map((category) => {
            const active = selectedCategory === category;
            const count =
              category === "All"
                ? allEntries.length
                : allEntries.filter((e) => e.category === category).length;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm",
                  active
                    ? "from-accent-primary to-accent-secondary border-transparent bg-gradient-to-r text-white shadow-sm"
                    : "surface-card text-text-secondary hover:border-accent-primary/50 hover:text-text-main"
                )}
              >
                <span>{category}</span>
                <span
                  className={cn(
                    "font-mono-label rounded-md px-1.5 py-0.5 text-[10px]",
                    active
                      ? "bg-white/20 text-white"
                      : "bg-bg-secondary text-text-secondary"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </Reveal>

        <div className="relative mt-10 pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="from-accent-primary to-accent-secondary absolute top-2 bottom-2 left-2.5 w-0.5 rounded-full bg-gradient-to-b sm:left-4"
          />

          <div className="space-y-5">
            {filteredEntries.map((entry, idx) => {
              const meta = getCategoryMeta(entry.category);
              const Icon = meta.icon;
              const hasExternal = isSafeHttpUrl(entry.externalUrl);

              return (
                <Reveal key={entry.id} delay={Math.min(idx * 0.03, 0.2)}>
                  <article className="surface-card hover:border-accent-primary/50 relative rounded-2xl p-5 sm:p-6">
                    <span
                      aria-hidden="true"
                      className="from-accent-primary to-accent-secondary ring-bg-main absolute top-6 -left-[25px] flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br ring-4 sm:-left-[34px]"
                    />

                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span className="from-accent-primary/15 to-accent-secondary/15 text-accent-primary inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={cn(
                                "font-mono-label rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
                                meta.badge
                              )}
                            >
                              {entry.badgeText}
                            </span>
                            <span className="font-mono-label text-text-secondary text-xs">
                              {entry.dateLabel}
                            </span>
                          </div>
                          <h3 className="font-heading text-text-main mt-2 text-lg font-bold">
                            {entry.title}
                          </h3>
                          <p className="text-accent-primary text-xs font-semibold sm:text-sm">
                            {entry.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {entry.href ? (
                          <Link
                            href={entry.href}
                            className="surface-card text-text-main hover:border-accent-primary hover:text-accent-primary inline-flex h-8 items-center gap-1 rounded-lg px-3 text-xs font-semibold"
                          >
                            <span>Open</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        ) : null}
                        {hasExternal && entry.externalUrl ? (
                          <a
                            href={entry.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-accent-primary inline-flex h-8 items-center gap-1 rounded-lg px-2 text-xs font-semibold hover:underline"
                          >
                            <span>Post</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    </div>

                    <p className="text-text-secondary mt-3 text-sm leading-relaxed">
                      {entry.description}
                    </p>

                    {entry.tags && entry.tags.length > 0 ? (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {entry.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border-border-subtle bg-bg-secondary/70 font-mono-label text-text-main rounded-md border px-2 py-0.5 text-[11px]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
