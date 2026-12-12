import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
  /** Adds a gentle lift on hover. Use for cards that are scanned, not read. */
  interactive?: boolean;
  /** Set false for cards with full-bleed media. */
  padded?: boolean;
}

export function Card({
  children,
  className,
  as: Element = "div",
  interactive = false,
  padded = true,
}: CardProps) {
  return (
    <Element
      className={cn(
        "glow-card hud rounded-2xl border border-line bg-card/50 shadow-card",
        padded && "p-6",
        interactive &&
          "transition duration-300 hover:border-accent/60 hover:shadow-lift motion-safe:hover:-translate-y-1",
        className,
      )}
    >
      {children}
    </Element>
  );
}
