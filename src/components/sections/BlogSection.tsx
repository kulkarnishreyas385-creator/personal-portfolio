import { ArrowRight, BookMarked, Calendar, Clock } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { BlogPostMeta } from "@/types/portfolio";

interface BlogSectionProps {
  posts: BlogPostMeta[];
}

/**
 * Intentionally stays hidden until actual Markdown/MDX posts are added under content/blog/.
 */
export function BlogSection({ posts }: BlogSectionProps) {
  if (posts.length === 0) {
    return null;
  }

  return (
    <section
      id="blog"
      className="bg-bg-secondary/45 border-border-subtle border-y py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Technical Writing & Learning Journey"
            title="Notes, Architecture & Reflections"
            description="Markdown-powered articles documenting engineering lessons across software, security, cloud, and AI."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, idx) => (
            <Reveal key={post.slug} delay={Math.min(idx * 0.05, 0.2)}>
              <Link
                href={`/blog/${post.slug}`}
                className="surface-card hover:border-accent-primary/50 flex h-full flex-col justify-between rounded-2xl p-6 hover:-translate-y-0.5"
              >
                <div>
                  <span className="border-accent-primary/30 bg-accent-primary/10 text-accent-primary font-mono-label inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium">
                    <BookMarked className="h-3 w-3" aria-hidden="true" />
                    {post.category}
                  </span>
                  <h3 className="font-heading text-text-main mt-3 text-lg font-bold">
                    {post.title}
                  </h3>
                  {post.excerpt ? (
                    <p className="text-text-secondary mt-2 text-sm leading-relaxed">
                      {post.excerpt}
                    </p>
                  ) : null}
                </div>

                <div className="text-text-secondary mt-5 flex items-center justify-between pt-3 text-xs">
                  <div className="flex items-center gap-3">
                    {post.date ? (
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {post.date}
                      </span>
                    ) : null}
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {post.readingTime}
                    </span>
                  </div>
                  <span className="text-accent-primary inline-flex items-center gap-1 font-semibold">
                    Read <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
