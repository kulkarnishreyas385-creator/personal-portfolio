import { GraduationCap } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { educationData } from "@/data";
import { cn } from "@/lib/cn";

export function EducationSection() {
  return (
    <section
      id="education"
      className="bg-bg-secondary/45 border-border-subtle border-y py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Education"
            title="Academic Qualifications"
            description="Progressive technical grounding from a completed Diploma in Computer Engineering to pursuing a B.Tech degree."
          />
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {educationData.map((edu, idx) => {
            const isPursuing = edu.status === "Currently Pursuing";
            return (
              <Reveal key={edu.id} delay={idx * 0.08}>
                <article className="surface-card hover:border-accent-primary/50 flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="from-accent-primary/15 to-accent-secondary/15 text-accent-primary inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br">
                        <GraduationCap className="h-5 w-5" aria-hidden="true" />
                      </span>

                      <span
                        className={cn(
                          "font-mono-label rounded-full border px-3 py-1 text-xs font-medium",
                          isPursuing
                            ? "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300"
                            : "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                        )}
                      >
                        {edu.status}
                      </span>
                    </div>

                    <h3 className="font-heading text-text-main mt-5 text-xl font-bold sm:text-2xl">
                      {edu.degree}
                    </h3>

                    <p className="text-text-secondary mt-3 text-sm leading-relaxed">
                      {edu.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {edu.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="border-border-subtle bg-bg-secondary/70 text-text-main rounded-lg border px-2.5 py-1 text-xs font-medium"
                      >
                        {area}
                      </span>
                    ))}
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
