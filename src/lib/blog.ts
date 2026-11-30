import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { BlogPost, BlogPostMeta } from "@/types/portfolio";

const BLOG_DIR = path.resolve(process.cwd(), "content", "blog");

function estimateReadingTime(text: string): string {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

export function getAllBlogPosts(): BlogPostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".md") || file.endsWith(".mdx"));

  const posts: BlogPostMeta[] = [];

  for (const file of files) {
    const slug = file.replace(/\.(md|mdx)$/, "");
    const fullPath = path.join(BLOG_DIR, file);
    const raw = fs.readFileSync(fullPath, "utf-8");
    const { data, content } = matter(raw);

    if (!data.title || data.draft === true) {
      continue;
    }

    posts.push({
      slug,
      title: String(data.title),
      date: data.date ? String(data.date) : "",
      readingTime: data.readingTime
        ? String(data.readingTime)
        : estimateReadingTime(content),
      category: data.category ? String(data.category) : "Technology Experiences",
      excerpt: data.excerpt ? String(data.excerpt) : "",
      coverImage: data.coverImage ? String(data.coverImage) : undefined,
      references: Array.isArray(data.references) ? data.references : undefined,
    });
  }

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  if (!fs.existsSync(BLOG_DIR)) {
    return null;
  }

  const safeSlug = slug.replace(/[^a-zA-Z0-9_-]/g, "");
  const mdPath = path.join(BLOG_DIR, `${safeSlug}.md`);
  const mdxPath = path.join(BLOG_DIR, `${safeSlug}.mdx`);
  const targetPath = fs.existsSync(mdxPath)
    ? mdxPath
    : fs.existsSync(mdPath)
      ? mdPath
      : null;

  if (!targetPath) {
    return null;
  }

  const raw = fs.readFileSync(targetPath, "utf-8");
  const { data, content } = matter(raw);

  if (!data.title || data.draft === true) {
    return null;
  }

  return {
    slug: safeSlug,
    title: String(data.title),
    date: data.date ? String(data.date) : "",
    readingTime: data.readingTime
      ? String(data.readingTime)
      : estimateReadingTime(content),
    category: data.category ? String(data.category) : "Technology Experiences",
    excerpt: data.excerpt ? String(data.excerpt) : "",
    coverImage: data.coverImage ? String(data.coverImage) : undefined,
    references: Array.isArray(data.references) ? data.references : undefined,
    content,
  };
}
