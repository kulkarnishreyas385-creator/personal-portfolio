import {
  ArrowLeft,
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Globe,
  ImageIcon,
  Layers,
  Lightbulb,
  MapPin,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LinkedInIcon } from "@/components/ui/BrandIcons";
import { getEventBySlug, profileData } from "@/data";
import { publicAssetExists } from "@/lib/assets";
import { isSafeHttpUrl } from "@/lib/cn";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    return { title: "Event Experience Not Found" };
  }

  return {
    title: `${event.name} — Event Experience`,
    description: event.description,
    alternates: {
      canonical: `/events/${event.slug}`,
    },
    openGraph: {
      title: `${event.name} | ${profileData.fullName}`,
      description: event.description,
    },
  };
}

function EventListSection({ title, items }: { title: string; items?: string[] }) {
  if (!items || items.length === 0) return null;

  return (
    <section className="surface-card rounded-3xl p-6 sm:p-7">
      <h2 className="font-heading text-text-main text-xl font-bold">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li
            key={item}
            className="text-text-secondary flex items-start gap-2.5 text-sm leading-relaxed sm:text-base"
          >
            <CheckCircle2
              className="text-success mt-0.5 h-4 w-4 shrink-0"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

async function EventDetailContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  const verifiedPhotos = event.photos.filter((photo) => publicAssetExists(photo.src));
  const hasCert = publicAssetExists(event.certificatePath);
  const hasLinkedIn = isSafeHttpUrl(event.linkedInPostUrl);
  const hasWebsite = isSafeHttpUrl(event.eventWebsiteUrl);

  return (
    <>
      <header className="surface-card mt-6 rounded-3xl p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="from-accent-primary to-accent-secondary rounded-full bg-gradient-to-r px-3 py-1 text-xs font-semibold text-white">
            {event.participationType}
          </span>
          <span className="border-border-subtle bg-bg-secondary font-mono-label text-text-main rounded-full border px-3 py-1 text-xs">
            {event.journeyCategory}
          </span>
        </div>

        <h1 className="font-heading text-text-main mt-5 text-3xl font-bold tracking-tight sm:text-5xl">
          {event.name}
        </h1>

        <div className="text-text-secondary mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <span className="inline-flex items-center gap-1.5">
            <Building2 className="text-accent-primary h-4 w-4" aria-hidden="true" />
            {event.organizer}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="text-accent-primary h-4 w-4" aria-hidden="true" />
            {event.date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="text-accent-primary h-4 w-4" aria-hidden="true" />
            {event.location}
          </span>
        </div>

        <p className="text-text-secondary mt-4 text-base leading-relaxed sm:text-lg">
          {event.description}
        </p>

        {event.technologiesExplored.length > 0 ? (
          <div className="mt-6 flex flex-wrap gap-2">
            {event.technologiesExplored.map((tech) => (
              <span
                key={tech}
                className="border-border-subtle bg-bg-secondary/80 text-text-main font-mono-label rounded-lg border px-3 py-1 text-xs font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        ) : null}

        <div className="border-border-subtle mt-7 flex flex-wrap items-center gap-3 border-t pt-6">
          {hasLinkedIn && event.linkedInPostUrl ? (
            <a
              href={event.linkedInPostUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="from-accent-primary to-accent-secondary inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r px-4 text-xs font-semibold text-white"
            >
              <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
              <span>Original LinkedIn Post</span>
            </a>
          ) : null}

          {hasWebsite && event.eventWebsiteUrl ? (
            <a
              href={event.eventWebsiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card text-text-main hover:border-accent-primary inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold"
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
              <span>Official Event Page</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}

          {hasCert && event.certificatePath ? (
            <a
              href={event.certificatePath}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card text-text-main hover:border-accent-primary inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold"
            >
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>Certificate of Participation</span>
            </a>
          ) : null}
        </div>
      </header>

      <div className="mt-8 space-y-6">
        <section className="surface-card rounded-3xl p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <Layers className="text-accent-primary h-5 w-5" aria-hidden="true" />
            <h2 className="font-heading text-text-main text-2xl font-bold">
              Event Overview
            </h2>
          </div>
          <p className="text-text-secondary mt-3 text-base leading-relaxed">
            {event.detail.overview}
          </p>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          {event.detail.purposeOfAttending ? (
            <section className="surface-card rounded-3xl p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <Target className="text-accent-primary h-5 w-5" aria-hidden="true" />
                <h2 className="font-heading text-text-main text-xl font-bold">
                  Purpose of Attending
                </h2>
              </div>
              <p className="text-text-secondary mt-3 text-sm leading-relaxed sm:text-base">
                {event.detail.purposeOfAttending}
              </p>
            </section>
          ) : null}

          {event.detail.personalExperience ? (
            <section className="surface-card rounded-3xl p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <Sparkles className="text-accent-secondary h-5 w-5" aria-hidden="true" />
                <h2 className="font-heading text-text-main text-xl font-bold">
                  My Personal Experience
                </h2>
              </div>
              <p className="text-text-secondary mt-3 text-sm leading-relaxed sm:text-base">
                {event.detail.personalExperience}
              </p>
            </section>
          ) : null}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <EventListSection
            title="Sessions Attended"
            items={event.detail.sessionsAttended}
          />
          <EventListSection
            title="Practical Activities"
            items={event.detail.practicalActivities}
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <EventListSection
            title="Key Takeaways"
            items={event.detail.keyTakeaways ?? event.keyLearningOutcomes}
          />
          <EventListSection
            title="Skills Developed"
            items={event.detail.skillsDeveloped}
          />
        </div>

        {event.detail.professionalInteractions &&
        event.detail.professionalInteractions.length > 0 ? (
          <section className="surface-card rounded-3xl p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <Users className="text-accent-primary h-5 w-5" aria-hidden="true" />
              <h2 className="font-heading text-text-main text-xl font-bold">
                Professional Interactions
              </h2>
            </div>
            <ul className="mt-4 space-y-2.5">
              {event.detail.professionalInteractions.map((item) => (
                <li
                  key={item}
                  className="text-text-secondary flex items-start gap-2.5 text-sm leading-relaxed sm:text-base"
                >
                  <CheckCircle2
                    className="text-success mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="surface-card rounded-3xl p-6 sm:p-7">
          <div className="flex items-center gap-2.5">
            <ImageIcon className="text-accent-primary h-5 w-5" aria-hidden="true" />
            <h2 className="font-heading text-text-main text-xl font-bold">
              Event Photographs
            </h2>
          </div>

          {verifiedPhotos.length > 0 ? (
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {verifiedPhotos.map((photo) => (
                <figure
                  key={photo.src}
                  className="border-border-subtle bg-bg-secondary overflow-hidden rounded-2xl border"
                >
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      className="object-cover"
                    />
                  </div>
                  {photo.caption ? (
                    <figcaption className="text-text-secondary px-4 py-2.5 text-xs">
                      {photo.caption}
                    </figcaption>
                  ) : null}
                </figure>
              ))}
            </div>
          ) : (
            <p className="border-border-subtle bg-bg-secondary/40 text-text-secondary mt-4 rounded-2xl border border-dashed p-6 text-center text-sm">
              Original event photographs can be placed under{" "}
              <code className="font-mono-label text-accent-primary">
                public/images/events/
              </code>{" "}
              and linked in{" "}
              <code className="font-mono-label text-accent-primary">
                src/data/events.ts
              </code>
              .
            </p>
          )}
        </section>

        {event.detail.personalReflections ? (
          <section className="surface-card rounded-3xl p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <Lightbulb className="text-accent-secondary h-5 w-5" aria-hidden="true" />
              <h2 className="font-heading text-text-main text-xl font-bold">
                Personal Reflections
              </h2>
            </div>
            <p className="text-text-secondary mt-3 text-sm leading-relaxed sm:text-base">
              {event.detail.personalReflections}
            </p>
          </section>
        ) : null}
      </div>
    </>
  );
}

export default function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Link
        href="/#industry-exposure"
        className="text-text-secondary hover:text-accent-primary inline-flex items-center gap-2 text-sm font-medium transition-colors"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Industry Exposure</span>
      </Link>

      <Suspense
        fallback={
          <div className="surface-card mt-6 h-64 animate-pulse rounded-3xl p-8" />
        }
      >
        <EventDetailContent params={params} />
      </Suspense>
    </div>
  );
}
