import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { Experience } from "@/types/portfolio";
import { Card } from "./Card";
import { SampleBadge } from "./Tag";

export function ExperienceCard({ item }: { item: Experience }) {
  return (
    <Card as="article" interactive className="h-full">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h3 className="text-xl font-semibold tracking-tight text-ink">
              <Link href={`/experience/${item.id}`} className="transition hover:text-accent">
                {item.position}
              </Link>
            </h3>
            {item.isPlaceholder ? <SampleBadge /> : null}
          </div>
          <p className="mt-1 text-sm font-medium text-accent">{item.organization}</p>
        </div>
        {item.period ? (
          <p className="text-sm text-muted sm:shrink-0 sm:pt-1.5">{item.period}</p>
        ) : null}
      </div>
      <Link
        href={`/experience/${item.id}`}
        className="mt-4 inline-flex min-h-11 items-center gap-2 border-t border-line pt-3 text-sm font-medium text-accent transition hover:text-ink"
      >
        View experience overview
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </Card>
  );
}
