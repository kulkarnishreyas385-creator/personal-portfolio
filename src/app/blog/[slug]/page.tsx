import { ArrowLeft, Calendar, Clock, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { profileData } from "@/data";
import { getBlogPostBySlug } from "@/lib/blog";
import { isSafeHttpUrl } from "@/lib/cn";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return { title: "Article Not Found" };
  }

  return {
    title: post.title,
    description: post.excerpt || `${post.title} — ${profileData.fullName}`,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
  };
}

function renderSafeMarkdownBlocks(markdown: string) {
  const blocks = markdown.split(/\r?\n\r?\n/);
  return blocks.map((block, index) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith("```")) {
      const lines = trimmed.split(/\r?\n/);
      const codeContent = lines
        .slice(1, lines[lines.length - 1]?.startsWith("```") ? -1 : undefined)
        .join("\n");
      return (
        <pre
          key={index}
          className="border-border-subtle bg-bg-secondary font-mono-label text-text-main overflow-x-auto rounded-2xl border p-4 text-xs leading-relaxed sm:text-sm"
        >
          <code>{codeContent}</code>
        </pre>
      );
    }

    if (trimmed.startsWith("### ")) {
      return (
        <h3 key={index} className="font-heading text-text-main pt-2 text-xl font-bold">
          {trimmed.slice(4)}
        </h3>
      );
    }

    if (trimmed.startsWith("## ")) {
      return (
        <h2 key={index} className="font-heading text-text-main pt-4 text-2xl font-bold">
          {trimmed.slice(3)}
        </h2>
      );
    }

    if (trimmed.startsWith("- ")) {
      const items = trimmed
        .split(/\r?\n/)
        .map((line) => line.replace(/^-\s+/, "").trim())
        .filter(Boolean);
      return (
        <ul
          key={index}
          className="text-text-secondary list-disc space-y-1.5 pl-6 text-base leading-relaxed"
        >
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    }

    return (
      <p key={index} className="text-text-secondary text-base leading-relaxed">
        {trimmed}
      </p>
    );
  });
}

async function BlogPostContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <header className="surface-card mt-6 rounded-3xl p-6 sm:p-10">
        <span className="border-accent-primary/30 bg-accent-primary/10 text-accent-primary font-mono-label inline-block rounded-full border px-3 py-1 text-xs font-medium">
          {post.category}
        </span>
        <h1 className="font-heading text-text-main mt-4 text-3xl font-bold sm:text-4xl">
          {post.title}
        </h1>
        <div className="text-text-secondary mt-4 flex flex-wrap items-center gap-4 text-xs">
          {post.date ? (
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              {post.date}
            </span>
          ) : null}
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4" aria-hidden="true" />
            {post.readingTime}
          </span>
        </div>
      </header>

      <div className="surface-card mt-8 space-y-5 rounded-3xl p-6 sm:p-10">
        {renderSafeMarkdownBlocks(post.content)}

        {post.references && post.references.length > 0 ? (
          <div className="border-border-subtle mt-8 border-t pt-6">
            <h2 className="font-heading text-text-main text-lg font-bold">References</h2>
            <ul className="mt-3 space-y-2">
              {post.references
                .filter((ref) => isSafeHttpUrl(ref.url))
                .map((ref) => (
                  <li key={ref.url}>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent-primary inline-flex items-center gap-1.5 text-sm hover:underline"
                    >
                      <span>{ref.label}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        ) : null}
      </div>
    </>
  );
}

export default function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Link
        href="/#blog"
        className="text-text-secondary hover:text-accent-primary inline-flex items-center gap-2 text-sm font-medium transition-colors"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Portfolio</span>
      </Link>

      <Suspense
        fallback={
          <div className="surface-card mt-6 h-64 animate-pulse rounded-3xl p-8" />
        }
      >
        <BlogPostContent params={params} />
      </Suspense>
    </article>
  );
}
