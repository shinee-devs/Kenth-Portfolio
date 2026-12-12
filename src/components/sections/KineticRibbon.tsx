import { Asterisk } from "lucide-react";
import { profile } from "@/data";

/** Large, slow, slightly tilted words that drift across the page. Static for reduced motion. */
export function KineticRibbon() {
  const words = profile.ribbonWords ?? [];
  if (words.length === 0) return null;

  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className={`flex shrink-0 items-center gap-8 pr-8 sm:gap-10 sm:pr-10 ${hidden ? "motion-reduce:hidden" : ""}`}
    >
      {words.map((word) => (
        <li key={word} className="flex items-center gap-8 sm:gap-10">
          <span className="whitespace-nowrap bg-gradient-to-b from-ink to-accent/35 bg-clip-text font-display text-4xl font-semibold uppercase tracking-tight text-transparent sm:text-6xl lg:text-7xl">
            {word}
          </span>
          <Asterisk aria-hidden="true" className="size-6 shrink-0 text-primary sm:size-9" />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="What I do" className="relative overflow-hidden py-10 sm:py-14">
      <div className="-mx-6 -rotate-[1.2deg] border-y border-line bg-primary/[0.07] py-4 sm:py-5">
        <div className="overflow-hidden motion-reduce:overflow-x-auto">
          <div className="flex w-max animate-marquee [animation-duration:60s] hover:[animation-play-state:paused] motion-reduce:animate-none">
            {row(false)}
            {row(true)}
          </div>
        </div>
      </div>
    </section>
  );
}
