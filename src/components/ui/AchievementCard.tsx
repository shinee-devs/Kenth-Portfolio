"use client";

import { Award, ArrowUpRight, Trophy } from "lucide-react";
import { useState } from "react";
import type { Achievement } from "@/types/portfolio";
import { Card } from "./Card";
import { ExternalLink } from "./ExternalLink";
import { ImageLightbox } from "./ImageLightbox";
import { MediaImage } from "./MediaImage";
import { SampleBadge, Tag } from "./Tag";

export function AchievementCard({ item }: { item: Achievement }) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  return (
    <>
      <Card as="article" className="flex h-full flex-col p-4">
        {item.image ? (
          <button
            type="button"
            aria-label={`View ${item.title} image full screen`}
            onClick={() => setIsLightboxOpen(true)}
            className="relative -mx-4 -mt-4 mb-4 block aspect-[16/8] w-[calc(100%+2rem)] overflow-hidden rounded-t-2xl border-b border-line bg-surface transition hover:opacity-95"
          >
            <MediaImage
              image={item.image}
              placeholderLabel="Achievement image placeholder"
              sizes="(min-width: 768px) 384px, 100vw"
              objectFit="contain"
            />
          </button>
        ) : null}
        <div className="flex items-start gap-3">
          <span className="grid size-8 shrink-0 place-items-center rounded-md border border-line text-accent">
            <Trophy aria-hidden="true" className="size-4" />
          </span>
          <div className="min-w-0 min-h-[4.5rem] flex-1">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-base font-semibold tracking-tight text-ink">{item.title}</h3>
              {item.isPlaceholder ? <SampleBadge /> : null}
            </div>
            <p className="mt-1 text-sm text-muted">
              {[item.issuer, item.date].filter(Boolean).join(" · ")}
            </p>
          </div>
        </div>
        <Tag className="mt-3 max-w-full self-start gap-1.5">
          <Award aria-hidden="true" className="size-3.5 shrink-0" />
          {item.placement}
        </Tag>
        <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
        {item.sourceUrl ? (
          <ExternalLink
            href={item.sourceUrl}
            className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-3 text-sm font-medium text-accent transition hover:text-ink"
          >
            View Facebook post
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </ExternalLink>
        ) : null}
      </Card>

      {isLightboxOpen && item.image ? (
        <ImageLightbox
          image={item.image}
          title={item.title}
          countLabel={[item.issuer, item.date].filter(Boolean).join(" · ")}
          onClose={() => setIsLightboxOpen(false)}
        />
      ) : null}
    </>
  );
}
