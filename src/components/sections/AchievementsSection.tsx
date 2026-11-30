import { Calendar, ExternalLink, Trophy } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { achievementsData } from "@/data";
import { isSafeHttpUrl } from "@/lib/cn";

interface AchievementsSectionProps {
  availableImages: Record<string, boolean>;
}

export function AchievementsSection({ availableImages }: AchievementsSectionProps) {
  return (
    <section
      id="achievements"
      className="bg-bg-secondary/45 border-border-subtle border-y py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Achievements, Hackathons & Events"
            title="Community Engagement & Technical Milestones"
            description="Dedicated space for confirmed hackathons, workshops, developer community events, research achievements, and industry interactions."
          />
        </Reveal>

        {achievementsData.length === 0 ? (
          <Reveal delay={0.08} className="mt-10">
            <div className="surface-card rounded-3xl border-dashed p-8 text-center sm:p-10">
              <span className="from-accent-primary/15 to-accent-secondary/15 text-accent-primary mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br">
                <Trophy className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-text-main text-lg font-bold">
                Verified Event &amp; Achievement Log
              </h3>
              <p className="text-text-secondary mx-auto mt-2 max-w-xl text-sm leading-relaxed">
                This showcase displays only confirmed hackathons, workshops, technical
                competitions, and community contributions. Entries can be added anytime in{" "}
                <code className="font-mono-label text-accent-primary">
                  src/data/achievements.ts
                </code>{" "}
                with optional photographs and external verification links.
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {achievementsData.map((item, idx) => {
              const hasImg = Boolean(item.image) && Boolean(availableImages[item.id]);
              const hasLink = isSafeHttpUrl(item.externalUrl);

              return (
                <Reveal key={item.id} delay={Math.min(idx * 0.05, 0.2)}>
                  <article className="surface-card flex h-full flex-col overflow-hidden rounded-2xl">
                    {hasImg && item.image ? (
                      <div className="relative aspect-[16/9] w-full overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ) : null}

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="border-accent-primary/30 bg-accent-primary/10 text-accent-primary font-mono-label rounded-full border px-2.5 py-0.5 text-[11px] font-medium">
                          {item.category}
                        </span>
                        {item.date ? (
                          <span className="text-text-secondary flex items-center gap-1 text-xs">
                            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                            {item.date}
                          </span>
                        ) : null}
                      </div>

                      <h3 className="font-heading text-text-main mt-3 text-lg font-bold">
                        {item.title}
                      </h3>
                      <p className="text-accent-primary mt-0.5 text-xs font-semibold">
                        {item.eventName}
                      </p>
                      <p className="text-text-secondary mt-2.5 text-sm leading-relaxed">
                        {item.description}
                      </p>

                      {hasLink && item.externalUrl ? (
                        <div className="mt-auto pt-4">
                          <a
                            href={item.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-accent-primary inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
                          >
                            <span>View Details</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      ) : null}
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
