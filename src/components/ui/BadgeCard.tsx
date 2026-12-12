import { BadgeCheck } from "lucide-react";
import Image from "next/image";
import { TiltCard } from "@/components/animations/TiltCard";
import type { Badge } from "@/types/portfolio";
import { ExternalLink } from "./ExternalLink";

/** One digital badge on a soft glow. Tilts toward the mouse on desktop. */
export function BadgeCard({ badge }: { badge: Badge }) {
  const meta = [badge.issuer, badge.level, badge.date].filter(Boolean).join(" · ");

  return (
    <TiltCard max={9} className="h-full">
      <article className="glow-card group relative flex h-full flex-col items-center rounded-2xl border border-line bg-card/40 p-6 text-center shadow-card transition-colors hover:border-accent/50">
        <div className="relative grid size-44 place-items-center">
          <span
            aria-hidden="true"
            className="absolute inset-3 rounded-full bg-primary/30 blur-2xl transition-opacity duration-500 group-hover:opacity-100 sm:opacity-70"
          />
          <Image
            src={badge.image.src}
            alt={badge.image.alt}
            width={176}
            height={176}
            className="relative drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)] transition-transform duration-500 motion-safe:group-hover:scale-105"
          />
        </div>
        <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">{badge.name}</h3>
        {meta ? <p className="mt-1 text-sm text-muted">{meta}</p> : null}
        {badge.verifyUrl ? (
          <ExternalLink
            href={badge.verifyUrl}
            className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent transition hover:text-ink"
          >
            <BadgeCheck aria-hidden="true" className="size-4" />
            Verify badge
          </ExternalLink>
        ) : null}
      </article>
    </TiltCard>
  );
}
