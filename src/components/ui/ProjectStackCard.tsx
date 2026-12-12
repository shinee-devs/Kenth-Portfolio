import { ArrowUpRight, Award, Wrench } from "lucide-react";
import Link from "next/link";
import type { ImageAsset, Project } from "@/types/portfolio";
import { MediaImage } from "./MediaImage";
import { ProjectCover } from "./ProjectCover";
import { Tag } from "./Tag";

const overviewHref = (id: string) => `/projects/${id}`;
const frame = "relative overflow-hidden rounded-xl border border-line bg-background";

function Shot({ image, title, sizes }: { image: ImageAsset; title: string; sizes: string }) {
  return (
    <MediaImage
      image={image}
      placeholderLabel={`${title} screenshot`}
      sizes={sizes}
      objectFit="cover"
      objectPosition="50% 0%"
    />
  );
}

/** A project as one card of the scrolling stack: number, title, year, summary, and up to three screenshots. */
export function ProjectStackCard({ project, index }: { project: Project; index: number }) {
  const shots = (
    project.gallery?.length ? project.gallery.map((item) => item.image) : project.thumbnail ? [project.thumbnail] : []
  ).slice(0, 3);

  return (
    <article className="glow-card group relative rounded-3xl border border-line bg-surface p-4 shadow-lift transition-colors hover:border-accent/50 sm:p-6">
      <header className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 gap-4 sm:gap-6">
          <span
            aria-hidden="true"
            className="font-display text-4xl font-semibold leading-none bg-gradient-to-b from-accent/80 to-accent/10 bg-clip-text text-transparent transition-opacity duration-300 group-hover:from-accent group-hover:to-primary sm:text-5xl"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="min-w-0">
            {project.period ? (
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">{project.period}</p>
            ) : null}
            <h3 className="mt-1 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
              <Link
                href={overviewHref(project.id)}
                className="after:absolute after:inset-0 after:rounded-3xl after:content-['']"
              >
                {project.title}
              </Link>
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              {project.summary ?? project.description}
            </p>
            {project.status === "Ongoing development" ? (
              <Tag className="mt-3 gap-1.5">
                <Wrench aria-hidden="true" className="size-3.5" />
                Ongoing development
              </Tag>
            ) : null}
            {project.recognition ? (
              <Tag className="mt-3 max-w-full gap-1.5 whitespace-normal text-left leading-snug">
                <Award aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
                <span>{project.recognition}</span>
              </Tag>
            ) : null}
          </div>
        </div>
        <span
          aria-hidden="true"
          className="hidden shrink-0 items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm font-medium text-ink transition group-hover:border-accent group-hover:bg-primary/20 sm:inline-flex"
        >
          View overview
          <ArrowUpRight className="size-4" />
        </span>
        <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-accent sm:hidden" />
      </header>

      {shots.length === 3 ? (
        <div className="mt-5 grid h-56 grid-cols-3 grid-rows-2 gap-3 sm:h-72 lg:h-80">
          <div className={`${frame} col-span-2 row-span-2`}>
            <Shot image={shots[0]} title={project.title} sizes="(min-width: 1024px) 720px, 66vw" />
          </div>
          <div className={frame}>
            <Shot image={shots[1]} title={project.title} sizes="(min-width: 1024px) 360px, 34vw" />
          </div>
          <div className={frame}>
            <Shot image={shots[2]} title={project.title} sizes="(min-width: 1024px) 360px, 34vw" />
          </div>
        </div>
      ) : shots.length > 0 ? (
        <div className={`mt-5 grid h-56 gap-3 sm:h-72 lg:h-80 ${shots.length === 2 ? "grid-cols-2" : ""}`}>
          {shots.map((image, i) => (
            <div key={i} className={frame}>
              <Shot image={image} title={project.title} sizes="(min-width: 1024px) 1000px, 100vw" />
            </div>
          ))}
        </div>
      ) : (
        <div className="relative mt-5 h-56 overflow-hidden rounded-xl border border-line bg-background sm:h-72 lg:h-80">
          <ProjectCover index={index} />
        </div>
      )}
    </article>
  );
}
