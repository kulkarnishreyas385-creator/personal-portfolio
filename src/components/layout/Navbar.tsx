"use client";

import { FileText, Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { LinkedInIcon } from "@/components/ui/BrandIcons";
import { profileData, socialsData } from "@/data";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/cn";

const navItems = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "about", label: "About", href: "/#about" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "industry-exposure", label: "Exposure", href: "/#industry-exposure" },
  { id: "timeline", label: "Timeline", href: "/#timeline" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "research", label: "Research", href: "/#research" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const sectionIds = useMemo(() => navItems.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);
  const { theme, toggleTheme } = useTheme();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenForPath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="surface-glass sticky top-0 z-40 border-b">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <Link
          href="/#home"
          className="group flex items-center gap-2.5 rounded-lg py-1 pr-2"
          aria-label={`${profileData.fullName} — Home`}
        >
          <span className="from-accent-primary to-accent-secondary inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br text-sm font-bold tracking-tight text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            {profileData.monogram}
          </span>
          <span className="hidden flex-col sm:flex">
            <span className="font-heading text-text-main text-sm leading-tight font-bold">
              Shreyas Kulkarni
            </span>
            <span className="font-mono-label text-text-secondary text-[11px] leading-tight">
              Computer Engineering
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive =
              (isHome && activeSection === item.id) ||
              (!isHome && item.id === "projects" && pathname.startsWith("/projects")) ||
              (!isHome &&
                item.id === "industry-exposure" &&
                pathname.startsWith("/events"));

            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-accent-primary/12 text-accent-primary"
                      : "text-text-secondary hover:bg-bg-secondary hover:text-text-main"
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={socialsData.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Connect on LinkedIn"
            title="Connect on LinkedIn"
            className="border-border-subtle bg-bg-card text-text-main hover:border-accent-primary hover:text-accent-primary inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-colors"
          >
            <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="border-border-subtle bg-bg-card text-text-main hover:border-accent-primary hover:text-accent-primary inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-colors"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <Link
            href="/resume"
            className={cn(
              "from-accent-primary to-accent-secondary inline-flex h-9 items-center gap-1.5 rounded-xl bg-gradient-to-r px-3.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95",
              pathname === "/resume" && "ring-accent-primary/40 ring-2"
            )}
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>Resume</span>
          </Link>

          <button
            type="button"
            onClick={() => setOpenForPath(mobileOpen ? null : pathname)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="border-border-subtle bg-bg-card text-text-main hover:border-accent-primary inline-flex h-9 w-9 items-center justify-center rounded-xl border lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {mobileOpen ? (
        <div
          id="mobile-navigation-menu"
          className="border-border-subtle bg-bg-main/95 border-t px-4 py-4 backdrop-blur-xl lg:hidden"
        >
          <ul className="grid gap-1">
            {navItems.map((item) => {
              const isActive = isHome && activeSection === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => setOpenForPath(null)}
                    className={cn(
                      "block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-accent-primary/12 text-accent-primary"
                        : "text-text-secondary hover:bg-bg-secondary hover:text-text-main"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
