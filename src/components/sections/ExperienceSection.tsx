"use client";

import { Award, Briefcase, CheckCircle2, Clock, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experienceData } from "@/data";
import type { ExperienceItem } from "@/types/portfolio";

interface ExperienceSectionProps {
  availableCertificates: Record<string, boolean>;
}

export function ExperienceSection({ availableCertificates }: ExperienceSectionProps) {
  const [activeCertificate, setActiveCertificate] = useState<ExperienceItem | null>(null);

  return (
    <section id="experience" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Professional Experience"
            title="Industry Internship & Engineering Practice"
            description="Applying Java and Android development fundamentals inside real-world software workflows."
          />
        </Reveal>

        <div className="relative mt-10 pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="from-accent-primary to-accent-secondary absolute top-2 bottom-2 left-2.5 w-0.5 rounded-full bg-gradient-to-b sm:left-4"
          />

          <div className="space-y-8">
            {experienceData.map((exp, idx) => {
              const hasCert =
                Boolean(exp.certificatePath) && Boolean(availableCertificates[exp.id]);

              return (
                <Reveal key={exp.id} delay={idx * 0.08}>
                  <article className="surface-card relative rounded-3xl p-6 sm:p-8">
                    <span
                      aria-hidden="true"
                      className="from-accent-primary to-accent-secondary ring-bg-main absolute top-8 -left-[25px] flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br ring-4 sm:-left-[34px]"
                    />

                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="border-accent-primary/30 bg-accent-primary/10 text-accent-primary font-mono-label inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-medium">
                            <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                            {exp.type}
                          </span>
                          <span className="font-mono-label inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            {exp.status}
                          </span>
                          <span className="border-border-subtle bg-bg-secondary text-text-secondary font-mono-label inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            {exp.duration}
                          </span>
                        </div>
                        <h3 className="font-heading text-text-main pt-2 text-2xl font-bold">
                          {exp.role}
                        </h3>
                        <p className="gradient-text font-heading text-lg font-semibold">
                          {exp.company}
                        </p>
                      </div>

                      {hasCert ? (
                        <button
                          type="button"
                          onClick={() => setActiveCertificate(exp)}
                          className="surface-card text-text-main hover:border-accent-primary hover:text-accent-primary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
                        >
                          <Award className="h-4 w-4" aria-hidden="true" />
                          <span>View {exp.certificateLabel ?? "Certificate"}</span>
                        </button>
                      ) : (
                        <span className="border-border-subtle text-text-secondary font-mono-label inline-flex items-center gap-1.5 rounded-xl border border-dashed px-3 py-1.5 text-xs">
                          <Award className="h-3.5 w-3.5" aria-hidden="true" />
                          Certificate preview ready when uploaded
                        </span>
                      )}
                    </div>

                    <p className="text-text-secondary mt-4 text-base leading-relaxed">
                      {exp.summary}
                    </p>

                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {exp.highlights.map((point) => (
                        <li
                          key={point}
                          className="text-text-secondary flex items-start gap-2.5 text-sm leading-relaxed"
                        >
                          <CheckCircle2
                            className="text-success mt-0.5 h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border-border-subtle bg-bg-secondary/70 text-text-main font-mono-label rounded-lg border px-2.5 py-1 text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      {activeCertificate && activeCertificate.certificatePath ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeCertificate.company} Internship Certificate`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setActiveCertificate(null)}
        >
          <div
            className="surface-card relative max-h-[90vh] w-full max-w-3xl overflow-auto rounded-3xl p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-heading text-text-main text-lg font-bold">
                  {activeCertificate.company} — {activeCertificate.role}
                </h3>
                <p className="text-text-secondary text-xs">
                  Duration: {activeCertificate.duration}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveCertificate(null)}
                aria-label="Close certificate preview"
                className="surface-card text-text-main hover:border-accent-primary inline-flex h-9 w-9 items-center justify-center rounded-xl"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {activeCertificate.certificatePath.toLowerCase().endsWith(".pdf") ? (
              <iframe
                src={activeCertificate.certificatePath}
                title="Internship Certificate PDF"
                className="border-border-subtle h-[70vh] w-full rounded-xl border"
              />
            ) : (
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                <Image
                  src={activeCertificate.certificatePath}
                  alt={`${activeCertificate.company} internship certificate`}
                  fill
                  className="object-contain"
                />
              </div>
            )}
          </div>
        </div>
      ) : null}
    </section>
  );
}
