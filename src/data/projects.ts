import type { ProjectCategory, ProjectItem } from "@/types/portfolio";

export const projectFilterCategories: ProjectCategory[] = [
  "All Projects",
  "Software Development",
  "Web Development",
  "Android Development",
  "Cybersecurity",
  "Networking",
  "Cloud Computing",
  "DevOps",
  "Artificial Intelligence",
  "AI Agents",
  "Data Science",
  "Research",
];

export const projectsData: ProjectItem[] = [
  {
    id: "proj-eventmet",
    slug: "eventmet",
    title: "Eventmet",
    shortDescription:
      "An Android event service platform connecting customers with event decorators, photographers, caterers, DJs, and event venues.",
    primaryCategory: "Android Development",
    categories: ["Android Development", "Software Development", "Research"],
    status: "Completed",
    source: "curated",
    featured: true,
    techStack: ["Java", "Android Studio", "XML", "Firebase", "Google Maps API"],
    screenshots: [],
    relatedPublicationId: "ijarsct-eventmet-2026",
    placeholderNote:
      "Project screenshots, architecture diagram, and GitHub repository link can be added in src/data/projects.ts once published.",
    caseStudy: {
      overview:
        "Eventmet is an Android application built to simplify event planning by bringing customers and essential event service providers—decorators, photographers, caterers, DJs, and venues—onto a unified mobile platform.",
      problemStatement:
        "Finding and coordinating multiple event vendors typically requires fragmented searches across contacts, social feeds, and local directories, making discovery and direct outreach time-consuming for event organizers.",
      motivation:
        "To build a practical, mobile-first directory and service discovery workflow where customers can explore local event categories and reach providers directly while giving vendors structured visibility.",
      proposedSolution:
        "Designed a dual-module Android application with dedicated Customer and Service Provider flows backed by Firebase authentication and data storage alongside Google Maps location support.",
      objectives: [
        "Provide structured discovery across decorators, photographers, caterers, DJs, and venues.",
        "Separate customer browsing and service provider listing workflows cleanly.",
        "Surface reliable contact details and venue or service locations on Google Maps.",
        "Ensure responsive mobile usability across core Android screen sizes.",
      ],
      keyFeatures: [
        "Dedicated Customer and Service Provider modules",
        "User authentication and profile handling",
        "Category-based event service discovery",
        "Structured service listings and provider details",
        "Direct contact and location information",
        "Google Maps integration for location context",
        "Firebase backend and real-time data integration",
      ],
      architecture:
        "Client-side native Android application built with Java and XML layouts, communicating with Firebase Authentication and Firebase database services for user and listing state, paired with Google Maps SDK for geographic display.",
      userWorkflow: [
        "Users register or sign in as either a Customer or a Service Provider.",
        "Service Providers publish and manage their event service listings with contact and location details.",
        "Customers browse categorized services, review provider listings, inspect locations via Google Maps, and initiate contact.",
      ],
      implementationDetails: [
        "Structured Android activities and XML layouts separating customer discovery from provider management.",
        "Integrated Firebase authentication and cloud data persistence for dynamic listing retrieval.",
        "Embedded Google Maps location support to help customers evaluate vendor proximity and venue context.",
      ],
      learningOutcomes: [
        "End-to-end Android application architecture using Java, XML, and Firebase.",
        "Designing multi-role mobile workflows and integrating third-party location APIs.",
        "Translating practical software engineering work into a peer-reviewed IJARSCT research publication.",
      ],
      futureImprovements: [
        "In-app booking calendar and availability conflict checks.",
        "Verified review moderation and quotation comparison workflows.",
      ],
    },
  },
  {
    id: "proj-bis-ai",
    slug: "bis-ai",
    title: "BIS AI (BEAST AI)",
    shortDescription:
      "Sovereign Indian Standards Intelligence & RAG Compliance Platform for the Bureau of Indian Standards (Smart India Hackathon 2026).",
    primaryCategory: "Artificial Intelligence",
    categories: ["Artificial Intelligence", "Web Development", "Software Development"],
    status: "Hackathon Project",
    source: "merged-github",
    githubRepoName: "BEASTAI",
    featured: true,
    techStack: [
      "Python 3.12",
      "FastAPI",
      "SQLAlchemy 2.0",
      "Semantic RAG",
      "Vector Embeddings",
      "SQLite / PostgreSQL",
      "HTML/CSS/JS",
    ],
    githubUrl: "https://github.com/kulkarnishreyas385-creator/BEASTAI",
    documentationUrl: "https://github.com/kulkarnishreyas385-creator/BEASTAI#readme",
    screenshots: [],
    placeholderNote:
      "Verified from GitHub repository BEASTAI. Screenshots and live demonstration URL can be added once deployed.",
    caseStudy: {
      overview:
        "BEAST AI GovTech Assistant (BIS-AI) is a Sovereign Indian Standards Intelligence and Retrieval-Augmented Generation (RAG) compliance platform built for Smart India Hackathon 2026 (SIH 2026) to help users query Bureau of Indian Standards (BIS) codices, QCOs, and statutory clauses with grounded citations.",
      problemStatement:
        "Navigating technical Indian Standards (IS) codices, Quality Control Orders (QCOs), and regulatory gazette notifications manually is time-consuming and prone to misinterpretation without clause-level traceability.",
      motivation:
        "Provide fast, bilingual (English/Hindi) regulatory query resolution backed strictly by indexed statutory documents and verifiable citations.",
      proposedSolution:
        "Built a modular FastAPI backend combining multilingual intent detection, semantic dense-vector RAG retrieval, statutory LLM synthesis with IS code/clause/page citations, a PDF/text clause ingestion pipeline, and an expert validation queue with SHA-256 sealing.",
      objectives: [
        "Support English, Hindi, and multilingual regulatory intent detection.",
        "Retrieve relevant BIS standard clauses via dense vector embeddings and cosine similarity.",
        "Return grounded answers with explicit IS Code, clause, page number, and SHA-256 stamp.",
        "Include an expert validation workflow, MSME concession guidance, and automated Pytest verification.",
      ],
      keyFeatures: [
        "Multilingual intent and language detection (EN / HI)",
        "Semantic RAG retrieval using dense vector embeddings and metadata filtering",
        "Grounded statutory synthesis with structured IS code, clause, and page citations",
        "Document ingestion and clause extraction pipeline for PDF and text sources",
        "Expert validation queue with SHA-256 digital seal",
        "MSME fee concession and in-house lab testing checklist module",
        "Interactive web client and OpenAPI / Swagger API documentation",
      ],
      architecture:
        "FastAPI REST API layered over SQLAlchemy 2.0 ORM (SQLite by default, compatible with PostgreSQL/MySQL), modular domain services (intent_service, rag_service, llm_service, ingestion_service, validation_service, msme_service), pre-seeded BIS codices (IS 16102, IS 456, IS 1786, IS 1417, IS 10500), and a web portal frontend.",
      userWorkflow: [
        "User submits a compliance or standard query via the web portal.",
        "Intent service detects language and regulatory category before querying the semantic RAG index.",
        "Grounded answer is returned with exact IS code, clause reference, page number, and validation seal.",
      ],
      implementationDetails: [
        "Implemented REST endpoints and Pydantic DTO schemas in FastAPI with interactive OpenAPI docs.",
        "Integrated vector embedding retrieval (Gemini text-embedding-004 with local normalized vectorizer fallback).",
        "Added end-to-end automated API tests under tests/test_api.py using Pytest.",
      ],
      learningOutcomes: [
        "Designing Retrieval-Augmented Generation (RAG) pipelines with citation grounding.",
        "Structuring FastAPI + SQLAlchemy backend services for AI-powered GovTech workflows.",
      ],
      futureImprovements: [
        "Expand indexed BIS standard coverage and live public deployment.",
        "Add UI screenshots and walkthrough documentation.",
      ],
    },
  },
  {
    id: "proj-wateroctane",
    slug: "wateroctane",
    title: "WaterOctane",
    shortDescription:
      "An Android water ordering and delivery application connecting customers with local water dealers and nearby water ATMs.",
    primaryCategory: "Android Development",
    categories: ["Android Development", "Software Development"],
    status: "Completed",
    source: "curated",
    featured: true,
    techStack: ["Java", "Android Studio", "XML", "Location Services"],
    screenshots: [],
    placeholderNote:
      "Screenshots, backend integration notes, and repository link can be added in src/data/projects.ts when available.",
    caseStudy: {
      overview:
        "WaterOctane is an Android mobile application designed to streamline drinking water ordering and delivery between households or businesses and local water dealers, while helping users locate nearby water ATMs.",
      problemStatement:
        "Local water jar and tanker ordering often relies on manual phone calls and lacks visibility into order tracking or nearby self-service water ATM stations.",
      motivation:
        "Create a clear, accessible mobile ordering experience that serves both everyday customers seeking reliable water access and local dealers managing incoming requests.",
      proposedSolution:
        "Built a two-sided Android application featuring separate Customer and Dealer modules, product ordering flows, order management, and location-aware nearby water ATM discovery.",
      objectives: [
        "Simplify recurring and on-demand water product ordering for customers.",
        "Give local water dealers an organized view to manage incoming orders.",
        "Help users find nearby water ATMs using location-based services.",
      ],
      keyFeatures: [
        "Customer and Dealer modules",
        "Water product browsing and ordering",
        "Structured order management workflow",
        "Nearby water ATM discovery functionality",
        "Location-based services integration",
      ],
      userWorkflow: [
        "Customers sign in, choose required water products, and submit orders or search for nearby water ATMs.",
        "Location services assist in surfacing nearby water ATM options.",
        "Dealers review and manage customer orders through the dedicated dealer module.",
      ],
      learningOutcomes: [
        "Multi-role mobile workflow design for logistics and local commerce.",
        "Integrating Android location-based services cleanly into user-facing utility features.",
      ],
      futureImprovements: [
        "Scheduled recurring delivery subscriptions and automated status alerts.",
        "Real-time delivery route visualization for dealers.",
      ],
    },
  },
  {
    id: "proj-curricular-gradepilot",
    slug: "gradepilot-curricular",
    title: "GradePilot (Curricular)",
    shortDescription:
      "A 100% client-side academic planning and dynamic programming target optimization web tool tailored for Computer Engineering curricula.",
    primaryCategory: "Web Development",
    categories: ["Web Development", "Software Development"],
    status: "Completed",
    source: "merged-github",
    githubRepoName: "Curricular",
    featured: true,
    techStack: [
      "HTML5",
      "CSS3",
      "ES6+ JavaScript",
      "Dynamic Programming",
      "localStorage",
    ],
    githubUrl: "https://github.com/kulkarnishreyas385-creator/Curricular",
    documentationUrl: "https://github.com/kulkarnishreyas385-creator/Curricular#readme",
    screenshots: [],
    placeholderNote:
      "Verified from GitHub repository Curricular. Live deployment URL and screenshots can be added when published.",
    caseStudy: {
      overview:
        "GradePilot (repository: Curricular) is a client-side, offline-ready academic planning web application built with pure HTML5, CSS3, and ES6+ JavaScript, featuring a dynamic programming target optimizer and scenario analysis engine.",
      problemStatement:
        "Students planning semester effort across credit-weighted theory and practical courses often lack transparent what-if tools that account for combined vs. separate grading components and feasibility constraints.",
      motivation:
        "Build a zero-backend, offline-capable web utility with deterministic optimization and exportable reports.",
      proposedSolution:
        "Implemented a client-side calculator and dynamic programming predictor supporting five planning strategies (Minimum Marks, Balanced, Easy Scoring, Weak Subject Compensation, Safe Target) alongside a feasibility engine and localStorage persistence.",
      keyFeatures: [
        "100% client-side & offline-ready web architecture with localStorage persistence",
        "Exact Dynamic Programming target predictor across five optimization strategies",
        "Target Feasibility Engine distinguishing achievable vs. infeasible targets",
        "Live What-If sliders and saved scenario comparisons",
        "Configurable combined vs. separate theory/practical grading rules",
        "Print/PDF report generation, CSV export, and validated JSON backup import/export",
      ],
      implementationDetails: [
        "Built with modular vanilla ES6+ JavaScript without external server dependencies.",
        "Includes automated Node/browser verification suites (calculator.test.js, predictor.test.js, validation.test.js).",
      ],
      learningOutcomes: [
        "Applying dynamic programming optimization algorithms in client-side JavaScript.",
        "Designing verifiable, offline-first web utilities with automated unit testing.",
      ],
    },
  },
  {
    id: "proj-eventpro",
    slug: "eventpro",
    title: "EventPro",
    shortDescription:
      "A clean, responsive event service website crafted with core web technologies to present event offerings and client inquiries.",
    primaryCategory: "Web Development",
    categories: ["Web Development"],
    status: "Completed",
    source: "curated",
    techStack: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    screenshots: [],
    placeholderNote:
      "Screenshots, repository link, and live demo link can be added in src/data/projects.ts when published.",
    caseStudy: {
      overview:
        "EventPro is a web application focused on presenting event services through a clear, structured, and responsive web interface.",
      motivation:
        "Practicing structured layout hierarchy, responsive web design, and service-oriented presentation for event businesses.",
      keyFeatures: [
        "Responsive web layout across desktop and mobile viewports",
        "Organized event service presentation sections",
        "Clean visual hierarchy and interactive frontend elements",
      ],
      learningOutcomes: [
        "Applying semantic HTML, CSS styling systems, and interactive JavaScript to service-domain websites.",
      ],
    },
  },
  {
    id: "proj-gharchi-chav",
    slug: "gharchi-chav",
    title: "Gharchi Chav",
    shortDescription:
      "A web application centered on home food services, emphasizing approachable navigation, service clarity, and responsive layout.",
    primaryCategory: "Web Development",
    categories: ["Web Development"],
    status: "Completed",
    source: "curated",
    techStack: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    screenshots: [],
    placeholderNote:
      "Screenshots, repository link, and live demo link can be added in src/data/projects.ts when published.",
    caseStudy: {
      overview:
        "Gharchi Chav is a website focused on home food services, designed to highlight homemade meal offerings clearly and make exploring menu and service details straightforward.",
      motivation:
        "Creating a warm, accessible digital presence tailored to local home-cooked food services.",
      keyFeatures: [
        "Service-focused home food presentation",
        "Responsive design adapted for mobile and desktop browsing",
        "Structured content layout for offerings and inquiries",
      ],
      learningOutcomes: [
        "Translating domain-specific branding into intuitive web layouts and readable typography.",
      ],
    },
  },
  {
    id: "proj-cafe-website",
    slug: "cafe-website",
    title: "Cafe Website",
    shortDescription:
      "A frontend web project showcasing cafe branding, visual layout composition, and responsive user interface design.",
    primaryCategory: "Web Development",
    categories: ["Web Development"],
    status: "Completed",
    source: "curated",
    techStack: ["HTML", "CSS", "JavaScript", "UI Design"],
    screenshots: [],
    placeholderNote:
      "Screenshots, repository link, and live demo link can be added in src/data/projects.ts when published.",
    caseStudy: {
      overview:
        "A cafe website built to demonstrate frontend web development fundamentals, deliberate spacing, menu presentation, and responsive user interface design.",
      motivation:
        "Refining visual composition, typography pairing, and interactive frontend layout skills in a real-world hospitality theme.",
      keyFeatures: [
        "Editorial-inspired cafe visual layout",
        "Responsive navigation and multi-device compatibility",
        "Structured menu and ambiance sections",
      ],
      learningOutcomes: [
        "Strengthening CSS layout craftsmanship, responsive breakpoints, and UI polish.",
      ],
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsData.find((project) => project.slug === slug);
}
