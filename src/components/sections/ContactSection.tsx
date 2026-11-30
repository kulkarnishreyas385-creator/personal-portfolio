"use client";

import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileText,
  FolderGit2,
  Loader2,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profileData, socialsData } from "@/data";
import { isSafeHttpUrl, isValidEmail } from "@/lib/cn";

export function ContactSection({ hasResume = false }: { hasResume?: boolean }) {
  const hasEmail = isValidEmail(socialsData.email.address);
  const hasGithub = isSafeHttpUrl(socialsData.github.url);
  const hasFormEndpoint = isSafeHttpUrl(socialsData.contactForm.endpoint);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!hasFormEndpoint) return;

    if (honeypot.trim().length > 0) {
      return;
    }

    if (!name.trim() || !isValidEmail(email) || message.trim().length < 10) {
      setStatus("error");
      setFeedback(
        "Please provide your name, a valid email address, and a message of at least 10 characters."
      );
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch(socialsData.contactForm.endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim() || socialsData.email.subjectDefault,
          message: message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setStatus("success");
      setFeedback("Thank you! Your message has been sent successfully.");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(
        "Message delivery failed. Please reach out directly via LinkedIn or email."
      );
    }
  }

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Let's Build Something Meaningful Together."
            description="Open to software & technology internships, collaborative projects, research discussions, and professional networking."
          />
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <Reveal delay={0.06} className="space-y-4 lg:col-span-5">
            <div className="surface-card rounded-3xl p-6 sm:p-8">
              <h3 className="font-heading text-text-main text-lg font-bold">
                Direct Channels
              </h3>
              <p className="text-text-secondary mt-1.5 text-sm leading-relaxed">
                Reach out for internship roles, technical collaborations, community
                events, or engineering conversations.
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href={socialsData.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-border-subtle bg-bg-secondary/60 hover:border-accent-primary flex items-center gap-3 rounded-2xl border p-3.5 transition-colors"
                >
                  <span className="from-accent-primary/15 to-accent-secondary/15 text-accent-primary inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br">
                    <LinkedInIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-text-main text-sm font-semibold">LinkedIn</p>
                    <p className="text-text-secondary truncate text-xs">
                      Connect with Shreyas Kulkarni
                    </p>
                  </div>
                </a>

                {hasEmail ? (
                  <a
                    href={`mailto:${socialsData.email.address}?subject=${encodeURIComponent(
                      socialsData.email.subjectDefault
                    )}`}
                    className="border-border-subtle bg-bg-secondary/60 hover:border-accent-primary flex items-center gap-3 rounded-2xl border p-3.5 transition-colors"
                  >
                    <span className="from-accent-primary/15 to-accent-secondary/15 text-accent-primary inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-text-main text-sm font-semibold">
                        Professional Email
                      </p>
                      <p className="text-text-secondary truncate text-xs">
                        {socialsData.email.address}
                      </p>
                    </div>
                  </a>
                ) : (
                  <div className="border-border-subtle bg-bg-secondary/40 flex items-center gap-3 rounded-2xl border border-dashed p-3.5">
                    <span className="text-text-secondary inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-text-main text-sm font-semibold">
                        Professional Email (Configurable)
                      </p>
                      <p className="text-text-secondary text-xs">
                        Set{" "}
                        <code className="font-mono-label text-accent-primary">
                          NEXT_PUBLIC_CONTACT_EMAIL
                        </code>{" "}
                        to enable one-click email links.
                      </p>
                    </div>
                  </div>
                )}

                {hasGithub ? (
                  <a
                    href={socialsData.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-border-subtle bg-bg-secondary/60 hover:border-accent-primary flex items-center gap-3 rounded-2xl border p-3.5 transition-colors"
                  >
                    <span className="from-accent-primary/15 to-accent-secondary/15 text-accent-primary inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br">
                      <GitHubIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-text-main text-sm font-semibold">GitHub</p>
                      <p className="text-text-secondary truncate text-xs">
                        @{socialsData.github.username}
                      </p>
                    </div>
                  </a>
                ) : null}

                <div className="border-border-subtle bg-bg-secondary/40 flex items-center gap-3 rounded-2xl border p-3.5">
                  <span className="from-accent-primary/15 to-accent-secondary/15 text-accent-primary inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-text-main text-sm font-semibold">Location</p>
                    <p className="text-text-secondary text-xs">{socialsData.location}</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="surface-card h-full rounded-3xl p-6 sm:p-8">
              {hasFormEndpoint ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-text-main text-lg font-bold">
                      Send a Message
                    </h3>
                    <span className="font-mono-label text-accent-primary text-xs">
                      Direct Inbox Delivery
                    </span>
                  </div>

                  <input
                    type="text"
                    name="_gotcha"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="text-text-main mb-1.5 block text-xs font-semibold"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Recruiter / Collaborator Name"
                        className="border-border-subtle bg-bg-secondary/60 text-text-main placeholder:text-text-secondary/60 focus:border-accent-primary h-11 w-full rounded-xl border px-3.5 text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="text-text-main mb-1.5 block text-xs font-semibold"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="border-border-subtle bg-bg-secondary/60 text-text-main placeholder:text-text-secondary/60 focus:border-accent-primary h-11 w-full rounded-xl border px-3.5 text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="text-text-main mb-1.5 block text-xs font-semibold"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Internship Opportunity / Project Collaboration"
                      className="border-border-subtle bg-bg-secondary/60 text-text-main placeholder:text-text-secondary/60 focus:border-accent-primary h-11 w-full rounded-xl border px-3.5 text-sm outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="text-text-main mb-1.5 block text-xs font-semibold"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share details about the opportunity, project, or conversation..."
                      className="border-border-subtle bg-bg-secondary/60 text-text-main placeholder:text-text-secondary/60 focus:border-accent-primary w-full rounded-xl border p-3.5 text-sm outline-none"
                    />
                  </div>

                  {status === "success" ? (
                    <div
                      role="status"
                      className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{feedback}</span>
                    </div>
                  ) : null}

                  {status === "error" ? (
                    <div
                      role="alert"
                      className="flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-300"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{feedback}</span>
                    </div>
                  ) : null}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="from-accent-primary to-accent-secondary inline-flex h-11 items-center gap-2 rounded-xl bg-gradient-to-r px-6 text-sm font-semibold text-white shadow-sm disabled:opacity-70"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="flex h-full flex-col justify-between gap-6">
                  <div>
                    <span className="from-accent-primary/15 to-accent-secondary/15 text-accent-primary inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br">
                      <Sparkles className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-text-main mt-4 text-xl font-bold">
                      Open for Opportunities &amp; Meaningful Conversations
                    </h3>
                    <p className="text-text-secondary mt-2 text-sm leading-relaxed sm:text-base">
                      Whether you are a recruiter exploring engineering talent, a team
                      looking for an adaptable intern, or a fellow builder interested in
                      collaborating across Software, Android, Web, Cloud, Cybersecurity,
                      or AI—I would love to connect.
                    </p>

                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      <div className="border-border-subtle bg-bg-secondary/50 rounded-2xl border p-4">
                        <p className="font-heading text-text-main text-sm font-bold">
                          Internships &amp; Roles
                        </p>
                        <p className="text-text-secondary mt-1 text-xs leading-relaxed">
                          Software Development, Android, Full-Stack Web, Cloud, DevOps
                          &amp; Emerging Tech tracks.
                        </p>
                      </div>
                      <div className="border-border-subtle bg-bg-secondary/50 rounded-2xl border p-4">
                        <p className="font-heading text-text-main text-sm font-bold">
                          Collaboration &amp; Research
                        </p>
                        <p className="text-text-secondary mt-1 text-xs leading-relaxed">
                          Hackathons, technical talks, open-source builds, and applied
                          engineering research.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="border-border-subtle space-y-3 border-t pt-5">
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={socialsData.linkedin.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="from-accent-primary to-accent-secondary inline-flex h-11 items-center gap-2 rounded-xl bg-gradient-to-r px-5 text-sm font-semibold text-white shadow-sm"
                      >
                        <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                        <span>Connect on LinkedIn</span>
                      </a>

                      {hasGithub ? (
                        <a
                          href={socialsData.github.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="surface-card text-text-main hover:border-accent-primary hover:text-accent-primary inline-flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-semibold"
                        >
                          <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                          <span>Explore My GitHub</span>
                        </a>
                      ) : null}

                      <Link
                        href="/#projects"
                        className="surface-card text-text-main hover:border-accent-primary hover:text-accent-primary inline-flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-semibold"
                      >
                        <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                        <span>View My Projects</span>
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
                      ) : null}

                      {hasEmail ? (
                        <a
                          href={`mailto:${socialsData.email.address}?subject=${encodeURIComponent(
                            socialsData.email.subjectDefault
                          )}`}
                          className="surface-card text-text-main hover:border-accent-primary hover:text-accent-primary inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-semibold"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          <span>Send Email</span>
                        </a>
                      ) : null}
                    </div>

                    <p className="text-text-secondary text-xs">
                      Optional form delivery can be enabled without a paid backend by
                      setting{" "}
                      <code className="font-mono-label text-accent-primary">
                        NEXT_PUBLIC_FORMSPREE_ENDPOINT
                      </code>{" "}
                      in <code className="font-mono-label">.env.local</code>.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
