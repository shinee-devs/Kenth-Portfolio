import { ArrowRight, GraduationCap } from "lucide-react";
import Link from "next/link";
import type { Education } from "@/types/portfolio";
import { Card } from "./Card";
import { SampleBadge } from "./Tag";

export function EducationCard({ item }: { item: Education }) {
  return (
    <Card as="article" interactive className="h-full">
      <div className="flex items-start gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-line text-accent">
          <GraduationCap aria-hidden="true" className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-ink">
                <Link href={`/education/${item.id}`} className="transition hover:text-accent">
                  {item.qualification}
                </Link>
              </h3>
              <p className="mt-1 text-sm font-medium text-accent">{item.institution}</p>
              <p className="text-sm text-muted">{item.period}</p>
            </div>
            {item.isPlaceholder ? <SampleBadge /> : null}
          </div>
        </div>
      </div>
      <Link
        href={`/education/${item.id}`}
        className="mt-4 inline-flex min-h-11 items-center gap-2 border-t border-line pt-3 text-sm font-medium text-accent transition hover:text-ink"
      >
        View education overview
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </Card>
  );
}
