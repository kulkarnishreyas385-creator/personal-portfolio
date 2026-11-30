import type { LinkedInPostItem } from "@/types/portfolio";

/**
 * Add ONLY verified LinkedIn posts with real post URLs, original summaries/captions,
 * publication dates, and genuine post images (under public/images/activities/ or events/).
 * Do not fabricate likes, comments, impressions, or engagement metrics.
 *
 * Example entry:
 * {
 *   id: "post-idc-ai-agent",
 *   title: "Attended IDC Pune Community Connect — Build Your First AI Agent",
 *   publicationDate: "Month DD, YYYY",
 *   sortDate: "2026-03-01",
 *   category: "Events & Workshops",
 *   shortDescription: "...",
 *   postUrl: "https://www.linkedin.com/posts/...",
 *   image: "/images/activities/idc-post.jpg",
 *   imageAlt: "Event photograph from IDC Pune Community Connect",
 *   relatedEventSlug: "idc-pune-build-your-first-ai-agent",
 * }
 */
export const linkedInPostsData: LinkedInPostItem[] = [];

export function getSortedLinkedInPosts(): LinkedInPostItem[] {
  return [...linkedInPostsData].sort((a, b) => (a.sortDate < b.sortDate ? 1 : -1));
}
