import type { CertificationItem } from "@/types/portfolio";

/**
 * Add verified certifications only.
 * Place certificate images in public/images/certificates/ and PDFs in public/documents/
 * when available, then populate entries below.
 *
 * Example:
 * {
 *   id: "cert-example",
 *   name: "Verified Certificate Name",
 *   issuer: "Issuing Organization",
 *   issueDate: "Month Year",
 *   credentialId: "ID-12345",
 *   verificationUrl: "https://...",
 *   certificateImage: "/images/certificates/example.png",
 *   certificatePdf: "/documents/example.pdf",
 *   skills: ["Skill 1", "Skill 2"],
 * }
 */
export const certificationsData: CertificationItem[] = [];
