# Shreyas Prashant Kulkarni — Personal Portfolio

A modern, multi-domain professional portfolio website built for **Shreyas Prashant Kulkarni** (B.Tech Computer Engineering Student, Pune, Maharashtra, India). Designed with a clean dark-first aesthetic, responsive Bento and timeline layouts, centralized editable data configuration, and zero fabricated content.

---

## Technology Stack

- **Framework:** Next.js 16 (App Router, Turbopack, Cache Components)
- **UI Library:** React 19 + TypeScript
- **Styling:** Tailwind CSS v4 (custom dark/light design tokens)
- **Animations:** Motion for React (`motion/react`) with full `prefers-reduced-motion` support
- **Icons:** Lucide React + custom SVG brand icons
- **Fonts:** Self-hosted Space Grotesk, Inter, and JetBrains Mono via `next/font/local`
- **Content & Blog:** Centralized TypeScript data files (`src/data/`) + Markdown/MDX support via `gray-matter` (`content/blog/`)
- **Quality Tooling:** ESLint (`eslint-config-next`), TypeScript (`tsc --noEmit`), Prettier (`prettier-plugin-tailwindcss`)

---

## Key Features

- **Dark & Light Theme:** Dark mode by default (`#080F1E` canvas, `#38BDF8` sky & `#8B5CF6` violet accents) with persistent light mode toggle (`#F8FAFC` canvas) and zero flash on reload.
- **Sticky Glass Navigation:** Active-section highlighting, smooth scrolling, keyboard navigation (`Escape` closes mobile drawer), skip-to-content link, and accessible mobile menu.
- **Multi-Domain Identity:** Editable headlines, animated interest rotator, and 10 reorderable technical domain cards distinguishing *Practical Experience*, *Foundational Knowledge*, *Currently Learning*, and *Currently Exploring*.
- **Interactive Skills & Strengths:** 9 categorized skill sections with honest readiness labels (no arbitrary progress bars) and a dedicated strengths section emphasizing communication and presentation skills.
- **Experience & Education Timelines:** IGAP Technology Pvt. Ltd. (Java Developer Intern — 3 Months, marked Completed) with optional certificate preview modal, plus B.Tech and Diploma education entries without marks or CGPA.
- **Industry Exposure & Detailed Event Pages:** Reverse-chronological showcase (`/#industry-exposure`) with category filters, LinkedIn post buttons, certificates, and individual `/events/[slug]` experience pages.
- **Latest LinkedIn Activities & Photo Gallery:** Curated LinkedIn post cards (`/#updates`, supporting official embeds or direct links without fabricated engagement counts) and a responsive masonry photo gallery (`/#gallery`) with fullscreen carousel, keyboard, and touch navigation.
- **Interactive Chronological Timeline:** Unified filterable timeline (`/#timeline`) distinguishing completed internship experience from academic milestones, research, projects, and confirmed event participation.
- **Project Showcase & Case Studies:** 12-category filter bar (with empty-state handling) and dedicated `/projects/[slug]` case study routes with interactive screenshot lightbox galleries for **Eventmet**, **BIS AI (BEAST AI)**, **WaterOctane**, **GradePilot (Curricular)**, **EventPro**, **Gharchi Chav**, and **Cafe Website**.
- **Research Publication Showcase:** Dedicated IJARSCT (Volume 6, Issue 5, March 2026) publication card linked to Eventmet with configurable title, authors, abstract, DOI, URL, and PDF download.
- **Certifications & Achievements:** Verified gallery and modal preview scaffolding that displays placeholders until genuine credentials or confirmed events are added.
- **Live GitHub Integration (`kulkarnishreyas385-creator`):** `/api/github` route fetching public GitHub profile and repositories with search, language filters, sorting, live refresh, loading skeletons, caching, and rate-limit error handling while preserving manually curated case studies.
- **Resume Viewer (`/resume`):** Embedded PDF viewer, fullscreen toggle, direct open link, download, and print support—automatically showing a placeholder when the PDF has not been uploaded yet.
- **Future-Ready Blog (`content/blog/`):** Hidden until `.md`/`.mdx` articles are added; renders clean article routes at `/blog/[slug]`.
- **SEO & Accessibility:** Open Graph metadata, canonical URLs, `Person` JSON-LD structured data, dynamic `icon.tsx`, `robots.ts`, `sitemap.ts`, and WCAG-aligned focus states.

---

## Folder Structure

```text
├── content/
│   └── blog/                     # Future Markdown/MDX articles (.md / .mdx)
├── public/
│   ├── documents/
│   │   ├── certificates/         # Optional PDF participation/internship certificates
│   │   └── ...                   # Shreyas_Kulkarni_Resume.pdf & paper PDFs
│   └── images/
│       ├── activities/           # LinkedIn activity post images
│       ├── certificates/         # Optional internship/certification images
│       ├── events/               # Original event photographs
│       ├── profile/              # Place profile.jpg here
│       └── projects/             # Verified project screenshots
├── src/
│   ├── app/
│   │   ├── api/github/route.ts   # Public GitHub REST API proxy with caching
│   │   ├── blog/[slug]/page.tsx  # Markdown blog post route
│   │   ├── events/[slug]/page.tsx # Detailed event experience pages
│   │   ├── projects/[slug]/page.tsx # Detailed project case study pages
│   │   ├── resume/page.tsx       # Embedded resume viewer & download page
│   │   ├── globals.css           # Tailwind v4 theme tokens & utilities
│   │   ├── icon.tsx              # Dynamic SK monogram favicon
│   │   ├── layout.tsx            # Root layout, fonts, SEO, ThemeProvider
│   │   ├── not-found.tsx         # Branded 404 page
│   │   ├── page.tsx              # Main portfolio page
│   │   ├── robots.ts             # Robots directives
│   │   └── sitemap.ts            # Dynamic XML sitemap
│   ├── components/
│   │   ├── layout/               # Navbar, Footer, ThemeProvider
│   │   ├── sections/             # Hero, About, Domains, Skills, Projects, etc.
│   │   └── ui/                   # Reusable UI primitives (Reveal, Badges, Icons)
│   ├── data/                     # Centralized editable portfolio content
│   ├── hooks/                    # useTheme, useActiveSection
│   ├── lib/                      # Asset checks, GitHub client, blog loader, SEO
│   └── types/                    # TypeScript interfaces for portfolio data
├── .env.example                  # Optional environment variables template
├── .prettierrc                   # Prettier formatting rules
├── next.config.ts                # Next.js config + security headers
└── package.json
```

---

## Installation & Local Development

### Prerequisites

- Node.js 20+ (tested on Node `v24.14.1`)
- npm 10+ (tested on npm `11.11.0`)

### Setup

```bash
npm install
cp .env.example .env.local
```

### Local Development Commands

```bash
# Start local development server (http://localhost:3000)
npm run dev

# TypeScript type checking
npm run typecheck

# ESLint check
npm run lint

# Prettier check / format
npm run format:check
npm run format

# Production build & local production start
npm run build
npm run start
```

---

## Adding Your Personal Assets & Content

### 1. Replace Profile Photograph

Save your portrait photograph under `public/images/profile/` as one of:

```text
public/images/profile/profile.jpg   (or .jpeg / .png / .webp)
```

The hero and about sections automatically detect the file on disk and render it using `next/image` without modifying component code.

### 2. Replace Resume PDF

Save your public resume PDF as:

```text
public/documents/Shreyas_Kulkarni_Resume.pdf
```

Once placed, the **Download Resume** button in the hero section and the embedded PDF viewer, direct open, download, and print controls on `/resume` activate automatically.

### 3. Update Portfolio Content

All editable content lives under `src/data/`:

- `src/data/profile.ts` — Name, headlines, animated interests, About Me, highlights
- `src/data/domains.ts` — Technical domains, readiness labels, and display `order`
- `src/data/skills.ts` — Categorized skills and readiness tags
- `src/data/strengths.ts` — Professional strengths & featured communication cards
- `src/data/experience.ts` — Internship history & optional `certificatePath`
- `src/data/education.ts` — Academic qualifications (marks/CGPA intentionally omitted)
- `src/data/projects.ts` — Projects, categories, screenshots, repo/demo URLs, case studies
- `src/data/publications.ts` — IJARSCT publication title, authors, abstract, DOI, URL, PDF
- `src/data/certifications.ts` — Verified certifications and verification URLs
- `src/data/achievements.ts` — Confirmed hackathons, workshops, and events
- `src/data/events.ts` — Confirmed technical events, workshops, meetups, and detailed event narratives
- `src/data/linkedin-posts.ts` — Curated verified LinkedIn posts, dates, and post URLs
- `src/data/activities.ts` — Professional journey categories and unified chronological timeline builder
- `src/data/socials.ts` — LinkedIn, GitHub username, contact email, form endpoint

### 4. Publish Blog Articles (Optional)

Add `.md` or `.mdx` files under `content/blog/` with YAML frontmatter:

```markdown
---
title: "Article Title"
date: "2026-11-30"
category: "Software Development"
excerpt: "Short summary of the article."
---

Article body in Markdown...
```

The Blog section automatically appears on the homepage once at least one non-draft article exists.

---

## Environment Variables

Copy `.env.example` to `.env.local` and configure any optional public variables:

| Variable | Purpose | Required |
| --- | --- | --- |
| `NEXT_PUBLIC_GITHUB_USERNAME` | Enables live GitHub profile & repository showcase | Optional |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Enables direct `mailto:` links in hero, contact, and footer | Optional |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | Enables live contact form submission (e.g. Formspree) | Optional |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL for SEO, sitemap, and Open Graph | Recommended for prod |

Never place secret API keys or private credentials inside `NEXT_PUBLIC_*` variables.

---

## GitHub Setup & Vercel Deployment

### Push to GitHub

```bash
git add .
git commit -m "Build Shreyas Kulkarni multi-domain portfolio"
git remote add origin <your-github-repo-url>
git push -u origin main
```

### Deploy on Vercel

1. Sign in to [Vercel](https://vercel.com/) and click **Add New Project**.
2. Import your GitHub repository.
3. Keep the default **Next.js** framework preset (`npm run build`).
4. Add your optional environment variables (`NEXT_PUBLIC_GITHUB_USERNAME`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_FORMSPREE_ENDPOINT`, `NEXT_PUBLIC_SITE_URL`) in Project Settings → Environment Variables.
5. Click **Deploy**.

---

## Known Limitations & Pending Personal Assets

- **Personal Assets Pending:** Profile photograph (`public/images/profile/profile.jpg`), resume PDF (`public/documents/Shreyas_Kulkarni_Resume.pdf`), project screenshots, and internship/certification files are intentionally left as placeholders until provided.
- **External Links Pending:** GitHub username, contact email, project repository/demo URLs, and the exact IJARSCT paper title/DOI/PDF are configurable placeholders until finalized.
- **Static Content Architecture:** Content currently resides in versioned TypeScript/Markdown files without an admin database. Data interfaces in `src/types/portfolio.ts` are cleanly decoupled so a future authenticated admin dashboard and database can replace `src/data/` imports without redesigning the UI.
- **Lighthouse Scores:** Build and runtime verification should be re-run in a network-enabled browser environment with final images uploaded to measure live Lighthouse Performance/SEO metrics.
