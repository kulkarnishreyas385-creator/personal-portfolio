"use client";

import {
  ArrowRight,
  Download,
  FileText,
  Mail,
  MapPin,
  Sparkles,
  User,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { profileData, socialsData } from "@/data";
import { isSafeHttpUrl, isValidEmail } from "@/lib/cn";

interface HeroSectionProps {
  profilePhotoSrc: string | null;
  hasResume: boolean;
}

export function HeroSection({ profilePhotoSrc, hasResume }: HeroSectionProps) {
  const [interestIndex, setInterestIndex] = useState(0);

  useEffect(() => {
    const interests = profileData.animatedInterests;
    if (interests.length <= 1) return;

    const timer = window.setInterval(() => {
      setInterestIndex((prev) => (prev + 1) % interests.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, []);

  const currentInterest =
    profileData.animatedInterests[interestIndex] ?? profileData.heroRole;
  const hasEmail = isValidEmail(socialsData.email.address);
  const hasGithub = isSafeHttpUrl(socialsData.github.url);

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-[0.04] dark:opacity-[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-sky-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-1/5 h-96 w-96 rounded-full bg-violet-500/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="surface-card inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium">
                <MapPin className="text-accent-primary h-3.5 w-3.5" aria-hidden="true" />
                <span className="text-text-secondary">{profileData.location}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Open to Internships &amp; Collaborations
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="space-y-3"
            >
              <p className="font-mono-label text-accent-primary text-sm font-medium tracking-wide">
                Hello, I&apos;m
              </p>
              <h1 className="font-heading text-text-main text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                {profileData.fullName}
              </h1>
              <p className="font-heading text-text-main/90 text-xl font-semibold sm:text-2xl">
                {profileData.heroRole}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="surface-card inline-flex min-h-[44px] flex-wrap items-center gap-2.5 rounded-2xl px-4 py-2"
            >
              <Sparkles
                className="text-accent-secondary h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span className="text-text-secondary text-xs font-medium sm:text-sm">
                Exploring &amp; Building in
              </span>
              <span className="relative inline-flex min-w-[210px] items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentInterest}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="gradient-text font-heading text-sm font-bold sm:text-base"
                  >
                    {currentInterest}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="space-y-3"
            >
              <p className="font-heading text-text-main text-base font-medium sm:text-lg">
                {profileData.heroTagline}
              </p>
              <p className="text-text-secondary max-w-2xl text-base leading-relaxed">
                {profileData.shortIntro}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <Link
                href="#projects"
                className="from-accent-primary to-accent-secondary inline-flex h-11 items-center gap-2 rounded-xl bg-gradient-to-r px-5 text-sm font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/resume"
                className="surface-card text-text-main hover:border-accent-primary hover:text-accent-primary inline-flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-semibold"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>View Resume</span>
              </Link>

              {hasResume ? (
                <a
                  href={profileData.resume.pdfPath}
                  download={profileData.resume.fileName}
                  className="surface-card text-text-main hover:border-accent-primary hover:text-accent-primary inline-flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-semibold"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  title="Upload your resume PDF to public/documents/Shreyas_Kulkarni_Resume.pdf to enable direct download."
                  className="surface-card text-text-secondary inline-flex h-11 cursor-not-allowed items-center gap-2 rounded-xl px-4 text-sm font-medium opacity-60"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
              )}

              <Link
                href="#contact"
                className="text-accent-primary hover:bg-accent-primary/10 inline-flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-semibold transition-colors"
              >
                <span>Let&apos;s Connect</span>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <span className="font-mono-label text-text-secondary text-xs uppercase">
                Connect:
              </span>

              <a
                href={socialsData.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card text-text-secondary hover:border-accent-primary hover:text-accent-primary inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium"
              >
                <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                <span>Connect on LinkedIn</span>
              </a>

              {hasGithub ? (
                <a
                  href={socialsData.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card text-text-secondary hover:border-accent-primary hover:text-accent-primary inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium"
                >
                  <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              ) : (
                <Link
                  href="#github"
                  className="surface-card text-text-secondary hover:border-accent-primary hover:text-accent-primary inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium"
                >
                  <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </Link>
              )}

              {hasEmail ? (
                <a
                  href={`mailto:${socialsData.email.address}`}
                  className="surface-card text-text-secondary hover:border-accent-primary hover:text-accent-primary inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email</span>
                </a>
              ) : (
                <Link
                  href="#contact"
                  className="surface-card text-text-secondary hover:border-accent-primary hover:text-accent-primary inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email</span>
                </Link>
              )}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[400px]">
              <div
                aria-hidden="true"
                className="from-accent-primary/25 to-accent-secondary/25 absolute -inset-4 rounded-[2rem] bg-gradient-to-tr blur-2xl"
              />
              <div className="gradient-border-ring relative rounded-[1.75rem] p-[2.5px] shadow-2xl">
                <div className="bg-bg-card relative aspect-[4/5] w-full overflow-hidden rounded-[1.65rem]">
                  {profilePhotoSrc ? (
                    <>
                      <Image
                        src={profilePhotoSrc}
                        alt={profileData.photo.alt}
                        fill
                        priority
                        quality={92}
                        sizes="(max-width: 640px) 320px, (max-width: 1024px) 380px, 400px"
                        className="object-cover object-[50%_22%]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#080F1E]/35 via-transparent to-transparent"
                      />
                    </>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-between p-8 text-center">
                      <div className="flex w-full items-center justify-between">
                        <span className="font-mono-label text-accent-primary text-xs">
                          PROFILE PHOTO
                        </span>
                        <span className="border-border-subtle text-text-secondary rounded-full border px-2.5 py-0.5 text-[11px]">
                          Placeholder
                        </span>
                      </div>

                      <div className="my-auto flex flex-col items-center gap-4">
                        <div className="from-accent-primary/15 to-accent-secondary/15 border-border-subtle flex h-28 w-28 items-center justify-center rounded-3xl border bg-gradient-to-br shadow-inner">
                          <User
                            className="text-accent-primary h-12 w-12"
                            aria-hidden="true"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <p className="font-heading text-text-main text-lg font-bold">
                            {profileData.fullName}
                          </p>
                          <p className="text-text-secondary text-xs leading-relaxed">
                            Add your professional portrait at{" "}
                            <code className="font-mono-label text-accent-primary">
                              public/images/profile/profile.jpg
                            </code>{" "}
                            (PNG/WebP also supported)
                          </p>
                        </div>
                      </div>

                      <div className="border-border-subtle w-full rounded-xl border px-3 py-2 text-left">
                        <p className="font-mono-label text-text-secondary text-[11px]">
                          Former Java Developer Intern (IGAP) &bull; B.Tech Computer
                          Engineering
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.36 }}
          className="surface-card mt-12 rounded-2xl px-5 py-4"
        >
          <p className="font-mono-label text-text-secondary text-center text-xs leading-relaxed sm:text-sm">
            {profileData.fullHeadline}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
