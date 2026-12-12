import { Award, ArrowRight } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/types/portfolio";
import { Card } from "./Card";
import { SampleBadge, Tag } from "./Tag";

const overviewHref = (id: string) => `/projects/${id}`;

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Card as="article" interactive className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          {project.period ? (
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              {project.period}
            </p>
          ) : null}
          <h3 className="text-xl font-semibold tracking-tight text-ink">
            <Link href={overviewHref(project.id)} className="transition hover:text-accent">
              {project.title}
            </Link>
          </h3>
          {project.recognition ? (
            <Tag className="mt-2 max-w-full gap-1.5 whitespace-normal text-left leading-snug">
              <Award aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
              <span>{project.recognition}</span>
            </Tag>
          ) : null}
        </div>
        {project.isPlaceholder ? (
          <SampleBadge />
        ) : (
          <span aria-hidden="true" className="font-mono text-xs text-subtle">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
      </div>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
        {project.summary ?? project.description}
      </p>
      <Link
        href={overviewHref(project.id)}
        className="mt-5 inline-flex min-h-11 items-center gap-2 border-t border-line pt-3 text-sm font-medium text-accent transition hover:text-ink"
      >
        View project overview
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </Card>
  );
}
