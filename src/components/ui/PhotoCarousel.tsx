"use client";

import { AnimatePresence, motion } from "motion/react";
import { Camera, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, type KeyboardEvent } from "react";
import { easeOut } from "@/components/animations/variants";
import { cn } from "@/lib/cn";
import type { ImageAsset } from "@/types/portfolio";
import { ImageLightbox } from "./ImageLightbox";
import { MediaImage } from "./MediaImage";

const slide = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 56 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction * -56 }),
};

const arrow =
  "absolute top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-background/70 text-ink transition hover:bg-primary";

export interface CarouselPhoto {
  id: string;
  title: string;
  caption?: string;
  image?: ImageAsset;
}

interface PhotoCarouselProps {
  photos: CarouselPhoto[];
  label: string;
  itemLabel?: string;
  captionPosition?: "overlay" | "below";
  unoptimized?: boolean;
}

export function PhotoCarousel({
  photos,
  label,
  itemLabel = "photo",
  captionPosition = "overlay",
  unoptimized = false,
}: PhotoCarouselProps) {
  const [[index, direction], setPage] = useState<[number, number]>([0, 0]);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const total = photos.length;
  if (total === 0) return null;

  const go = (step: number) => setPage(([current]) => [(current + step + total) % total, step]);
  const jump = (target: number) =>
    setPage(([current]) => [target, target > current ? 1 : -1]);
  const photo = photos[index];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    }
  };

  return (
    <>
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="rounded-2xl outline-offset-4"
      >
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={photo.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${total}`}
              custom={direction}
              variants={slide}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: easeOut }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) go(1);
                else if (info.offset.x > 60) go(-1);
              }}
              className="absolute inset-0 cursor-grab active:cursor-grabbing"
            >
              {photo.image ? (
                <button
                  type="button"
                  aria-label={`View ${photo.title} full screen`}
                  onClick={() => setIsLightboxOpen(true)}
                  className="absolute inset-0 size-full"
                >
                  <MediaImage
                    image={photo.image}
                    placeholderLabel={`${photo.title} image`}
                    sizes="(min-width: 1152px) 1088px, 100vw"
                    objectFit="contain"
                    unoptimized={unoptimized}
                  />
                </button>
              ) : (
                <MediaImage
                  image={undefined}
                  placeholderLabel={`${photo.title} image`}
                  sizes="(min-width: 1152px) 1088px, 100vw"
                />
              )}
              {!photo.image ? (
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-md border border-dashed border-accent px-2 py-1 text-xs font-medium text-accent">
                  <Camera aria-hidden="true" className="size-3.5" />
                  Photo placeholder
                </span>
              ) : null}
              {captionPosition === "overlay" ? (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/95 via-background/60 to-transparent px-5 pb-5 pt-16 sm:px-8 sm:pb-7">
                  <p className="text-lg font-semibold tracking-tight text-ink sm:text-2xl">
                    {photo.title}
                  </p>
                  {photo.caption ? (
                    <p className="mt-1 text-sm text-muted sm:text-base">{photo.caption}</p>
                  ) : null}
                </div>
              ) : null}
            </motion.div>
          </AnimatePresence>

          {total > 1 ? (
            <>
              <button
                type="button"
                aria-label={`Previous ${itemLabel}`}
                onClick={() => go(-1)}
                className={cn(arrow, "left-3 sm:left-4")}
              >
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button
                type="button"
                aria-label={`Next ${itemLabel}`}
                onClick={() => go(1)}
                className={cn(arrow, "right-3 sm:right-4")}
              >
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>
            </>
          ) : null}
        </div>

        {captionPosition === "below" ? (
          <div className="mt-4">
            <p className="text-sm font-medium text-ink">{photo.title}</p>
            {photo.caption ? <p className="mt-1 text-sm text-muted">{photo.caption}</p> : null}
          </div>
        ) : null}

        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="text-sm tabular-nums text-muted" aria-hidden="true">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </p>
          <p className="sr-only" aria-live="polite">
            {itemLabel} {index + 1} of {total}: {photo.title}
          </p>
          {total > 1 ? (
            <div className="flex items-center">
              {photos.map((item, dot) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Show ${itemLabel} ${dot + 1}: ${item.title}`}
                  aria-current={dot === index ? "true" : undefined}
                  onClick={() => jump(dot)}
                  className="grid size-8 place-items-center"
                >
                  <span
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300",
                      dot === index ? "w-6 bg-accent" : "w-1.5 bg-subtle/60",
                    )}
                  />
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      {isLightboxOpen && photo.image ? (
        <ImageLightbox
          image={photo.image}
          title={photo.title}
          countLabel={photo.caption}
          unoptimized={unoptimized}
          onClose={() => setIsLightboxOpen(false)}
          onPrevious={() => go(-1)}
          onNext={() => go(1)}
        />
      ) : null}
    </>
  );
}
