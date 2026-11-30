import type { SkillCategory } from "@/types/portfolio";

export const skillCategoriesData: SkillCategory[] = [
  {
    id: "programming-languages",
    title: "Programming Languages",
    description:
      "Core languages used across coursework, internship work, and personal builds.",
    icon: "Code2",
    items: [
      { name: "Java", readiness: "Practical Experience" },
      { name: "Python", readiness: "Foundational Knowledge" },
      { name: "C++", readiness: "Foundational Knowledge" },
      { name: "JavaScript", readiness: "Practical Experience" },
      { name: "SQL", readiness: "Foundational Knowledge" },
    ],
  },
  {
    id: "web-technologies",
    title: "Web Technologies",
    description:
      "Frontend and foundational backend capabilities for modern web experiences.",
    icon: "Globe",
    items: [
      { name: "HTML5", readiness: "Practical Experience" },
      { name: "CSS3", readiness: "Practical Experience" },
      { name: "Responsive Web Design", readiness: "Practical Experience" },
      { name: "Frontend Development", readiness: "Practical Experience" },
      { name: "Backend Fundamentals", readiness: "Foundational Knowledge" },
    ],
  },
  {
    id: "android-development",
    title: "Android Development",
    description:
      "Mobile application development validated through internship and academic projects.",
    icon: "Smartphone",
    items: [
      { name: "Android Studio", readiness: "Practical Experience" },
      { name: "Java for Android", readiness: "Practical Experience" },
      { name: "XML Layouts", readiness: "Practical Experience" },
      { name: "Firebase Integration", readiness: "Practical Experience" },
      { name: "REST API Integration", readiness: "Practical Experience" },
      { name: "Application Lifecycle", readiness: "Practical Experience" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    description:
      "Structured and cloud-backed data persistence for mobile and web systems.",
    icon: "Database",
    items: [
      { name: "Database Management", readiness: "Foundational Knowledge" },
      { name: "SQL Querying", readiness: "Foundational Knowledge" },
      { name: "Firebase Cloud / Realtime DB", readiness: "Practical Experience" },
      { name: "Relational Modeling", readiness: "Foundational Knowledge" },
    ],
  },
  {
    id: "development-tools",
    title: "Development Tools",
    description:
      "Daily engineering environments for building, inspecting, and debugging software.",
    icon: "Wrench",
    items: [
      { name: "Android Studio", readiness: "Practical Experience" },
      { name: "VS Code", readiness: "Practical Experience" },
      { name: "Testing & Debugging", readiness: "Practical Experience" },
      { name: "API Inspection Workflows", readiness: "Foundational Knowledge" },
    ],
  },
  {
    id: "version-control",
    title: "Version Control",
    description:
      "Collaborative source tracking, repository management, and clean code workflows.",
    icon: "GitBranch",
    items: [
      { name: "Git", readiness: "Practical Experience" },
      { name: "GitHub", readiness: "Practical Experience" },
      { name: "Branching & Collaboration", readiness: "Foundational Knowledge" },
    ],
  },
  {
    id: "emerging-technologies",
    title: "Emerging Technologies",
    description:
      "Active areas of exploration in intelligent systems and analytical workflows.",
    icon: "Sparkles",
    items: [
      { name: "AI & ML Fundamentals", readiness: "Currently Exploring" },
      { name: "Generative AI & LLMs", readiness: "Currently Exploring" },
      { name: "AI Agents & Workflows", readiness: "Currently Exploring" },
      { name: "Data Analysis & Visualization", readiness: "Currently Learning" },
    ],
  },
  {
    id: "cloud-devops",
    title: "Cloud and DevOps",
    description:
      "Infrastructure, containerization, and deployment concepts currently under study.",
    icon: "Cloud",
    items: [
      { name: "Cloud Fundamentals", readiness: "Currently Exploring" },
      { name: "Cloud Architecture Concepts", readiness: "Currently Exploring" },
      { name: "Docker", readiness: "Currently Learning" },
      { name: "CI/CD Fundamentals", readiness: "Currently Learning" },
      { name: "Linux Fundamentals", readiness: "Currently Learning" },
    ],
  },
  {
    id: "cybersecurity-networking",
    title: "Cybersecurity and Networking",
    description:
      "Core networking theory paired with ongoing security fundamentals and lab practice.",
    icon: "ShieldCheck",
    items: [
      { name: "TCP/IP & Network Protocols", readiness: "Foundational Knowledge" },
      { name: "Network Architecture", readiness: "Foundational Knowledge" },
      { name: "Cybersecurity Fundamentals", readiness: "Currently Exploring" },
      { name: "Ethical Hacking Fundamentals", readiness: "Currently Exploring" },
      { name: "Authorized Security Labs", readiness: "Currently Learning" },
    ],
  },
];
