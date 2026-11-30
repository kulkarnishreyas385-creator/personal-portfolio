"use client";

import {
  ArrowLeft,
  Download,
  ExternalLink,
  FileText,
  Maximize2,
  Printer,
} from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

interface ResumeViewerClientProps {
  hasResume: boolean;
  pdfPath: string;
  fileName: string;
  fullName: string;
}

export function ResumeViewerClient({
  hasResume,
  pdfPath,
  fileName,
  fullName,
}: ResumeViewerClientProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const viewerContainerRef = useRef<HTMLDivElement | null>(null);

  const handlePrint = () => {
    if (!hasResume) return;
    try {
      const frameWindow = iframeRef.current?.contentWindow;
      if (frameWindow) {
        frameWindow.focus();
        frameWindow.print();
        return;
      }
    } catch {
      // Fallback to opening PDF directly if embedded frame print is blocked
    }
    window.open(pdfPath, "_blank", "noopener,noreferrer");
  };

  const handleFullscreen = () => {
    if (!hasResume) return;
    const container = viewerContainerRef.current;
    if (container && typeof container.requestFullscreen === "function") {
      void container.requestFullscreen().catch(() => {
        window.open(pdfPath, "_blank", "noopener,noreferrer");
      });
      return;
    }
    window.open(pdfPath, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Link
        href="/"
        className="text-text-secondary hover:text-accent-primary inline-flex items-center gap-2 text-sm font-medium transition-colors"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Portfolio</span>
      </Link>

      <div className="surface-card mt-6 rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono-label text-accent-primary text-xs font-semibold tracking-wider uppercase">
              Curriculum Vitae
            </p>
            <h1 className="font-heading text-text-main mt-1 text-2xl font-bold sm:text-3xl">
              {fullName} — Resume
            </h1>
            <p className="text-text-secondary mt-1 text-sm">
              View, download, print, or open the verified PDF resume in fullscreen.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {hasResume ? (
              <>
                <a
                  href={pdfPath}
                  download={fileName}
                  className="from-accent-primary to-accent-secondary inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r px-4 text-xs font-semibold text-white shadow-sm"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
                <a
                  href={pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card text-text-main hover:border-accent-primary hover:text-accent-primary inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Open in New Tab</span>
                </a>
                <button
                  type="button"
                  onClick={handleFullscreen}
                  className="surface-card text-text-main hover:border-accent-primary hover:text-accent-primary inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold"
                >
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  <span>Fullscreen</span>
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="surface-card text-text-main hover:border-accent-primary hover:text-accent-primary inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>Print</span>
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  disabled
                  className="surface-card text-text-secondary inline-flex h-10 cursor-not-allowed items-center gap-2 rounded-xl px-4 text-xs font-medium opacity-60"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download PDF</span>
                </button>
                <button
                  type="button"
                  disabled
                  className="surface-card text-text-secondary inline-flex h-10 cursor-not-allowed items-center gap-2 rounded-xl px-4 text-xs font-medium opacity-60"
                >
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  <span>Fullscreen</span>
                </button>
                <button
                  type="button"
                  disabled
                  className="surface-card text-text-secondary inline-flex h-10 cursor-not-allowed items-center gap-2 rounded-xl px-4 text-xs font-medium opacity-60"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>Print</span>
                </button>
              </>
            )}
          </div>
        </div>

        {hasResume ? (
          <div className="mt-6 space-y-4">
            <div
              ref={viewerContainerRef}
              className="border-border-subtle bg-bg-secondary overflow-hidden rounded-2xl border"
            >
              <iframe
                ref={iframeRef}
                src={pdfPath}
                title={`${fullName} Resume PDF`}
                className="h-[75vh] min-h-[520px] w-full"
              />
            </div>
            <p className="text-text-secondary text-center text-xs">
              Viewing on mobile or having trouble with embedded PDFs?{" "}
              <a
                href={pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-primary font-semibold hover:underline"
              >
                Open the PDF in a new tab
              </a>{" "}
              or{" "}
              <a
                href={pdfPath}
                download={fileName}
                className="text-accent-primary font-semibold hover:underline"
              >
                download it directly
              </a>
              .
            </p>
          </div>
        ) : (
          <div className="border-border-subtle bg-bg-secondary/50 mt-8 rounded-2xl border border-dashed p-8 text-center sm:p-12">
            <span className="from-accent-primary/15 to-accent-secondary/15 text-accent-primary mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br">
              <FileText className="h-7 w-7" aria-hidden="true" />
            </span>
            <h2 className="font-heading text-text-main text-xl font-bold">
              Resume PDF Pending Upload
            </h2>
            <p className="text-text-secondary mx-auto mt-2 max-w-lg text-sm leading-relaxed">
              No synthetic resume is generated. Place your verified public PDF resume at{" "}
              <code className="font-mono-label text-accent-primary">public{pdfPath}</code>{" "}
              to activate the embedded viewer, mobile open link, fullscreen, download, and
              print actions automatically. Please review your PDF beforehand if you want
              to exclude college names, marks, or private details from the public version.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/#experience"
                className="surface-card text-text-main hover:border-accent-primary inline-flex h-10 items-center rounded-xl px-4 text-xs font-semibold"
              >
                View Experience &amp; Education
              </Link>
              <Link
                href="/#contact"
                className="from-accent-primary to-accent-secondary inline-flex h-10 items-center rounded-xl bg-gradient-to-r px-4 text-xs font-semibold text-white"
              >
                Request Resume via Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
