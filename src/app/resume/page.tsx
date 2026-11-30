import type { Metadata } from "next";
import { ResumeViewerClient } from "@/components/sections/ResumeViewerClient";
import { profileData } from "@/data";
import { publicAssetExists } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Resume",
  description: `View and download the resume of ${profileData.fullName}, ${profileData.heroRole}.`,
  alternates: {
    canonical: "/resume",
  },
};

export default function ResumePage() {
  const hasResume = publicAssetExists(profileData.resume.pdfPath);

  return (
    <ResumeViewerClient
      hasResume={hasResume}
      pdfPath={profileData.resume.pdfPath}
      fileName={profileData.resume.fileName}
      fullName={profileData.fullName}
    />
  );
}
