"use client";

import { ArrowUp, Mail, MapPin } from "lucide-react";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { profileData, socialsData } from "@/data";
import { isValidEmail } from "@/lib/cn";

const emptySubscribe = () => () => {};
const getClientYear = () => new Date().getFullYear();
const getServerYear = () => 2026;

const quickLinks = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Exposure", href: "/#industry-exposure" },
  { label: "Updates", href: "/#updates" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Timeline", href: "/#timeline" },
  { label: "Projects", href: "/#projects" },
  { label: "Research", href: "/#research" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/#contact" },
];

export function Footer() {
  const year = useSyncExternalStore(emptySubscribe, getClientYear, getServerYear);

  const hasEmail = isValidEmail(socialsData.email.address);

  return (
    <footer className="border-border-subtle bg-bg-secondary/60 border-t">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3 md:items-start">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="from-accent-primary to-accent-secondary inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-sm font-bold text-white shadow-sm">
                {profileData.monogram}
              </span>
              <div>
                <p className="font-heading text-text-main text-base font-bold">
                  {profileData.fullName}
                </p>
                <p className="text-text-secondary text-xs">{profileData.heroRole}</p>
              </div>
            </div>
            <p className="text-text-secondary flex items-center gap-1.5 text-sm">
              <MapPin
                className="text-accent-primary h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>{profileData.location}</span>
            </p>
          </div>

          <div>
            <h3 className="font-mono-label text-text-main mb-3 text-xs font-semibold tracking-wider uppercase">
              Quick Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-secondary hover:text-accent-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 md:justify-self-end">
            <h3 className="font-mono-label text-text-main text-xs font-semibold tracking-wider uppercase">
              Connect
            </h3>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={socialsData.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="surface-card text-text-secondary hover:border-accent-primary hover:text-accent-primary inline-flex h-10 w-10 items-center justify-center rounded-xl"
              >
                <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
              </a>

              {socialsData.github.url ? (
                <a
                  href={socialsData.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="surface-card text-text-secondary hover:border-accent-primary hover:text-accent-primary inline-flex h-10 w-10 items-center justify-center rounded-xl"
                >
                  <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href="/#github"
                  aria-label="GitHub integration section"
                  className="surface-card text-text-secondary hover:border-accent-primary hover:text-accent-primary inline-flex h-10 w-10 items-center justify-center rounded-xl"
                >
                  <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}

              {hasEmail ? (
                <a
                  href={`mailto:${socialsData.email.address}`}
                  aria-label="Send email"
                  className="surface-card text-text-secondary hover:border-accent-primary hover:text-accent-primary inline-flex h-10 w-10 items-center justify-center rounded-xl"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href="/#contact"
                  aria-label="Contact section"
                  className="surface-card text-text-secondary hover:border-accent-primary hover:text-accent-primary inline-flex h-10 w-10 items-center justify-center rounded-xl"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}

              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="surface-card text-text-secondary hover:border-accent-primary hover:text-accent-primary inline-flex h-10 items-center gap-1.5 rounded-xl px-3 text-xs font-medium"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Top</span>
              </button>
            </div>
          </div>
        </div>

        <div className="border-border-subtle text-text-secondary mt-10 flex flex-col items-start justify-between gap-2 border-t pt-6 text-xs sm:flex-row sm:items-center">
          <p>
            &copy; {year} {profileData.fullName}. Built with clarity and continuous
            learning.
          </p>
          <p className="font-mono-label">Next.js &bull; TypeScript &bull; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
