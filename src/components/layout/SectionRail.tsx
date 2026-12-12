"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { useActiveSection } from "@/lib/use-active-section";

interface SectionRailProps {
  sections: { id: string; label: string }[];
}

/** Slim dot navigation on the right edge of wide screens, showing where you are on the page. */
export function SectionRail({ sections }: SectionRailProps) {
  const pathname = usePathname();
  const active = useActiveSection(sections.map((section) => section.id));

  if (pathname !== "/") return null;

  return (
    <nav
      aria-label="Page sections"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 xl:block"
    >
      <ul className="flex flex-col items-end gap-3">
        {sections.map((section) => {
          const isActive = active === section.id;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-label={section.label}
                aria-current={isActive ? "location" : undefined}
                className="group flex items-center gap-3 py-0.5"
              >
                <span className="rounded-md border border-line bg-card px-2 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ink opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  {section.label}
                </span>
                <span
                  className={cn(
                    "block h-1.5 rounded-full transition-all duration-300",
                    isActive ? "w-6 bg-accent" : "w-1.5 bg-subtle/60 group-hover:bg-accent",
                  )}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
