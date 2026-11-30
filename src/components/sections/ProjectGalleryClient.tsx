"use client";

import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { ProjectScreenshot } from "@/types/portfolio";

interface ProjectGalleryClientProps {
  projectTitle: string;
  screenshots: ProjectScreenshot[];
}

export function ProjectGalleryClient({
  projectTitle,
  screenshots,
}: ProjectGalleryClientProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + screenshots.length) % screenshots.length
    );
  }, [screenshots.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % screenshots.length));
  }, [screenshots.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, showNext, showPrev]);

  const activeShot = activeIndex !== null ? screenshots[activeIndex] : null;

  return (
    <>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        {screenshots.map((shot, idx) => (
          <figure
            key={shot.src}
            className="border-border-subtle bg-bg-secondary group overflow-hidden rounded-2xl border"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Enlarge ${shot.alt}`}
              className="relative block w-full overflow-hidden text-left"
            >
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              {shot.kind ? (
                <span className="bg-bg-main/80 text-text-main font-mono-label absolute top-3 left-3 rounded-full px-2.5 py-0.5 text-[10px] uppercase">
                  {shot.kind}
                </span>
              ) : null}
              <span className="bg-bg-main/80 text-text-main absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-lg opacity-0 transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
            {shot.caption ? (
              <figcaption className="text-text-secondary px-4 py-2.5 text-xs">
                {shot.caption}
              </figcaption>
            ) : null}
          </figure>
        ))}
      </div>

      {activeShot ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} screenshot preview`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="surface-card relative w-full max-w-4xl overflow-hidden rounded-3xl p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="font-heading text-text-main text-base font-bold">
                {projectTitle} — {activeShot.alt}
              </p>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close fullscreen preview"
                className="surface-card text-text-main inline-flex h-9 w-9 items-center justify-center rounded-xl"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="bg-bg-secondary relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
              <Image
                src={activeShot.src}
                alt={activeShot.alt}
                fill
                className="object-contain"
              />
              {screenshots.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous screenshot"
                    className="bg-bg-main/80 text-text-main hover:text-accent-primary absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full shadow-lg"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next screenshot"
                    className="bg-bg-main/80 text-text-main hover:text-accent-primary absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full shadow-lg"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              ) : null}
            </div>
            {activeShot.caption ? (
              <p className="text-text-secondary mt-3 text-sm">{activeShot.caption}</p>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
