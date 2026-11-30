"use client";

import {
  ArrowRight,
  Award,
  Building2,
  Calendar,
  Compass,
  ExternalLink,
  Globe,
  MapPin,
  Users,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { LinkedInIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  eventFilterCategories,
  getSortedEvents,
  professionalJourneyCategories,
  socialsData,
} from "@/data";
import { cn, isSafeHttpUrl } from "@/lib/cn";
import type { EventFilterCategory, ProfessionalEventItem } from "@/types/portfolio";

interface IndustryExposureSectionProps {
  availableEventPhotos: Record<string, boolean>;
  availableEventCertificates: Record<string, boolean>;
}

export function IndustryExposureSection({
  availableEventPhotos,
  availableEventCertificates,
}: IndustryExposureSectionProps) {
  const sortedEvents = useMemo(() => getSortedEvents(), []);
  const [selectedCategory, setSelectedCategory] =
    useState<EventFilterCategory>("All Activities");
  const [activeCertificate, setActiveCertificate] =
    useState<ProfessionalEventItem | null>(null);

  const visibleFilterCategories = useMemo(() => {
    if (sortedEvents.length === 0) return [];
    return eventFilterCategories.filter((cat) => {
      if (cat === "All Activities") return true;
      return sortedEvents.some((ev) => ev.filterCategories.includes(cat));
    });
  }, [sortedEvents]);

  const filteredEvents = useMemo(() => {
    if (selectedCategory === "All Activities") return sortedEvents;
    return sortedEvents.filter((ev) => ev.filterCategories.includes(selectedCategory));
  }, [selectedCategory, sortedEvents]);

  return (
    <section id="industry-exposure" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Industry Exposure & Professional Activities"
            title="Industry Exposure & Professional Activities"
            description="Beyond the Classroom — Learning, Connecting, and Growing Through Real-World Experiences."
          />
        </Reveal>

        <Reveal delay={0.05} className="mt-8">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {professionalJourneyCategories.map((item) => (
              <div key={item.category} className="surface-card rounded-2xl p-4">
                <p className="font-heading text-text-main text-sm font-bold">
                  {item.category}
                </p>
                <p className="text-text-secondary mt-1 text-xs leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {visibleFilterCategories.length > 0 ? (
          <Reveal delay={0.08} className="mt-8 flex flex-wrap gap-2">
            {visibleFilterCategories.map((category) => {
              const active = selectedCategory === category;
              const count =
                category === "All Activities"
                  ? sortedEvents.length
                  : sortedEvents.filter((e) => e.filterCategories.includes(category))
                      .length;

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
        ) : null}

        {sortedEvents.length === 0 ? (
          <Reveal delay={0.1} className="mt-8">
            <div className="surface-card rounded-3xl border-dashed p-6 sm:p-10">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl space-y-3">
                  <span className="border-accent-primary/30 bg-accent-primary/10 text-accent-primary font-mono-label inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium">
                    <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                    Awaiting Verified LinkedIn Event Posts &amp; Photos
                  </span>
                  <h3 className="font-heading text-text-main text-xl font-bold sm:text-2xl">
                    Verified Event &amp; Meetup Showcase Ready
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed sm:text-base">
                    Event attendance is never published without confirmation from your
                    original LinkedIn posts or supplied materials. Once you confirm events
                    such as{" "}
                    <span className="text-text-main font-semibold">
                      IDC Pune Community Connect — Build Your First AI Agent
                    </span>{" "}
                    and provide event dates, captions, LinkedIn post URLs, and original
                    photos under{" "}
                    <code className="font-mono-label text-accent-primary">
                      public/images/events/
                    </code>
                    , they will appear here in reverse chronological order with full
                    detail pages.
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap gap-3">
                  <a
                    href={socialsData.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="from-accent-primary to-accent-secondary inline-flex h-11 items-center gap-2 rounded-xl bg-gradient-to-r px-5 text-xs font-semibold text-white shadow-sm"
                  >
                    <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                    <span>Open LinkedIn Profile</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {filteredEvents.map((event, idx) => {
              const firstVerifiedPhoto = event.photos.find(
                (p) => availableEventPhotos[p.src]
              );
              const hasCert =
                Boolean(event.certificatePath) &&
                Boolean(availableEventCertificates[event.slug]);
              const hasLinkedInPost = isSafeHttpUrl(event.linkedInPostUrl);
              const hasEventSite = isSafeHttpUrl(event.eventWebsiteUrl);

              return (
                <Reveal key={event.slug} delay={Math.min(idx * 0.05, 0.2)}>
                  <article className="surface-card hover:border-accent-primary/50 flex h-full flex-col overflow-hidden rounded-3xl">
                    {firstVerifiedPhoto ? (
                      <div className="border-border-subtle relative aspect-[16/9] w-full overflow-hidden border-b">
                        <Image
                          src={firstVerifiedPhoto.src}
                          alt={firstVerifiedPhoto.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover"
                        />
                      </div>
                    ) : null}

                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-label rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-0.5 text-[11px] font-medium text-sky-700 dark:text-sky-300">
                          {event.participationType}
                        </span>
                        <span className="border-border-subtle bg-bg-secondary font-mono-label text-text-secondary rounded-full border px-2.5 py-0.5 text-[11px]">
                          {event.journeyCategory}
                        </span>
                      </div>

                      <h3 className="font-heading text-text-main mt-4 text-xl font-bold">
                        {event.name}
                      </h3>

                      <div className="text-text-secondary mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
                        <span className="inline-flex items-center gap-1.5">
                          <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                          {event.organizer}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {event.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {event.location}
                        </span>
                      </div>

                      <p className="text-text-secondary mt-4 text-sm leading-relaxed">
                        {event.description}
                      </p>

                      {event.keyLearningOutcomes.length > 0 ? (
                        <div className="mt-4">
                          <p className="font-mono-label text-text-main text-[11px] font-semibold uppercase">
                            Key Learning Outcomes
                          </p>
                          <ul className="text-text-secondary mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed">
                            {event.keyLearningOutcomes.slice(0, 3).map((outcome) => (
                              <li key={outcome}>{outcome}</li>
                            ))}
                          </ul>
                        </div>
                      ) : null}

                      {event.industryExposure || event.networkingExperience ? (
                        <div className="border-border-subtle bg-bg-secondary/50 mt-4 space-y-1.5 rounded-2xl border p-3.5 text-xs">
                          {event.industryExposure ? (
                            <p className="text-text-secondary">
                              <span className="text-text-main font-semibold">
                                Industry Exposure:{" "}
                              </span>
                              {event.industryExposure}
                            </p>
                          ) : null}
                          {event.networkingExperience ? (
                            <p className="text-text-secondary flex items-start gap-1.5">
                              <Users
                                className="text-accent-primary mt-0.5 h-3.5 w-3.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span>
                                <span className="text-text-main font-semibold">
                                  Networking:{" "}
                                </span>
                                {event.networkingExperience}
                              </span>
                            </p>
                          ) : null}
                        </div>
                      ) : null}

                      {event.technologiesExplored.length > 0 ? (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {event.technologiesExplored.map((tech) => (
                            <span
                              key={tech}
                              className="border-border-subtle bg-bg-secondary/70 font-mono-label text-text-main rounded-md border px-2 py-0.5 text-[11px]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      ) : null}

                      <div className="border-border-subtle mt-auto flex flex-wrap items-center gap-2 border-t pt-5">
                        <Link
                          href={`/events/${event.slug}`}
                          className="from-accent-primary to-accent-secondary inline-flex h-9 items-center gap-1.5 rounded-xl bg-gradient-to-r px-3.5 text-xs font-semibold text-white"
                        >
                          <span>View Experience</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>

                        {hasLinkedInPost && event.linkedInPostUrl ? (
                          <a
                            href={event.linkedInPostUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="surface-card text-text-main hover:border-accent-primary hover:text-accent-primary inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold"
                          >
                            <LinkedInIcon className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>View LinkedIn Post</span>
                          </a>
                        ) : null}

                        {hasEventSite && event.eventWebsiteUrl ? (
                          <a
                            href={event.eventWebsiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="surface-card text-text-main hover:border-accent-primary hover:text-accent-primary inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold"
                          >
                            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Website</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ) : null}

                        {hasCert ? (
                          <button
                            type="button"
                            onClick={() => setActiveCertificate(event)}
                            className="surface-card text-text-main hover:border-accent-primary hover:text-accent-primary inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold"
                          >
                            <Award className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Certificate</span>
                          </button>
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

      {activeCertificate && activeCertificate.certificatePath ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeCertificate.name} certificate`}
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
                  {activeCertificate.name}
                </h3>
                <p className="text-text-secondary text-xs">
                  {activeCertificate.organizer} &bull; {activeCertificate.date}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveCertificate(null)}
                aria-label="Close certificate preview"
                className="surface-card text-text-main inline-flex h-9 w-9 items-center justify-center rounded-xl"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {activeCertificate.certificatePath.toLowerCase().endsWith(".pdf") ? (
              <iframe
                src={activeCertificate.certificatePath}
                title={`${activeCertificate.name} Certificate`}
                className="border-border-subtle h-[70vh] w-full rounded-xl border"
              />
            ) : (
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                <Image
                  src={activeCertificate.certificatePath}
                  alt={`${activeCertificate.name} certificate`}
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
