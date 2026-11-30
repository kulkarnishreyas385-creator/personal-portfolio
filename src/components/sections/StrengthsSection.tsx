import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { professionalStrengthsData } from "@/data";
import { getPortfolioIcon } from "@/lib/icon-map";

export function StrengthsSection() {
  const featured = professionalStrengthsData.filter((s) => s.featured);
  const regular = professionalStrengthsData.filter((s) => !s.featured);

  return (
    <section
      id="strengths"
      className="bg-bg-secondary/45 border-border-subtle border-y py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Professional Strengths"
            title="Communication, Collaboration & Mindset"
            description="Strong engineering creates greater impact when paired with clear communication, confident presentations, and collaborative curiosity."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {featured.map((strength, idx) => {
            const Icon = getPortfolioIcon(strength.icon);
            return (
              <Reveal key={strength.id} delay={idx * 0.06}>
                <div className="surface-card border-accent-primary/35 relative h-full overflow-hidden rounded-3xl p-7 shadow-sm">
                  <div
                    aria-hidden="true"
                    className="from-accent-primary/10 to-accent-secondary/10 pointer-events-none absolute inset-0 bg-gradient-to-br"
                  />
                  <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start">
                    <span className="from-accent-primary to-accent-secondary inline-flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div className="space-y-2">
                      <span className="font-mono-label text-accent-primary inline-block text-[11px] font-semibold tracking-wider uppercase">
                        Core Strength
                      </span>
                      <h3 className="font-heading text-text-main text-xl font-bold">
                        {strength.title}
                      </h3>
                      <p className="text-text-secondary text-sm leading-relaxed sm:text-base">
                        {strength.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {regular.map((strength, idx) => {
            const Icon = getPortfolioIcon(strength.icon);
            return (
              <Reveal key={strength.id} delay={Math.min(idx * 0.04, 0.25)}>
                <div className="surface-card hover:border-accent-primary/50 flex h-full items-start gap-3.5 rounded-2xl p-5 hover:-translate-y-0.5">
                  <span className="from-accent-primary/15 to-accent-secondary/15 text-accent-primary inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-heading text-text-main text-base font-bold">
                      {strength.title}
                    </h3>
                    <p className="text-text-secondary mt-1.5 text-sm leading-relaxed">
                      {strength.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
