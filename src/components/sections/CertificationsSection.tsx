"use client";

import { Award, ExternalLink, Eye, ShieldCheck, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certificationsData } from "@/data";
import { isSafeHttpUrl } from "@/lib/cn";
import type { CertificationItem } from "@/types/portfolio";

interface CertificationsSectionProps {
  availableCertAssets: Record<string, { image: boolean; pdf: boolean }>;
}

export function CertificationsSection({
  availableCertAssets,
}: CertificationsSectionProps) {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  return (
    <section id="certifications" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Certifications"
            title="Verified Credentials & Continuous Upskilling"
            description="A structured gallery supporting credential IDs, verification links, and certificate previews for verified certifications."
          />
        </Reveal>

        {certificationsData.length === 0 ? (
          <Reveal delay={0.08} className="mt-10">
            <div className="surface-card rounded-3xl border-dashed p-8 text-center sm:p-10">
              <span className="from-accent-primary/15 to-accent-secondary/15 text-accent-primary mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-text-main text-lg font-bold">
                Certification Gallery Ready for Verified Credentials
              </h3>
              <p className="text-text-secondary mx-auto mt-2 max-w-xl text-sm leading-relaxed">
                Only verified certificates are displayed here. Add genuine certifications
                in{" "}
                <code className="font-mono-label text-accent-primary">
                  src/data/certifications.ts
                </code>{" "}
                with optional assets under{" "}
                <code className="font-mono-label text-accent-primary">
                  public/images/certificates/
                </code>{" "}
                to enable modal previews and credential verification links.
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certificationsData.map((cert, idx) => {
              const assetState = availableCertAssets[cert.id] ?? {
                image: false,
                pdf: false,
              };
              const canPreview = assetState.image || assetState.pdf;
              const hasVerifyUrl = isSafeHttpUrl(cert.verificationUrl);

              return (
                <Reveal key={cert.id} delay={Math.min(idx * 0.05, 0.2)}>
                  <article className="surface-card hover:border-accent-primary/50 flex h-full flex-col justify-between rounded-2xl p-6">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <span className="from-accent-primary/15 to-accent-secondary/15 text-accent-primary inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br">
                          <Award className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="font-mono-label text-text-secondary text-xs">
                          {cert.issueDate}
                        </span>
                      </div>

                      <h3 className="font-heading text-text-main mt-4 text-lg font-bold">
                        {cert.name}
                      </h3>
                      <p className="text-accent-primary mt-1 text-sm font-medium">
                        {cert.issuer}
                      </p>

                      {cert.credentialId ? (
                        <p className="font-mono-label text-text-secondary mt-2 text-xs">
                          Credential ID: {cert.credentialId}
                        </p>
                      ) : null}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2 pt-3">
                      {canPreview ? (
                        <button
                          type="button"
                          onClick={() => setSelectedCert(cert)}
                          className="surface-card text-text-main hover:border-accent-primary hover:text-accent-primary inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Preview</span>
                        </button>
                      ) : null}

                      {hasVerifyUrl && cert.verificationUrl ? (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="from-accent-primary to-accent-secondary inline-flex h-9 items-center gap-1.5 rounded-xl bg-gradient-to-r px-3.5 text-xs font-semibold text-white"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Verify Credential</span>
                        </a>
                      ) : null}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>

      {selectedCert ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedCert.name} certificate preview`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="surface-card relative max-h-[90vh] w-full max-w-3xl overflow-auto rounded-3xl p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-heading text-text-main text-lg font-bold">
                  {selectedCert.name}
                </h3>
                <p className="text-text-secondary text-xs">
                  {selectedCert.issuer} &bull; {selectedCert.issueDate}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate modal"
                className="surface-card text-text-main inline-flex h-9 w-9 items-center justify-center rounded-xl"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {selectedCert.certificateImage &&
            availableCertAssets[selectedCert.id]?.image ? (
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                <Image
                  src={selectedCert.certificateImage}
                  alt={selectedCert.name}
                  fill
                  className="object-contain"
                />
              </div>
            ) : selectedCert.certificatePdf &&
              availableCertAssets[selectedCert.id]?.pdf ? (
              <iframe
                src={selectedCert.certificatePdf}
                title={selectedCert.name}
                className="border-border-subtle h-[70vh] w-full rounded-xl border"
              />
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
