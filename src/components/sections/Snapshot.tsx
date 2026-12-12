import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Counter } from "@/components/animations/Counter";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import { Container } from "@/components/ui/Container";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { LocalTime } from "@/components/ui/LocalTime";
import { achievements, highlights, profile, projects } from "@/data";
import { cn } from "@/lib/cn";
import { getGithubStats } from "@/lib/github";
import { TechMarquee } from "./TechMarquee";

function Tile({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <StaggerItem className={cn("h-full", className)}>
      <div className="glow-card relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card/40 p-5 shadow-card sm:p-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">{label}</p>
        {children}
      </div>
    </StaggerItem>
  );
}

const bigNumber =
  "bg-gradient-to-b from-ink to-accent bg-clip-text text-5xl font-semibold tracking-tight text-transparent sm:text-6xl";

/** A bento grid of live and data-driven facts. Every number comes from the data files or GitHub. */
export async function Snapshot() {
  const githubHref = profile.socials.find((item) => item.platform === "github")?.href;
  const githubUser = githubHref?.split("/").filter(Boolean).pop();
  const github = githubUser ? await getGithubStats(githubUser) : null;

  const gwa = highlights.find((item) => item.id === "gwa");
  const competitionStat = highlights.find((item) => item.id === "achievements");
  const recent = Array.from(
    new Map(achievements.map((item) => [item.competition, item])).values(),
  ).slice(0, 5);
  const building = projects.find((project) => project.status === "Ongoing development");
  const lastPush = github?.lastPush
    ? new Intl.DateTimeFormat("en", { month: "short", year: "numeric" }).format(
        new Date(github.lastPush),
      )
    : null;

  return (
    <section
      aria-labelledby="snapshot-heading"
      className="relative border-b border-line bg-surface/70 py-14 md:py-20"
    >
      <Container>
        <div className="mb-8 flex items-center gap-3 text-accent">
          <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-primary to-accent" />
          <h2 id="snapshot-heading" className="font-mono text-xs uppercase tracking-[0.22em]">
            Snapshot
          </h2>
        </div>

        <Stagger className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <Tile label="Competition record" className="col-span-2 lg:row-span-2">
            {competitionStat ? (
              <p className={cn(bigNumber, "mt-4")}>
                <Counter value={competitionStat.value} />
                <span className="ml-3 align-middle font-sans text-base font-normal tracking-normal text-muted">
                  recognitions
                </span>
              </p>
            ) : null}
            <ul className="mt-5 flex-1">
              {recent.map((item) => (
                <li
                  key={item.id}
                  className="flex items-baseline justify-between gap-4 border-t border-line py-2.5 text-sm"
                >
                  <span className="min-w-0 truncate text-ink">{item.competition}</span>
                  <span className="shrink-0 font-mono text-xs text-muted">
                    {item.placement.split("·")[0].trim()}
                  </span>
                </li>
              ))}
            </ul>
          </Tile>

          {gwa ? (
            <Tile label="Cumulative GWA">
              <p className={cn(bigNumber, "mt-4")}>
                <Counter value={gwa.value} decimals={gwa.decimals} />
              </p>
              <p className="mt-2 text-xs text-muted">BS Information Technology</p>
            </Tile>
          ) : null}

          <Tile label="Featured projects">
            <p className={cn(bigNumber, "mt-4")}>
              <Counter value={projects.length} />
            </p>
            <p className="mt-2 text-xs text-muted">Web, mobile, and AI</p>
          </Tile>

          {building ? (
            <Tile label="Now building" className="col-span-2">
              <p className="mt-4 flex items-center gap-2 font-mono text-xs text-muted">
                <span aria-hidden="true" className="relative flex size-2">
                  <span className="absolute inset-0 animate-pulse-ring rounded-full bg-accent motion-reduce:animate-none" />
                  <span className="relative size-2 rounded-full bg-accent" />
                </span>
                In development
              </p>
              <p className="mt-3 text-2xl font-semibold tracking-tight text-ink">{building.title}</p>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {building.summary ?? building.description}
              </p>
              <Link
                href={`/projects/${building.id}`}
                className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent transition hover:text-ink"
              >
                View project overview
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </Tile>
          ) : null}

          <Tile label="Local time">
            <p className="mt-4 whitespace-nowrap bg-gradient-to-b from-ink to-accent bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-5xl">
              <LocalTime />
            </p>
            <p className="mt-2 text-xs text-muted">Philippines · UTC+8</p>
          </Tile>

          <Tile label="GitHub">
            {github ? (
              <>
                <p className={cn(bigNumber, "mt-4")}>
                  <Counter value={github.repos} />
                </p>
                <p className="mt-2 text-xs text-muted">
                  public repos{lastPush ? ` · last push ${lastPush}` : ""}
                </p>
              </>
            ) : (
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Code, experiments, and project repositories.
              </p>
            )}
            {githubHref ? (
              <ExternalLink
                href={githubHref}
                className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-3 text-sm font-medium text-accent transition hover:text-ink"
              >
                @{githubUser}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </ExternalLink>
            ) : null}
          </Tile>

          <Tile label="Stack" className="col-span-2">
            <div className="flex flex-1 items-center py-4">
              <div className="w-full">
                <TechMarquee />
              </div>
            </div>
          </Tile>
        </Stagger>
      </Container>
    </section>
  );
}
