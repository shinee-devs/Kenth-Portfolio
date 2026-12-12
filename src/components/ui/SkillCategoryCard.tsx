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

export function SkillCategoryCard({ category }: { category: SkillCategory }) {
  const Icon = icons[category.icon];

  return (
    <div className="h-full border-t border-accent/30 pt-4">
      <div className="mb-4 flex items-center gap-2.5">
        <Icon aria-hidden="true" className="size-4 text-accent" />
        <h3 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-muted">
          {category.title}
        </h3>
        {category.isPlaceholder ? <SampleBadge /> : null}
      </div>
      <ul className="flex flex-wrap gap-2">
        {category.skills.map((skill, index) => (
          <li
            key={`${skill.name}-${index}`}
            className="rounded-md border border-line bg-white/[0.025] px-2.5 py-1 text-xs text-ink transition duration-200 hover:border-accent/70 hover:bg-accent/5 sm:text-sm"
          >
            {skill.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
