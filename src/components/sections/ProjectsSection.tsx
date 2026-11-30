"use client";

import {
  ArrowRight,
  Code2,
  ExternalLink,
  FolderGit2,
  FolderOpen,
  Globe,
  Smartphone,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projectFilterCategories, projectsData } from "@/data";
import { cn, isSafeHttpUrl } from "@/lib/cn";
import type { ProjectCategory, ProjectItem } from "@/types/portfolio";

interface ProjectsSectionProps {
  availableThumbnails: Record<string, boolean>;
}

function getCategoryIcon(category: ProjectItem["primaryCategory"]) {
  if (category === "Android Development") return Smartphone;
  if (category === "Web Development") return Globe;
  if (category === "Artificial Intelligence") return Sparkles;
  return Code2;
}

export function ProjectsSection({ availableThumbnails }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All Projects");

  const categoryCounts = useMemo(() => {
    const counts = new Map<ProjectCategory, number>();
    counts.set("All Projects", projectsData.length);
    for (const category of projectFilterCategories) {
      if (category === "All Projects") continue;
      counts.set(
        category,
        projectsData.filter((p) => p.categories.includes(category)).length
      );
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All Projects") return projectsData;
    return projectsData.filter((project) =>
      project.categories.includes(selectedCategory)
    );
  }, [selectedCategory]);

  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Featured Projects"
            title="Unified Project Portfolio & Case Studies"
            description="Verified engineering builds combining curated case studies with GitHub repository documentation. Select any project to explore its technical architecture."
          />
        </Reveal>

        <Reveal delay={0.06} className="mt-8 flex flex-wrap gap-2">
          {projectFilterCategories.map((category) => {
            const count = categoryCounts.get(category) ?? 0;
            const active = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all sm:text-sm",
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

        {filteredProjects.length === 0 ? (
          <div className="surface-card mt-10 flex flex-col items-center justify-center rounded-3xl px-6 py-16 text-center">
            <span className="from-accent-primary/15 to-accent-secondary/15 text-accent-primary mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br">
              <FolderOpen className="h-7 w-7" aria-hidden="true" />
            </span>
            <h3 className="font-heading text-text-main text-xl font-bold">
              No Published Projects in {selectedCategory} Yet
            </h3>
            <p className="text-text-secondary mt-2 max-w-md text-sm leading-relaxed">
              This domain is actively part of my ongoing technical learning and
              exploration. Verified projects will appear here as they are built and
              documented.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory("All Projects")}
              className="from-accent-primary to-accent-secondary mt-6 inline-flex h-10 items-center rounded-xl bg-gradient-to-r px-4 text-sm font-semibold text-white"
            >
              View All Projects
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, idx) => {
              const hasThumbnail =
                Boolean(project.thumbnail) && Boolean(availableThumbnails[project.slug]);
              const CategoryIcon = getCategoryIcon(project.primaryCategory);
              const hasGithub = isSafeHttpUrl(project.githubUrl);
              const hasDemo = isSafeHttpUrl(project.liveDemoUrl);
              const hasLinkedIn = isSafeHttpUrl(project.linkedInUrl);

              return (
                <Reveal key={project.id} delay={Math.min(idx * 0.05, 0.25)}>
                  <article className="surface-card group hover:border-accent-primary/60 flex h-full flex-col overflow-hidden rounded-3xl hover:-translate-y-1">
                    <div className="border-border-subtle bg-bg-secondary relative aspect-[16/10] w-full overflow-hidden border-b">
                      {hasThumbnail && project.thumbnail ? (
                        <Image
                          src={project.thumbnail}
                          alt={`${project.title} project preview`}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col justify-between p-5">
                          <div
                            aria-hidden="true"
                            className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-20"
                          />
                          <div className="relative flex items-center justify-between">
                            <span className="border-border-subtle bg-bg-card text-accent-primary inline-flex h-10 w-10 items-center justify-center rounded-xl border shadow-sm">
                              <CategoryIcon className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <span className="border-border-subtle bg-bg-card/90 text-text-secondary font-mono-label rounded-full border px-2.5 py-1 text-[11px]">
                              {project.status}
                            </span>
                          </div>
                          <div className="relative">
                            <p className="font-mono-label text-accent-primary text-[11px] uppercase">
                              {project.primaryCategory}
                            </p>
                            <p className="font-heading text-text-main mt-1 text-2xl font-bold">
                              {project.title}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-heading text-text-main text-xl font-bold">
                          {project.title}
                        </h3>
                        <span className="border-accent-primary/30 bg-accent-primary/10 text-accent-primary font-mono-label shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-medium">
                          {project.primaryCategory}
                        </span>
                      </div>

                      <p className="text-text-secondary mt-3 text-sm leading-relaxed">
                        {project.shortDescription}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="border-border-subtle bg-bg-secondary/70 text-text-main font-mono-label rounded-md border px-2 py-0.5 text-[11px]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="border-border-subtle mt-auto flex flex-wrap items-center gap-2 border-t pt-5">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="from-accent-primary to-accent-secondary inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r px-3.5 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
                        >
                          <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>View Case Study</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>

                        {hasGithub && project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} GitHub repository`}
                            className="surface-card text-text-main hover:border-accent-primary hover:text-accent-primary inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold"
                          >
                            <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>GitHub</span>
                          </a>
                        ) : null}

                        {hasDemo && project.liveDemoUrl ? (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} live demo`}
                            className="surface-card text-text-main hover:border-accent-primary hover:text-accent-primary inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Demo</span>
                          </a>
                        ) : null}

                        {hasLinkedIn && project.linkedInUrl ? (
                          <a
                            href={project.linkedInUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} LinkedIn post`}
                            className="surface-card text-text-main hover:border-accent-primary hover:text-accent-primary inline-flex h-9 w-9 items-center justify-center rounded-xl"
                          >
                            <LinkedInIcon className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
