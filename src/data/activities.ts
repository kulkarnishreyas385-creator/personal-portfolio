import type {
  ProfessionalJourneyCategory,
  TimelineCategory,
  TimelineEntry,
} from "@/types/portfolio";
import { achievementsData } from "./achievements";
import { educationData } from "./education";
import { eventsData } from "./events";
import { experienceData } from "./experience";
import { projectsData } from "./projects";
import { publicationsData } from "./publications";

export interface JourneyCategoryMeta {
  category: ProfessionalJourneyCategory;
  description: string;
}

export const professionalJourneyCategories: JourneyCategoryMeta[] = [
  {
    category: "Industry and Internship Experience",
    description: "Completed professional software development internship experience.",
  },
  {
    category: "Industry Exposure",
    description:
      "Real-world engineering practices, industry visits, and practitioner interactions.",
  },
  {
    category: "Technical Events and Workshops",
    description: "Hands-on workshops, conferences, and expert technical sessions.",
  },
  {
    category: "Hackathons and Competitions",
    description:
      "Collaborative rapid prototyping and competitive technical problem-solving.",
  },
  {
    category: "Professional Networking",
    description:
      "Connecting with engineers, mentors, and technology leaders across Pune and beyond.",
  },
  {
    category: "Community Engagement",
    description:
      "Developer meetups, peer knowledge exchange, and technical community participation.",
  },
  {
    category: "Research and Innovation",
    description: "Academic research publications and applied engineering exploration.",
  },
  {
    category: "Continuous Learning",
    description: "Academic progression and ongoing multi-domain technical upskilling.",
  },
];

export const timelineCategories: TimelineCategory[] = [
  "All",
  "Industry Internship",
  "Education",
  "Research Publication",
  "Projects",
  "Workshops & Events",
  "Hackathons",
  "Achievements",
];

/**
 * Builds a unified chronological timeline combining verified internships,
 * academic milestones, publications, project builds, confirmed events, and achievements.
 * Event participation is always explicitly labeled as non-employment.
 */
export function getUnifiedTimelineEntries(): TimelineEntry[] {
  const entries: TimelineEntry[] = [];

  for (const exp of experienceData) {
    entries.push({
      id: `exp-${exp.id}`,
      title: `${exp.role} — ${exp.company}`,
      subtitle: `${exp.duration} • ${exp.type}`,
      dateLabel: `${exp.status} (${exp.duration})`,
      sortDate: "2025-07-01",
      category: "Industry Internship",
      journeyCategory: "Industry and Internship Experience",
      badgeText: `${exp.status} Internship`,
      description: exp.summary,
      href: "/#experience",
      tags: exp.technologies.slice(0, 5),
    });
  }

  for (const pub of publicationsData) {
    entries.push({
      id: `pub-${pub.id}`,
      title: pub.title?.trim() || `Eventmet Research Publication (${pub.journalShort})`,
      subtitle: `${pub.journal} • Vol. ${pub.volume}, Issue ${pub.issue}`,
      dateLabel: pub.publicationMonth,
      sortDate: "2026-03-01",
      category: "Research Publication",
      journeyCategory: "Research and Innovation",
      badgeText: "Published Paper",
      description:
        pub.abstract?.trim() ||
        `Published Eventmet-related technical research in ${pub.journalShort}, Volume ${pub.volume}, Issue ${pub.issue} (${pub.publicationMonth}).`,
      href: "/#research",
      tags: pub.keywords.slice(0, 4),
    });
  }

  for (const edu of educationData) {
    const isPursuing = edu.status === "Currently Pursuing";
    entries.push({
      id: `edu-${edu.id}`,
      title: edu.degree,
      subtitle: `Academic Qualification • ${edu.status}`,
      dateLabel: edu.status,
      sortDate: isPursuing ? "2026-01-01" : "2024-06-01",
      category: "Education",
      journeyCategory: "Continuous Learning",
      badgeText: edu.status,
      description: edu.description,
      href: "/#education",
      tags: edu.focusAreas.slice(0, 4),
    });
  }

  for (const project of projectsData) {
    const isHackathon = project.status === "Hackathon Project";
    entries.push({
      id: `proj-${project.slug}`,
      title: project.title,
      subtitle: `${project.primaryCategory} • ${project.status}`,
      dateLabel: project.status,
      sortDate:
        project.slug === "gradepilot-curricular"
          ? "2026-11-30"
          : project.slug === "bis-ai"
            ? "2026-11-01"
            : project.slug === "eventmet"
              ? "2026-02-01"
              : project.slug === "wateroctane"
                ? "2025-09-01"
                : "2025-03-01",
      category: isHackathon ? "Hackathons" : "Projects",
      journeyCategory: isHackathon
        ? "Hackathons and Competitions"
        : "Research and Innovation",
      badgeText: isHackathon ? "Hackathon Project" : "Project Case Study",
      description: project.shortDescription,
      href: `/projects/${project.slug}`,
      tags: project.techStack.slice(0, 4),
    });
  }

  for (const event of eventsData) {
    const isHackathon = event.filterCategories.includes("Hackathons");
    entries.push({
      id: `event-${event.slug}`,
      title: event.name,
      subtitle: `${event.organizer} • ${event.location}`,
      dateLabel: event.date,
      sortDate: event.sortDate,
      category: isHackathon ? "Hackathons" : "Workshops & Events",
      journeyCategory: event.journeyCategory,
      badgeText: event.participationType,
      description: event.description,
      href: `/events/${event.slug}`,
      externalUrl: event.linkedInPostUrl,
      tags: event.technologiesExplored.slice(0, 4),
    });
  }

  for (const achievement of achievementsData) {
    entries.push({
      id: `ach-${achievement.id}`,
      title: achievement.title,
      subtitle: achievement.eventName,
      dateLabel: achievement.date ?? "Verified Milestone",
      sortDate: "2025-12-01",
      category: "Achievements",
      journeyCategory: "Research and Innovation",
      badgeText: achievement.category,
      description: achievement.description,
      href: "/#achievements",
      externalUrl: achievement.externalUrl,
    });
  }

  return entries.sort((a, b) => (a.sortDate < b.sortDate ? 1 : -1));
}
