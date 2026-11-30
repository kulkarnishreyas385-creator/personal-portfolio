import type { SocialsConfig } from "@/types/portfolio";

const githubUsername =
  process.env.NEXT_PUBLIC_GITHUB_USERNAME?.trim() || "kulkarnishreyas385-creator";
const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ?? "";
const formEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT?.trim() ?? "";
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://shreyaskulkarni.vercel.app";

export const socialsData: SocialsConfig = {
  linkedin: {
    url: "https://www.linkedin.com/in/shreyas-kulkarni-6b3008294/",
    label: "LinkedIn",
  },
  github: {
    username: githubUsername,
    url: githubUsername ? `https://github.com/${githubUsername}` : "",
    featuredRepos: ["BEASTAI", "Curricular", "dsu"],
    excludedRepos: ["xyz", "kulkarnishreyas385-creator"],
  },
  email: {
    address: contactEmail,
    subjectDefault: "Connecting via Portfolio — Opportunity / Collaboration",
  },
  contactForm: {
    endpoint: formEndpoint,
  },
  location: "Pune, Maharashtra, India",
  siteUrl,
};
