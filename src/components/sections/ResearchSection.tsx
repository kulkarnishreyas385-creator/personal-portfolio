import {
  BookOpen,
  Calendar,
  Download,
  ExternalLink,
  FileText,
  Layers,
} from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { publicationsData } from "@/data";
import { isSafeHttpUrl } from "@/lib/cn";

interface ResearchSectionProps {
  availablePdfs: Record<string, boolean>;
}

export function ResearchSection({ availablePdfs }: ResearchSectionProps) {
  return (
    <section
      id="research"
      className="bg-bg-secondary/45 border-border-subtle border-y py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Research & Publications"
            title="Academic Writing & Technical Research"
            description="Peer-reviewed publication documenting software engineering and mobile platform development around Eventmet."
          />
        </Reveal>

        <div className="mt-10 space-y-6">
          {publicationsData.map((pub, idx) => {
            const hasUrl = isSafeHttpUrl(pub.publicationUrl);
            const hasPdf = Boolean(pub.pdfPath) && Boolean(availablePdfs[pub.id]);
            const displayTitle = pub.title?.trim() || pub.titlePlaceholder;
            const isTitlePlaceholder = !pub.title?.trim();

            return (
              <Reveal key={pub.id} delay={idx * 0.08}>
                <article className="surface-card rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="from-accent-primary to-accent-secondary inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r px-3 py-1 text-xs font-semibold text-white">
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{pub.journalShort}</span>
                      </span>
                      <span className="border-border-subtle bg-bg-secondary font-mono-label text-text-main inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs">
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        Volume {pub.volume}, Issue {pub.issue}
                      </span>
                      <span className="border-border-subtle bg-bg-secondary font-mono-label text-text-secondary inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {pub.publicationMonth}
                      </span>
                    </div>

                    {pub.relatedProjectSlug ? (
                      <Link
                        href={`/projects/${pub.relatedProjectSlug}`}
                        className="text-accent-primary text-xs font-semibold hover:underline"
                      >
                        Related Project: {pub.relatedProjectName} &rarr;
                      </Link>
                    ) : null}
                  </div>

                  <h3 className="font-heading text-text-main mt-5 text-xl font-bold sm:text-2xl">
                    {displayTitle}
                  </h3>

                  <p className="text-text-secondary mt-2 text-sm font-medium">
                    Journal: <span className="text-text-main">{pub.journal}</span>
                  </p>

                  {pub.authors.length > 0 ? (
                    <p className="text-text-secondary mt-1.5 text-sm">
                      Authors:{" "}
                      <span className="text-text-main">{pub.authors.join(", ")}</span>
                    </p>
                  ) : null}

                  {pub.abstract?.trim() ? (
                    <p className="text-text-secondary mt-4 text-sm leading-relaxed sm:text-base">
                      {pub.abstract}
                    </p>
                  ) : (
                    <p className="border-border-subtle bg-bg-secondary/60 text-text-secondary mt-4 rounded-2xl border border-dashed px-4 py-3 text-xs leading-relaxed sm:text-sm">
                      {isTitlePlaceholder
                        ? "Exact paper title, co-authors, abstract, DOI, external publication link, and PDF path can be configured in src/data/publications.ts without editing page components."
                        : "Abstract, DOI, and direct links can be added in src/data/publications.ts when finalized."}
                    </p>
                  )}

                  {pub.doi?.trim() ? (
                    <p className="font-mono-label text-text-secondary mt-3 text-xs">
                      DOI: {pub.doi}
                    </p>
                  ) : null}

                  <div className="mt-5 flex flex-wrap gap-2">
                    {pub.keywords.map((kw) => (
                      <span
                        key={kw}
                        className="border-border-subtle bg-bg-secondary/70 text-text-main rounded-lg border px-2.5 py-1 text-xs font-medium"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>

                  <div className="border-border-subtle mt-6 flex flex-wrap items-center gap-3 border-t pt-5">
                    {hasUrl && pub.publicationUrl ? (
                      <a
                        href={pub.publicationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="from-accent-primary to-accent-secondary inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r px-4 text-xs font-semibold text-white shadow-sm"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        <span>View Publication</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="surface-card text-text-secondary inline-flex h-10 cursor-not-allowed items-center gap-2 rounded-xl px-4 text-xs font-medium opacity-60"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        <span>View Publication (Link Pending)</span>
                      </button>
                    )}

                    {hasPdf && pub.pdfPath ? (
                      <a
                        href={pub.pdfPath}
                        download
                        className="surface-card text-text-main hover:border-accent-primary hover:text-accent-primary inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>Download Research Paper</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="surface-card text-text-secondary inline-flex h-10 cursor-not-allowed items-center gap-2 rounded-xl px-4 text-xs font-medium opacity-60"
                      >
                        <FileText className="h-4 w-4" aria-hidden="true" />
                        <span>Download Research Paper (PDF Pending)</span>
                      </button>
                    )}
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
