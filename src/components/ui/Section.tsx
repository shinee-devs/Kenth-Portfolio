import { Reveal } from "@/components/animations/Reveal";
import { cn } from "@/lib/cn";
import type { ReactNode } from "react";
import { Container } from "./Container";

/** Words wrapped in *asterisks* are set in the italic serif accent face. */
function renderTitle(title: string) {
  return title
    .split(/(\*[^*]+\*)/g)
    .filter(Boolean)
    .map((part, index) =>
      part.startsWith("*") && part.endsWith("*") ? (
        <em key={index} className="pr-[0.04em] font-serif text-[1.12em] font-normal italic text-accent">
          {part.slice(1, -1)}
        </em>
      ) : (
        <span key={index}>{part}</span>
      ),
    );
}

interface SectionProps {
  id: string;
  title: string;
  /** Small technical label above the title, e.g. "03 / Projects" */
  eyebrow?: string;
  description?: string;
  /** "alt" uses the secondary background so adjacent sections stay distinct. */
  tone?: "default" | "alt";
  children: ReactNode;
}

export function Section({
  id,
  title,
  eyebrow,
  description,
  tone = "default",
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn(
        "relative py-20 md:py-28",
        tone === "alt" ? "bg-surface/80" : "bg-background/70",
      )}
    >
      {/* Hairline at the top with a light that sweeps across it now and then. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden bg-line">
        <span className="block h-px w-1/4 animate-sweep bg-gradient-to-r from-transparent via-accent to-transparent motion-reduce:hidden motion-reduce:animate-none" />
      </div>
      <Container>
        <Reveal className="max-w-3xl">
          {eyebrow ? (
            <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-accent">
              <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-primary to-accent" />
              {eyebrow}
            </p>
          ) : null}
          <h2
            id={`${id}-heading`}
            className="font-display text-3xl font-semibold tracking-tight text-ink transition-colors duration-300 hover:text-accent motion-reduce:transition-none sm:text-4xl lg:text-5xl"
          >
            {renderTitle(title)}
          </h2>
          {description ? (
            <p className="mt-4 text-lg leading-relaxed text-muted">{description}</p>
          ) : null}
        </Reveal>
        <div className="mt-12 md:mt-14">{children}</div>
      </Container>
    </section>
  );
}
