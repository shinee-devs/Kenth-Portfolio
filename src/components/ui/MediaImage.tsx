import { ImageIcon } from "lucide-react";
import Image from "next/image";
import type { ImageAsset } from "@/types/portfolio";

interface MediaImageProps {
  image?: ImageAsset;
  placeholderLabel: string;
  sizes: string;
  priority?: boolean;
  objectFit?: "cover" | "contain";
  objectPosition?: string;
  unoptimized?: boolean;
}

/** Fills its (relatively positioned) parent with the image, or a placeholder. */
export function MediaImage({
  image,
  placeholderLabel,
  sizes,
  priority,
  objectFit,
  objectPosition,
  unoptimized,
}: MediaImageProps) {
  if (image) {
    const fit = objectFit ?? image.objectFit ?? "cover";
    const position = objectPosition ?? image.objectPosition ?? "50% 50%";
    return (
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        quality={100}
        unoptimized={unoptimized}
        className={fit === "contain" ? "object-contain" : "object-cover"}
        style={{ objectPosition: position }}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={placeholderLabel}
      className="absolute inset-0 grid place-items-center bg-gradient-to-br from-card via-surface to-background"
    >
      <ImageIcon aria-hidden="true" className="size-10 text-accent" strokeWidth={1.5} />
    </div>
  );
}
