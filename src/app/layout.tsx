import type { Metadata } from "next";
import { MotionConfig } from "motion/react";
import localFont from "next/font/local";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { BackToTop } from "@/components/ui/BackToTop";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { profileData, socialsData } from "@/data";
import { buildPersonJsonLd } from "@/lib/seo";
import "./globals.css";

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: "../../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "../../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-jetbrains-mono",
  weight: "100 800",
  display: "swap",
});

const siteUrl = socialsData.siteUrl.replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profileData.fullName} | ${profileData.heroRole}`,
    template: `%s | ${profileData.fullName}`,
  },
  description: profileData.fullHeadline,
  keywords: [
    "Shreyas Prashant Kulkarni",
    "Shreyas Kulkarni Portfolio",
    "Computer Engineering Student Pune",
    "Java Developer Intern",
    "Android Developer",
    "Web Development",
    "Cybersecurity",
    "Cloud Computing",
    "DevOps",
    "AI ML AI Agents",
    "Data Science",
  ],
  authors: [{ name: profileData.fullName }],
  creator: profileData.fullName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: `${profileData.fullName} — Portfolio`,
    title: `${profileData.fullName} | ${profileData.heroRole}`,
    description: profileData.fullHeadline,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profileData.fullName} | ${profileData.heroRole}`,
    description: profileData.heroTagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('sk-portfolio-theme');
    if (stored === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = buildPersonJsonLd();

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#main-content"
          className="bg-accent-primary sr-only z-50 rounded-lg px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <MotionConfig reducedMotion="user">
            <ScrollProgress />
            <Suspense
              fallback={
                <header className="surface-glass sticky top-0 z-40 h-16 border-b" />
              }
            >
              <Navbar />
            </Suspense>
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <BackToTop />
          </MotionConfig>
        </ThemeProvider>
      </body>
    </html>
  );
}
