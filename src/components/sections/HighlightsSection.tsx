import { Reveal } from "@/components/ui/Reveal";
import { profileData } from "@/data";
import { getPortfolioIcon } from "@/lib/icon-map";

export function HighlightsSection() {
  return (
    <section aria-label="Professional highlights" className="py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {profileData.highlights.map((item, idx) => {
            const Icon = getPortfolioIcon(item.icon);
            return (
              <Reveal key={item.title} delay={idx * 0.04}>
                <div className="surface-card hover:border-accent-primary/50 h-full rounded-2xl p-4 hover:-translate-y-0.5">
                  <div className="mb-3 flex items-center gap-2.5">
                    <span className="from-accent-primary/15 to-accent-secondary/15 text-accent-primary inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-heading text-text-main truncate text-sm font-bold">
                        {item.title}
                      </h3>
                      <p className="font-mono-label text-accent-primary truncate text-[11px]">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <p className="text-text-secondary text-xs leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
