import type { TechnicalDomain } from "@/types/portfolio";

/**
 * Reorder domains by changing `order` or rearranging items in this array.
 * Status labels distinguish demonstrated experience from foundational and exploratory areas.
 */
export const technicalDomainsData: TechnicalDomain[] = [
  {
    id: "software-development",
    order: 1,
    title: "Software Development",
    status: "Practical Experience",
    summary:
      "Building structured, maintainable applications using object-oriented design, core data structures, and clean engineering principles.",
    icon: "Terminal",
    topics: [
      "Java",
      "Python",
      "C++",
      "Object-Oriented Programming",
      "Data Structures and Algorithms",
      "Software Engineering",
    ],
  },
  {
    id: "android-development",
    order: 2,
    title: "Android Application Development",
    status: "Practical Experience",
    summary:
      "Designing and developing native Android applications with XML interfaces, Firebase services, REST APIs, and lifecycle-aware components.",
    icon: "Smartphone",
    topics: [
      "Android Studio",
      "Java",
      "XML",
      "Firebase",
      "REST APIs",
      "Android Application Lifecycle",
    ],
  },
  {
    id: "web-development",
    order: 3,
    title: "Web Development",
    status: "Practical Experience",
    summary:
      "Creating responsive, accessible websites and web interfaces with clean semantic structure and modern frontend workflows.",
    icon: "Globe",
    topics: [
      "HTML",
      "CSS",
      "JavaScript",
      "Responsive Web Development",
      "Frontend Development",
      "Backend Fundamentals",
    ],
  },
  {
    id: "cybersecurity",
    order: 4,
    title: "Cybersecurity",
    status: "Currently Exploring",
    summary:
      "Developing a security-first mindset through core security concepts, defensive awareness, and hands-on authorized lab practice.",
    icon: "ShieldCheck",
    topics: [
      "Cybersecurity Fundamentals",
      "Security Concepts",
      "Ethical Hacking Fundamentals",
      "Security Awareness",
      "Authorized Security Labs",
    ],
  },
  {
    id: "computer-networking",
    order: 5,
    title: "Computer Networking",
    status: "Foundational Knowledge",
    summary:
      "Understanding how systems communicate reliably and securely across layered protocols and modern network architectures.",
    icon: "Network",
    topics: [
      "Networking Fundamentals",
      "TCP/IP",
      "Network Protocols",
      "Network Security",
      "Network Architecture",
    ],
  },
  {
    id: "cloud-computing",
    order: 6,
    title: "Cloud Computing",
    status: "Currently Exploring",
    summary:
      "Studying cloud service models, scalable infrastructure concepts, and modern application deployment workflows.",
    icon: "Cloud",
    topics: [
      "Cloud Fundamentals",
      "Cloud Services",
      "Cloud Architecture",
      "Deployment Concepts",
    ],
  },
  {
    id: "devops",
    order: 7,
    title: "DevOps",
    status: "Currently Learning",
    summary:
      "Learning version-controlled collaboration, containerization basics, Linux environments, and automated delivery fundamentals.",
    icon: "GitBranch",
    topics: [
      "Git",
      "GitHub",
      "Docker",
      "CI/CD Fundamentals",
      "Linux Fundamentals",
      "Deployment Workflows",
    ],
  },
  {
    id: "ai-ml",
    order: 8,
    title: "Artificial Intelligence and Machine Learning",
    status: "Currently Exploring",
    summary:
      "Exploring foundational AI principles, machine learning workflows, generative AI capabilities, and large language models.",
    icon: "Brain",
    topics: [
      "AI Fundamentals",
      "Machine Learning Concepts",
      "Generative AI",
      "Large Language Models",
    ],
  },
  {
    id: "ai-agents",
    order: 9,
    title: "AI Agents and Intelligent Automation",
    status: "Currently Exploring",
    summary:
      "Investigating how AI assistants, structured API integrations, and intelligent workflows streamline real-world tasks.",
    icon: "Bot",
    topics: [
      "AI Agents",
      "AI Assistants",
      "API Integration",
      "Intelligent Workflows",
      "Automation Concepts",
    ],
  },
  {
    id: "data-science",
    order: 10,
    title: "Data Science and Analytics",
    status: "Currently Learning",
    summary:
      "Building analytical fluency across Python, relational SQL queries, structured data analysis, and clear data visualization.",
    icon: "BarChart3",
    topics: [
      "Python",
      "SQL",
      "Data Analysis",
      "Data Visualization",
      "Database Management",
    ],
  },
];

export function getOrderedDomains(): TechnicalDomain[] {
  return [...technicalDomainsData].sort((a, b) => a.order - b.order);
}
