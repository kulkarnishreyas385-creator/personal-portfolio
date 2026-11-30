import type { EducationItem } from "@/types/portfolio";

/**
 * Academic marks, percentages, CGPA, SGPA, ranks, and institution names
 * are intentionally excluded.
 */
export const educationData: EducationItem[] = [
  {
    id: "btech-computer-engineering",
    degree: "B.Tech in Computer Engineering",
    status: "Currently Pursuing",
    focusAreas: [
      "Software Engineering",
      "Computer Networks & Security",
      "Cloud & DevOps Exploration",
      "AI, ML & Data Science",
      "Research & Project Development",
    ],
    description:
      "Advancing core computer engineering foundations alongside multi-domain exploration, research publication work, and collaborative technical projects.",
  },
  {
    id: "diploma-computer-engineering",
    degree: "Diploma in Computer Engineering",
    status: "Completed",
    focusAreas: [
      "Programming Fundamentals",
      "Object-Oriented Design",
      "Web & Android Development",
      "Database Management Systems",
    ],
    description:
      "Built a strong practical foundation in computer engineering principles, application development, and real-world technical teamwork.",
  },
];
