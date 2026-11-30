"use client";

import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  MapPin,
  Maximize2,
  X,
} from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState, type TouchEvent } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export interface GalleryPhotoEntry {
  id: string;
  src: string;
  alt: string;
  caption: string;
  eventName: string;
  date: string;
  location: string;
}

interface EventGallerySectionProps {
  photos: GalleryPhotoEntry[];
}

export function EventGallerySection({ photos }: EventGallerySectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
  }, [photos.length]);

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

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setTouchStartX(e.changedTouches[0]?.clientX ?? null);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX === null) return;
    const deltaX = (e.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
    if (Math.abs(deltaX) > 45) {
      if (deltaX > 0) showPrev();
      else showNext();
    }
    setTouchStartX(null);
  };

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section id="gallery" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Event Photo Gallery"
            title="Moments from Workshops, Meetups & Community Events"
            description="Authentic photographs supplied from verified events, arranged in a responsive gallery with fullscreen carousel preview."
          />
        </Reveal>

        {photos.length === 0 ? (
          <Reveal delay={0.08} className="mt-8">
            <div className="surface-card rounded-3xl border-dashed p-8 text-center sm:p-10">
              <span className="from-accent-primary/15 to-accent-secondary/15 text-accent-primary mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br">
                <ImageIcon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-text-main text-lg font-bold">
                Authentic Event Photo Gallery Ready
              </h3>
              <p className="text-text-secondary mx-auto mt-2 max-w-xl text-sm leading-relaxed">
                Stock images are never used as event evidence. Save genuine event
                photographs under{" "}
                <code className="font-mono-label text-accent-primary">
                  public/images/events/
                </code>{" "}
                or{" "}
                <code className="font-mono-label text-accent-primary">
                  public/images/activities/
                </code>{" "}
                and register them in{" "}
                <code className="font-mono-label text-accent-primary">
                  src/data/events.ts
                </code>{" "}
                to activate the masonry gallery and fullscreen carousel.
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="mt-8 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
            {photos.map((photo, index) => (
              <Reveal key={photo.id} delay={Math.min(index * 0.04, 0.2)}>
                <figure className="surface-card group break-inside-avoid overflow-hidden rounded-2xl">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className="relative block w-full overflow-hidden text-left"
                    aria-label={`Open fullscreen preview: ${photo.caption || photo.eventName}`}
                  >
                    <div className="relative aspect-[4/3] w-full">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <span className="bg-bg-main/80 text-text-main absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-lg opacity-0 transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                  <figcaption className="space-y-1.5 p-4">
                    <p className="font-heading text-text-main text-sm font-bold">
                      {photo.eventName}
                    </p>
                    {photo.caption ? (
                      <p className="text-text-secondary text-xs leading-relaxed">
                        {photo.caption}
                      </p>
                    ) : null}
                    <div className="text-text-secondary flex flex-wrap gap-x-3 gap-y-1 pt-1 text-[11px]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" aria-hidden="true" />
                        {photo.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" aria-hidden="true" />
                        {photo.location}
                      </span>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {activePhoto ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption || activePhoto.eventName}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="surface-card relative w-full max-w-4xl overflow-hidden rounded-3xl p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <div>
                <p className="font-heading text-text-main text-base font-bold sm:text-lg">
                  {activePhoto.eventName}
                </p>
                <p className="text-text-secondary text-xs">
                  {activePhoto.date} &bull; {activePhoto.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close fullscreen gallery"
                className="surface-card text-text-main inline-flex h-9 w-9 items-center justify-center rounded-xl"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="bg-bg-secondary relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                className="object-contain"
              />
              {photos.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="bg-bg-main/80 text-text-main hover:text-accent-primary absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full shadow-lg"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="bg-bg-main/80 text-text-main hover:text-accent-primary absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full shadow-lg"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              ) : null}
            </div>

            {activePhoto.caption ? (
              <p className="text-text-secondary mt-3 text-sm">{activePhoto.caption}</p>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
