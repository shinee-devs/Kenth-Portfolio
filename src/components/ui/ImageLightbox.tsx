"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import type { ImageAsset } from "@/types/portfolio";

interface ImageLightboxProps {
  image: ImageAsset;
  title?: string;
  onClose: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
  countLabel?: string;
  unoptimized?: boolean;
}

export function ImageLightbox({
  image,
  title,
  onClose,
  onPrevious,
  onNext,
  countLabel,
  unoptimized,
}: ImageLightboxProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onPrevious?.();
      if (event.key === "ArrowRight") onNext?.();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, onNext, onPrevious]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title ? `Full-screen image: ${title}` : "Full-screen image"}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 sm:p-8"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button
        type="button"
        aria-label="Close full-screen image"
        onClick={onClose}
        className="absolute right-4 top-4 z-20 grid size-12 place-items-center rounded-full border border-white/20 bg-black/70 text-white transition hover:bg-white hover:text-black sm:right-6 sm:top-6"
      >
        <X aria-hidden="true" className="size-6" />
      </button>

      {onPrevious ? (
        <button
          type="button"
          aria-label="Previous image"
          onClick={onPrevious}
          className="absolute left-3 top-1/2 z-20 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/70 text-white transition hover:bg-white hover:text-black sm:left-6"
        >
          <ChevronLeft aria-hidden="true" className="size-7" />
        </button>
      ) : null}

      <figure className="flex h-full w-full max-w-[96rem] flex-col items-center justify-center">
        <div className="relative h-[calc(100%-5rem)] w-full">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            quality={100}
            sizes="100vw"
            unoptimized={unoptimized}
            className="object-contain"
          />
        </div>
        {title || countLabel ? (
          <figcaption className="mt-3 max-w-full text-center">
            {title ? <p className="text-base font-semibold text-white sm:text-lg">{title}</p> : null}
            {countLabel ? <p className="mt-1 text-sm text-white/70">{countLabel}</p> : null}
          </figcaption>
        ) : null}
      </figure>

      {onNext ? (
        <button
          type="button"
          aria-label="Next image"
          onClick={onNext}
          className="absolute right-3 top-1/2 z-20 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/70 text-white transition hover:bg-white hover:text-black sm:right-6"
        >
          <ChevronRight aria-hidden="true" className="size-7" />
        </button>
      ) : null}
    </div>
  );
}
