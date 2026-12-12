import { skillCategories } from "@/data";

const names = Array.from(new Set(skillCategories.flatMap((c) => c.skills.map((s) => s.name))));

/**
 * Slow, pausable ribbon of skills. Static and scrollable for reduced-motion visitors.
 */
export function TechMarquee() {
  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className={`flex shrink-0 items-center gap-10 pr-10 ${hidden ? "motion-reduce:hidden" : ""}`}
    >
      {names.map((name) => (
        <li key={name} className="flex items-center gap-10 whitespace-nowrap font-mono text-xs uppercase tracking-[0.14em] text-muted">
          {name}
          <span aria-hidden="true" className="size-1 rotate-45 bg-primary" />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      role="group"
      aria-label="Technologies I work with"
      className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)] motion-reduce:overflow-x-auto"
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
