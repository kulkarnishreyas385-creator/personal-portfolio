export type DomainReadiness =
  | "Practical Experience"
  | "Foundational Knowledge"
  | "Currently Exploring"
  | "Currently Learning";

export interface ProfileData {
  fullName: string;
  monogram: string;
  location: string;
  heroRole: string;
  heroTagline: string;
  fullHeadline: string;
  animatedInterests: string[];
  shortIntro: string;
  aboutParagraphs: string[];
  aboutPillars: {
    title: string;
    description: string;
    icon: string;
  }[];
  highlights: {
    title: string;
    subtitle: string;
    description: string;
    icon: string;
  }[];
  photo: {
    src: string;
    alt: string;
  };
  resume: {
    pdfPath: string;
    fileName: string;
    lastUpdatedLabel?: string;
  };
  availabilityNote: string;
}

export interface TechnicalDomain {
  id: string;
  order: number;
  title: string;
  status: DomainReadiness;
  summary: string;
  icon: string;
  topics: string[];
}

export type SkillCategoryId =
  | "programming-languages"
  | "web-technologies"
  | "android-development"
  | "databases"
  | "development-tools"
  | "version-control"
  | "emerging-technologies"
  | "cloud-devops"
  | "cybersecurity-networking";

export interface SkillItem {
  name: string;
  readiness: DomainReadiness;
  note?: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  description: string;
  icon: string;
  items: SkillItem[];
}

export interface ProfessionalStrength {
  id: string;
  title: string;
  description: string;
  icon: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  status: "Completed" | "Ongoing";
  type: string;
  location?: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  certificatePath?: string;
  certificateLabel?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  status: "Currently Pursuing" | "Completed";
  focusAreas: string[];
  description: string;
}

export type ProjectCategory =
  | "All Projects"
  | "Software Development"
  | "Web Development"
  | "Android Development"
  | "Cybersecurity"
  | "Networking"
  | "Cloud Computing"
  | "DevOps"
  | "Artificial Intelligence"
  | "AI Agents"
  | "Data Science"
  | "Research";

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
  kind?: "mobile" | "desktop" | "diagram";
}

export interface ProjectCaseStudy {
  overview: string;
  problemStatement?: string;
  motivation?: string;
  proposedSolution?: string;
  objectives?: string[];
  keyFeatures: string[];
  architecture?: string;
  userWorkflow?: string[];
  implementationDetails?: string[];
  challenges?: string[];
  learningOutcomes?: string[];
  futureImprovements?: string[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  primaryCategory: Exclude<ProjectCategory, "All Projects">;
  categories: Exclude<ProjectCategory, "All Projects">[];
  status: "Completed" | "In Development" | "Hackathon Project" | "Academic Project";
  source: "curated" | "merged-github" | "merged-linkedin";
  githubRepoName?: string;
  featured?: boolean;
  techStack: string[];
  thumbnail?: string;
  screenshots: ProjectScreenshot[];
  videoUrl?: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  linkedInUrl?: string;
  documentationUrl?: string;
  relatedPublicationId?: string;
  caseStudy: ProjectCaseStudy;
  placeholderNote?: string;
}

export interface PublicationItem {
  id: string;
  title?: string;
  titlePlaceholder: string;
  relatedProjectSlug?: string;
  relatedProjectName?: string;
  journal: string;
  journalShort: string;
  volume: string;
  issue: string;
  publicationMonth: string;
  authors: string[];
  abstract?: string;
  doi?: string;
  publicationUrl?: string;
  pdfPath?: string;
  keywords: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  issuerLogo?: string;
  issueDate: string;
  credentialId?: string;
  verificationUrl?: string;
  certificateImage?: string;
  certificatePdf?: string;
  skills?: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  category:
    | "Hackathon"
    | "Workshop"
    | "Community Event"
    | "Industry Interaction"
    | "Research"
    | "Competition"
    | "Networking";
  date?: string;
  eventName: string;
  description: string;
  image?: string;
  certificateUrl?: string;
  externalUrl?: string;
}

export interface SocialsConfig {
  linkedin: {
    url: string;
    label: string;
  };
  github: {
    username: string;
    url: string;
    featuredRepos: string[];
    excludedRepos: string[];
  };
  email: {
    address: string;
    subjectDefault: string;
  };
  contactForm: {
    endpoint: string;
  };
  location: string;
  siteUrl: string;
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  date: string;
  readingTime: string;
  category: string;
  excerpt: string;
  coverImage?: string;
  references?: { label: string; url: string }[];
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}

export interface GitHubProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  location: string | null;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  homepage: string | null;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics?: string[];
  fork: boolean;
  size?: number;
}

export type EventFilterCategory =
  | "All Activities"
  | "Industry Events"
  | "Technical Workshops"
  | "Hackathons"
  | "AI and Emerging Technologies"
  | "Developer Communities"
  | "Professional Networking"
  | "Research and Innovation"
  | "Achievements";

export type ProfessionalJourneyCategory =
  | "Industry and Internship Experience"
  | "Industry Exposure"
  | "Technical Events and Workshops"
  | "Hackathons and Competitions"
  | "Professional Networking"
  | "Community Engagement"
  | "Research and Innovation"
  | "Continuous Learning";

export interface EventPhoto {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProfessionalEventItem {
  slug: string;
  name: string;
  organizer: string;
  date: string;
  sortDate: string;
  location: string;
  participationType:
    | "Attendee"
    | "Workshop Participant"
    | "Hackathon Participant"
    | "Community Member"
    | "Presenter";
  journeyCategory: ProfessionalJourneyCategory;
  filterCategories: Exclude<EventFilterCategory, "All Activities">[];
  photos: EventPhoto[];
  description: string;
  keyLearningOutcomes: string[];
  technologiesExplored: string[];
  industryExposure?: string;
  networkingExperience?: string;
  linkedInPostUrl?: string;
  eventWebsiteUrl?: string;
  certificatePath?: string;
  detail: {
    overview: string;
    purposeOfAttending?: string;
    personalExperience?: string;
    sessionsAttended?: string[];
    practicalActivities?: string[];
    keyTakeaways?: string[];
    skillsDeveloped?: string[];
    professionalInteractions?: string[];
    personalReflections?: string;
  };
}

export type LinkedInActivityCategory =
  | "Events & Workshops"
  | "Project Announcements"
  | "Technical Learning"
  | "Professional Achievements"
  | "Research Publications"
  | "Hackathons"
  | "Community Engagement"
  | "Technology Insights";

export interface LinkedInPostItem {
  id: string;
  title: string;
  publicationDate: string;
  sortDate: string;
  category: LinkedInActivityCategory;
  shortDescription: string;
  postUrl: string;
  embedUrl?: string;
  image?: string;
  imageAlt?: string;
  relatedEventSlug?: string;
}

export type TimelineCategory =
  | "All"
  | "Industry Internship"
  | "Education"
  | "Research Publication"
  | "Projects"
  | "Workshops & Events"
  | "Hackathons"
  | "Achievements";

export interface TimelineEntry {
  id: string;
  title: string;
  subtitle: string;
  dateLabel: string;
  sortDate: string;
  category: Exclude<TimelineCategory, "All">;
  journeyCategory: ProfessionalJourneyCategory;
  badgeText: string;
  description: string;
  href?: string;
  externalUrl?: string;
  tags?: string[];
}
