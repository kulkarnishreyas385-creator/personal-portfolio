"use client";

import { Calendar, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { LinkedInIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSortedLinkedInPosts, socialsData } from "@/data";
import { isSafeHttpUrl } from "@/lib/cn";

interface LinkedInUpdatesSectionProps {
  availablePostImages: Record<string, boolean>;
}

export function LinkedInUpdatesSection({
  availablePostImages,
}: LinkedInUpdatesSectionProps) {
  const posts = getSortedLinkedInPosts();
  const [activeEmbedId, setActiveEmbedId] = useState<string | null>(null);

  return (
    <section
      id="updates"
      className="bg-bg-secondary/45 border-border-subtle border-y py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="LinkedIn Activities"
            title="Latest Professional Updates"
            description="Curated LinkedIn posts sharing verified workshops, project milestones, research updates, and technical learning."
          />
        </Reveal>

        {posts.length === 0 ? (
          <Reveal delay={0.08} className="mt-8">
            <div className="surface-card flex flex-col justify-between gap-6 rounded-3xl border-dashed p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="max-w-2xl space-y-2">
                <h3 className="font-heading text-text-main text-lg font-bold">
                  Verified LinkedIn Posts Curated Manually
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  LinkedIn restricts automated unauthenticated post scraping, so only
                  verified post URLs, summaries, and original images you add in{" "}
                  <code className="font-mono-label text-accent-primary">
                    src/data/linkedin-posts.ts
                  </code>{" "}
                  are displayed here—without fabricated engagement counters.
                </p>
              </div>
              <a
                href={socialsData.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="from-accent-primary to-accent-secondary inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r px-5 text-xs font-semibold text-white"
              >
                <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                <span>View LinkedIn Profile</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, idx) => {
              const hasImage =
                Boolean(post.image) && Boolean(availablePostImages[post.id]);
              const hasPostUrl = isSafeHttpUrl(post.postUrl);
              const hasEmbedUrl = isSafeHttpUrl(post.embedUrl);
              const showEmbed = activeEmbedId === post.id && hasEmbedUrl;

              return (
                <Reveal key={post.id} delay={Math.min(idx * 0.05, 0.2)}>
                  <article className="surface-card hover:border-accent-primary/50 flex h-full flex-col overflow-hidden rounded-3xl">
                    {showEmbed && post.embedUrl ? (
                      <div className="border-border-subtle border-b">
                        <iframe
                          src={post.embedUrl}
                          title={post.title}
                          className="h-80 w-full"
                          allowFullScreen
                        />
                      </div>
                    ) : hasImage && post.image ? (
                      <div className="border-border-subtle relative aspect-[16/10] w-full overflow-hidden border-b">
                        <Image
                          src={post.image}
                          alt={post.imageAlt ?? post.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover"
                        />
                      </div>
                    ) : null}

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="border-accent-primary/30 bg-accent-primary/10 text-accent-primary font-mono-label rounded-full border px-2.5 py-0.5 text-[11px] font-medium">
                          {post.category}
                        </span>
                        <span className="text-text-secondary inline-flex items-center gap-1 text-xs">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {post.publicationDate}
                        </span>
                      </div>

                      <h3 className="font-heading text-text-main mt-3 text-lg font-bold">
                        {post.title}
                      </h3>
                      <p className="text-text-secondary mt-2 text-sm leading-relaxed">
                        {post.shortDescription}
                      </p>

                      <div className="border-border-subtle mt-auto flex flex-wrap items-center gap-2 border-t pt-4">
                        {hasPostUrl ? (
                          <a
                            href={post.postUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="from-accent-primary to-accent-secondary inline-flex h-9 items-center gap-1.5 rounded-xl bg-gradient-to-r px-3.5 text-xs font-semibold text-white"
                          >
                            <LinkedInIcon className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Read on LinkedIn</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ) : null}

                        {hasEmbedUrl ? (
                          <button
                            type="button"
                            onClick={() => setActiveEmbedId(showEmbed ? null : post.id)}
                            className="surface-card text-text-main hover:border-accent-primary inline-flex h-9 items-center rounded-xl px-3 text-xs font-semibold"
                          >
                            {showEmbed ? "Show Card" : "Official Embed"}
                          </button>
                        ) : null}

                        {post.relatedEventSlug ? (
                          <Link
                            href={`/events/${post.relatedEventSlug}`}
                            className="text-accent-primary ml-auto text-xs font-semibold hover:underline"
                          >
                            Event Page &rarr;
                          </Link>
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
