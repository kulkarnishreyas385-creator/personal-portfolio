import { profileData, socialsData } from "@/data";

export function buildPersonJsonLd() {
  const sameAs = [socialsData.linkedin.url, socialsData.github.url].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profileData.fullName,
    url: socialsData.siteUrl,
    description: profileData.fullHeadline,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    knowsAbout: [
      "Software Development",
      "Java",
      "Android Application Development",
      "Web Development",
      "Cybersecurity",
      "Computer Networking",
      "Cloud Computing",
      "DevOps",
      "Artificial Intelligence",
      "Machine Learning",
      "AI Agents",
      "Data Science",
    ],
    sameAs,
  };
}
