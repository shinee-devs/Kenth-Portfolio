import {
  Code,
  Database,
  Layers,
  PanelsTopLeft,
  Server,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { SkillCategory, SkillCategoryIcon } from "@/types/portfolio";
import { SampleBadge } from "./Tag";

const icons: Record<SkillCategoryIcon, LucideIcon> = {
  code: Code,
  layout: PanelsTopLeft,
  server: Server,
  database: Database,
  wrench: Wrench,
  layers: Layers,
};

/** One numbered row: big outlined number, category, and its skills. */
export function SkillRow({ category, index }: { category: SkillCategory; index: number }) {
  const Icon = icons[category.icon];

  return (
    <div className="group grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-4 border-t border-line py-6 transition-colors hover:bg-white/[0.02] md:grid-cols-[5rem_15rem_minmax(0,1fr)] md:gap-x-8">
      <span
        aria-hidden="true"
        className="font-display text-4xl font-semibold leading-none bg-gradient-to-b from-accent/80 to-accent/10 bg-clip-text text-transparent transition-opacity duration-300 group-hover:from-accent group-hover:to-primary sm:text-5xl"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="flex items-center gap-2.5">
        <Icon aria-hidden="true" className="size-4 shrink-0 text-accent" />
        <h3 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink">
          {category.title}
        </h3>
        {category.isPlaceholder ? <SampleBadge /> : null}
      </div>
      <ul className="col-span-2 flex flex-wrap gap-2 md:col-span-1">
        {category.skills.map((skill, i) => (
          <li
            key={`${skill.name}-${i}`}
            className="rounded-md border border-line bg-white/[0.025] px-2.5 py-1 text-xs text-ink transition duration-200 hover:border-accent/70 hover:bg-accent/5 sm:text-sm"
          >
            {skill.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
