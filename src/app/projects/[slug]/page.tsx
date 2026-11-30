import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileText,
  ImageIcon,
  Info,
  Layers,
  Lightbulb,
  Target,
  Video,
  Workflow,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProjectGalleryClient } from "@/components/sections/ProjectGalleryClient";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { getProjectBySlug, profileData, projectsData, publicationsData } from "@/data";
import { publicAssetExists } from "@/lib/assets";
import { isSafeHttpUrl } from "@/lib/cn";

export function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — Case Study`,
    description: project.shortDescription,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | ${profileData.fullName}`,
      description: project.shortDescription,
    },
  };
}

function CaseStudyListBlock({ title, items }: { title: string; items?: string[] }) {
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

async function ProjectCaseStudyContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const verifiedScreenshots = project.screenshots.filter((shot) =>
    publicAssetExists(shot.src)
  );
  const hasGithub = isSafeHttpUrl(project.githubUrl);
  const hasDemo = isSafeHttpUrl(project.liveDemoUrl);
  const hasDocs = isSafeHttpUrl(project.documentationUrl);
  const hasLinkedIn = isSafeHttpUrl(project.linkedInUrl);
  const hasVideo = isSafeHttpUrl(project.videoUrl) || publicAssetExists(project.videoUrl);
  const relatedPub = project.relatedPublicationId
    ? publicationsData.find((p) => p.id === project.relatedPublicationId)
    : undefined;

  return (
    <>
      <header className="surface-card mt-6 rounded-3xl p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="from-accent-primary to-accent-secondary rounded-full bg-gradient-to-r px-3 py-1 text-xs font-semibold text-white">
            {project.primaryCategory}
          </span>
          <span className="border-border-subtle bg-bg-secondary font-mono-label text-text-main rounded-full border px-3 py-1 text-xs">
            {project.status}
          </span>
          {project.categories
            .filter((cat) => cat !== project.primaryCategory)
            .map((cat) => (
              <span
                key={cat}
                className="border-border-subtle text-text-secondary font-mono-label rounded-full border px-3 py-1 text-xs"
              >
                {cat}
              </span>
            ))}
        </div>

        <h1 className="font-heading text-text-main mt-5 text-3xl font-bold tracking-tight sm:text-5xl">
          {project.title}
        </h1>
        <p className="text-text-secondary mt-4 text-base leading-relaxed sm:text-lg">
          {project.shortDescription}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="border-border-subtle bg-bg-secondary/80 text-text-main font-mono-label rounded-lg border px-3 py-1 text-xs font-medium"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="border-border-subtle mt-7 flex flex-wrap items-center gap-3 border-t pt-6">
          {hasGithub && project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card text-text-main hover:border-accent-primary hover:text-accent-primary inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold"
            >
              <GitHubIcon className="h-4 w-4" aria-hidden="true" />
              <span>GitHub Repository</span>
            </a>
          ) : null}

          {hasDemo && project.liveDemoUrl ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="from-accent-primary to-accent-secondary inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r px-4 text-xs font-semibold text-white"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Live Demonstration</span>
            </a>
          ) : null}

          {hasDocs && project.documentationUrl ? (
            <a
              href={project.documentationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card text-text-main hover:border-accent-primary hover:text-accent-primary inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Project Documentation</span>
            </a>
          ) : null}

          {hasLinkedIn && project.linkedInUrl ? (
            <a
              href={project.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card text-text-main hover:border-accent-primary hover:text-accent-primary inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold"
            >
              <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn Post</span>
            </a>
          ) : null}

          {relatedPub ? (
            <Link
              href="/#research"
              className="text-accent-primary inline-flex h-10 items-center gap-2 rounded-xl px-3 text-xs font-semibold hover:underline"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>
                Published in {relatedPub.journalShort} ({relatedPub.publicationMonth})
              </span>
            </Link>
          ) : null}
        </div>
      </header>

      {project.placeholderNote ? (
        <div className="border-accent-primary/30 bg-accent-primary/8 text-text-secondary mt-6 flex items-start gap-3 rounded-2xl border px-5 py-4 text-xs leading-relaxed sm:text-sm">
          <Info
            className="text-accent-primary mt-0.5 h-4 w-4 shrink-0"
            aria-hidden="true"
          />
          <span>{project.placeholderNote}</span>
        </div>
      ) : null}

      <div className="mt-8 space-y-6">
        <section className="surface-card rounded-3xl p-6 sm:p-8">
          <h2 className="font-heading text-text-main text-2xl font-bold">
            Project Overview
          </h2>
          <p className="text-text-secondary mt-3 text-base leading-relaxed">
            {project.caseStudy.overview}
          </p>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          {project.caseStudy.problemStatement ? (
            <section className="surface-card rounded-3xl p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <Target className="text-accent-primary h-5 w-5" aria-hidden="true" />
                <h2 className="font-heading text-text-main text-xl font-bold">
                  Problem Statement
                </h2>
              </div>
              <p className="text-text-secondary mt-3 text-sm leading-relaxed sm:text-base">
                {project.caseStudy.problemStatement}
              </p>
            </section>
          ) : null}

          {project.caseStudy.motivation ? (
            <section className="surface-card rounded-3xl p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <Lightbulb className="text-accent-secondary h-5 w-5" aria-hidden="true" />
                <h2 className="font-heading text-text-main text-xl font-bold">
                  Motivation
                </h2>
              </div>
              <p className="text-text-secondary mt-3 text-sm leading-relaxed sm:text-base">
                {project.caseStudy.motivation}
              </p>
            </section>
          ) : null}
        </div>

        {project.caseStudy.proposedSolution ? (
          <section className="surface-card rounded-3xl p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <Layers className="text-accent-primary h-5 w-5" aria-hidden="true" />
              <h2 className="font-heading text-text-main text-xl font-bold">
                Proposed Solution
              </h2>
            </div>
            <p className="text-text-secondary mt-3 text-sm leading-relaxed sm:text-base">
              {project.caseStudy.proposedSolution}
            </p>
          </section>
        ) : null}

        <div className="grid gap-6 md:grid-cols-2">
          <CaseStudyListBlock
            title="Project Objectives"
            items={project.caseStudy.objectives}
          />
          <CaseStudyListBlock
            title="Key Features"
            items={project.caseStudy.keyFeatures}
          />
        </div>

        {project.caseStudy.architecture ? (
          <section className="surface-card rounded-3xl p-6 sm:p-7">
            <h2 className="font-heading text-text-main text-xl font-bold">
              System Architecture
            </h2>
            <p className="text-text-secondary mt-3 text-sm leading-relaxed sm:text-base">
              {project.caseStudy.architecture}
            </p>
          </section>
        ) : null}

        {project.caseStudy.userWorkflow && project.caseStudy.userWorkflow.length > 0 ? (
          <section className="surface-card rounded-3xl p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <Workflow className="text-accent-primary h-5 w-5" aria-hidden="true" />
              <h2 className="font-heading text-text-main text-xl font-bold">
                User Workflow
              </h2>
            </div>
            <ol className="mt-4 space-y-3">
              {project.caseStudy.userWorkflow.map((step, index) => (
                <li
                  key={step}
                  className="border-border-subtle bg-bg-secondary/50 flex items-start gap-3 rounded-2xl border p-4 text-sm leading-relaxed sm:text-base"
                >
                  <span className="from-accent-primary to-accent-secondary font-mono-label inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <span className="text-text-secondary">{step}</span>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        <section className="surface-card rounded-3xl p-6 sm:p-7">
          <div className="flex items-center gap-2.5">
            <ImageIcon className="text-accent-primary h-5 w-5" aria-hidden="true" />
            <h2 className="font-heading text-text-main text-xl font-bold">
              Project Screenshots &amp; Visuals
            </h2>
          </div>

          {verifiedScreenshots.length > 0 ? (
            <ProjectGalleryClient
              projectTitle={project.title}
              screenshots={verifiedScreenshots}
            />
          ) : (
            <div className="border-border-subtle bg-bg-secondary/40 text-text-secondary mt-4 rounded-2xl border border-dashed p-6 text-center text-sm">
              Verified screenshots for {project.title} have not been uploaded yet. Place
              real mobile/desktop screenshots or diagrams under{" "}
              <code className="font-mono-label text-accent-primary">
                public/images/projects/
              </code>{" "}
              and register them in{" "}
              <code className="font-mono-label text-accent-primary">
                src/data/projects.ts
              </code>
              .
            </div>
          )}
        </section>

        {hasVideo && project.videoUrl ? (
          <section className="surface-card rounded-3xl p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <Video className="text-accent-primary h-5 w-5" aria-hidden="true" />
              <h2 className="font-heading text-text-main text-xl font-bold">
                Walkthrough Video
              </h2>
            </div>
            <div className="mt-4 overflow-hidden rounded-2xl">
              <video
                controls
                preload="metadata"
                className="border-border-subtle w-full rounded-2xl border"
                src={project.videoUrl}
              />
            </div>
          </section>
        ) : null}

        <CaseStudyListBlock
          title="Implementation Details"
          items={project.caseStudy.implementationDetails}
        />

        <div className="grid gap-6 md:grid-cols-2">
          <CaseStudyListBlock
            title="Challenges Faced"
            items={project.caseStudy.challenges}
          />
          <CaseStudyListBlock
            title="Learning Outcomes"
            items={project.caseStudy.learningOutcomes}
          />
        </div>

        <CaseStudyListBlock
          title="Future Improvements"
          items={project.caseStudy.futureImprovements}
        />
      </div>
    </>
  );
}

export default function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Link
        href="/#projects"
        className="text-text-secondary hover:text-accent-primary inline-flex items-center gap-2 text-sm font-medium transition-colors"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Projects</span>
      </Link>

      <Suspense
        fallback={
          <div className="surface-card mt-6 h-72 animate-pulse rounded-3xl p-8" />
        }
      >
        <ProjectCaseStudyContent params={params} />
      </Suspense>
    </div>
  );
}
