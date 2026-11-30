import { AboutSection } from "@/components/sections/AboutSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { DomainsSection } from "@/components/sections/DomainsSection";
import { EducationSection } from "@/components/sections/EducationSection";
import {
  EventGallerySection,
  type GalleryPhotoEntry,
} from "@/components/sections/EventGallerySection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { GitHubSection } from "@/components/sections/GitHubSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { HighlightsSection } from "@/components/sections/HighlightsSection";
import { IndustryExposureSection } from "@/components/sections/IndustryExposureSection";
import { LinkedInUpdatesSection } from "@/components/sections/LinkedInUpdatesSection";
import { ProfessionalTimelineSection } from "@/components/sections/ProfessionalTimelineSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { StrengthsSection } from "@/components/sections/StrengthsSection";
import {
  achievementsData,
  certificationsData,
  eventsData,
  experienceData,
  linkedInPostsData,
  profileData,
  projectsData,
  publicationsData,
} from "@/data";
import { publicAssetExists, resolveProfilePhotoPath } from "@/lib/assets";
import { getAllBlogPosts } from "@/lib/blog";

export default function HomePage() {
  const profilePhotoSrc = resolveProfilePhotoPath(profileData.photo.src);
  const hasResume = publicAssetExists(profileData.resume.pdfPath);

  const availableCertificates: Record<string, boolean> = {};
  for (const exp of experienceData) {
    availableCertificates[exp.id] = publicAssetExists(exp.certificatePath);
  }

  const availableThumbnails: Record<string, boolean> = {};
  for (const project of projectsData) {
    availableThumbnails[project.slug] = publicAssetExists(project.thumbnail);
  }

  const availablePdfs: Record<string, boolean> = {};
  for (const pub of publicationsData) {
    availablePdfs[pub.id] = publicAssetExists(pub.pdfPath);
  }

  const availableCertAssets: Record<string, { image: boolean; pdf: boolean }> = {};
  for (const cert of certificationsData) {
    availableCertAssets[cert.id] = {
      image: publicAssetExists(cert.certificateImage),
      pdf: publicAssetExists(cert.certificatePdf),
    };
  }

  const availableAchievementImages: Record<string, boolean> = {};
  for (const achievement of achievementsData) {
    availableAchievementImages[achievement.id] = publicAssetExists(achievement.image);
  }

  const availableEventPhotos: Record<string, boolean> = {};
  const availableEventCertificates: Record<string, boolean> = {};
  const galleryPhotos: GalleryPhotoEntry[] = [];

  for (const event of eventsData) {
    availableEventCertificates[event.slug] = publicAssetExists(event.certificatePath);
    event.photos.forEach((photo, idx) => {
      const exists = publicAssetExists(photo.src);
      availableEventPhotos[photo.src] = exists;
      if (exists) {
        galleryPhotos.push({
          id: `${event.slug}-photo-${idx}`,
          src: photo.src,
          alt: photo.alt,
          caption: photo.caption ?? "",
          eventName: event.name,
          date: event.date,
          location: event.location,
        });
      }
    });
  }

  const availablePostImages: Record<string, boolean> = {};
  for (const post of linkedInPostsData) {
    availablePostImages[post.id] = publicAssetExists(post.image);
  }

  const blogPosts = getAllBlogPosts();

  return (
    <>
      <HeroSection profilePhotoSrc={profilePhotoSrc} hasResume={hasResume} />
      <HighlightsSection />
      <AboutSection profilePhotoSrc={profilePhotoSrc} />
      <DomainsSection />
      <SkillsSection />
      <StrengthsSection />
      <ExperienceSection availableCertificates={availableCertificates} />
      <EducationSection />
      <IndustryExposureSection
        availableEventPhotos={availableEventPhotos}
        availableEventCertificates={availableEventCertificates}
      />
      <LinkedInUpdatesSection availablePostImages={availablePostImages} />
      <EventGallerySection photos={galleryPhotos} />
      <ProfessionalTimelineSection />
      <ProjectsSection availableThumbnails={availableThumbnails} />
      <ResearchSection availablePdfs={availablePdfs} />
      <CertificationsSection availableCertAssets={availableCertAssets} />
      <AchievementsSection availableImages={availableAchievementImages} />
      <GitHubSection />
      <BlogSection posts={blogPosts} />
      <ContactSection hasResume={hasResume} />
    </>
  );
}
