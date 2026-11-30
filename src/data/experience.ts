import type { ExperienceItem } from "@/types/portfolio";

export const experienceData: ExperienceItem[] = [
  {
    id: "igap-java-intern",
    company: "IGAP Technology Pvt. Ltd.",
    role: "Java Developer Intern",
    duration: "3 Months",
    status: "Completed",
    type: "Previous Industry Experience • Internship",
    summary:
      "Completed a three-month Java Developer Internship focused on Android application development, gaining hands-on experience in Java programming, XML UI implementation, API integration, and structured testing and debugging.",
    highlights: [
      "Developed Android application modules using Java and XML-based user interfaces in Android Studio.",
      "Integrated Firebase services and REST APIs while managing Android application lifecycle states.",
      "Performed systematic testing and debugging to improve application stability and screen responsiveness.",
      "Followed collaborative software development workflows and maintainable object-oriented coding practices.",
    ],
    technologies: [
      "Java",
      "Android Studio",
      "XML",
      "Firebase",
      "REST APIs",
      "Application Lifecycle",
      "Testing & Debugging",
    ],
    // Provide the certificate file path under public/images/certificates/ or public/documents/certificates/ when available.
    certificatePath: "",
    certificateLabel: "Internship Certificate",
  },
];
