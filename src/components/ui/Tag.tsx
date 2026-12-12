import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

export function Tag({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md bg-primary/15 px-2.5 py-1 text-xs font-medium text-accent",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Flags sample content that must be replaced before launch. */
export function SampleBadge() {
  return (
    <span className="inline-flex shrink-0 items-center rounded-md border border-dashed border-accent bg-transparent px-2 py-0.5 text-xs font-medium text-accent">
      Sample
    </span>
  );
}
