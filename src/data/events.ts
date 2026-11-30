import type { EventFilterCategory, ProfessionalEventItem } from "@/types/portfolio";

export const eventFilterCategories: EventFilterCategory[] = [
  "All Activities",
  "Industry Events",
  "Technical Workshops",
  "Hackathons",
  "AI and Emerging Technologies",
  "Developer Communities",
  "Professional Networking",
  "Research and Innovation",
  "Achievements",
];

/**
 * Add ONLY confirmed events backed by verified participation, original descriptions,
 * and genuine photographs (placed under public/images/events/).
 *
 * Potential reference pending user confirmation:
 * - "IDC Pune Community Connect — Build Your First AI Agent"
 *   (Do not add here until participation, date, photos, LinkedIn post URL,
 *    and personal learning outcomes are confirmed.)
 *
 * Example entry shape:
 * {
 *   slug: "idc-pune-build-your-first-ai-agent",
 *   name: "IDC Pune Community Connect — Build Your First AI Agent",
 *   organizer: "Indian Data Club (IDC) Pune",
 *   date: "Confirmed Event Date",
 *   sortDate: "2026-03-01",
 *   location: "Pune, Maharashtra, India",
 *   participationType: "Workshop Participant",
 *   journeyCategory: "Technical Events and Workshops",
 *   filterCategories: ["Technical Workshops", "AI and Emerging Technologies", "Developer Communities"],
 *   photos: [{ src: "/images/events/idc-pune-1.jpg", alt: "...", caption: "..." }],
 *   description: "...",
 *   keyLearningOutcomes: ["..."],
 *   technologiesExplored: ["Python", "AI Agents", "LLMs"],
 *   linkedInPostUrl: "https://www.linkedin.com/posts/...",
 *   detail: { overview: "..." },
 * }
 */
export const eventsData: ProfessionalEventItem[] = [];

export function getSortedEvents(): ProfessionalEventItem[] {
  return [...eventsData].sort((a, b) => (a.sortDate < b.sortDate ? 1 : -1));
}

export function getEventBySlug(slug: string): ProfessionalEventItem | undefined {
  return eventsData.find((event) => event.slug === slug);
}
