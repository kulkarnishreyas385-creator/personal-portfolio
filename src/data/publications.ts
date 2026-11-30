import type { PublicationItem } from "@/types/portfolio";

/**
 * Keep publication details strictly factual.
 * Update title, authors, abstract, DOI, URL, and pdfPath when ready.
 */
export const publicationsData: PublicationItem[] = [
  {
    id: "ijarsct-eventmet-2026",
    title: "",
    titlePlaceholder:
      "Eventmet Research Publication (Exact Paper Title Configurable in src/data/publications.ts)",
    relatedProjectSlug: "eventmet",
    relatedProjectName: "Eventmet",
    journal:
      "International Journal of Advanced Research in Science, Communication and Technology (IJARSCT)",
    journalShort: "IJARSCT",
    volume: "6",
    issue: "5",
    publicationMonth: "March 2026",
    authors: ["Shreyas Prashant Kulkarni"],
    abstract: "",
    doi: "",
    publicationUrl: "",
    pdfPath: "",
    keywords: [
      "Eventmet",
      "Android Application",
      "Event Service Platform",
      "Firebase",
      "Google Maps",
    ],
  },
];
