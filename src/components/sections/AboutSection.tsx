import { FileText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profileData, socialsData } from "@/data";
import { isSafeHttpUrl } from "@/lib/cn";
import { getPortfolioIcon } from "@/lib/icon-map";

interface AboutSectionProps {
  profilePhotoSrc: string | null;
}

export function AboutSection({ profilePhotoSrc }: AboutSectionProps) {
  const hasGithub = isSafeHttpUrl(socialsData.github.url);

  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="About Me"
            title="Grounded in Engineering, Open to Every Frontier"
            description="Combining software engineering fundamentals, completed internship experience, and strong communication to explore impactful domains."
          />
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="surface-card space-y-4 rounded-3xl p-6 sm:p-8">
              {profilePhotoSrc ? (
                <div className="border-border-subtle bg-bg-secondary/50 flex items-center gap-4 rounded-2xl border p-3.5">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                    <Image
                      src={profilePhotoSrc}
                      alt={profileData.photo.alt}
                      fill
                      sizes="64px"
                      className="object-cover object-[50%_30%]"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-heading text-text-main truncate text-base font-bold">
                      {profileData.fullName}
                    </p>
                    <p className="text-text-secondary truncate text-xs">
                      {profileData.heroRole}
                    </p>
                    <p className="font-mono-label text-accent-primary mt-0.5 truncate text-[11px]">
                      {profileData.location}
                    </p>
                  </div>
                </div>
              ) : null}

              {profileData.aboutParagraphs.map((paragraph, index) => (
                <p key={index} className="text-text-secondary text-base leading-relaxed">
                  {paragraph}
                </p>
              ))}

              <div className="border-border-subtle bg-bg-secondary/70 mt-6 rounded-2xl border p-4">
                <p className="font-mono-label text-accent-primary mb-1 text-xs font-semibold uppercase">
                  Multi-Domain Direction
                </p>
                <p className="text-text-main text-sm leading-relaxed">
                  {profileData.availabilityNote}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href={socialsData.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="from-accent-primary to-accent-secondary inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r px-4 text-xs font-semibold text-white shadow-sm"
                >
                  <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                  <span>Connect on LinkedIn</span>
                </a>
                {hasGithub ? (
                  <a
                    href={socialsData.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-card text-text-main hover:border-accent-primary hover:text-accent-primary inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold"
                  >
                    <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                    <span>Explore My GitHub</span>
                  </a>
                ) : null}
                <Link
                  href="/resume"
                  className="surface-card text-text-main hover:border-accent-primary hover:text-accent-primary inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>View Resume</span>
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {profileData.aboutPillars.map((pillar, idx) => {
              const Icon = getPortfolioIcon(pillar.icon);
              return (
                <Reveal key={pillar.title} delay={0.1 + idx * 0.05}>
                  <div className="surface-card hover:border-accent-primary/50 h-full rounded-2xl p-6 hover:-translate-y-0.5">
                    <span className="from-accent-primary/15 to-accent-secondary/15 text-accent-primary mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-text-main text-lg font-bold">
                      {pillar.title}
                    </h3>
                    <p className="text-text-secondary mt-2 text-sm leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
