import { MediaImage } from "@/components/ui/MediaImage";

const highlights = [
  {
    src: "/images/education/bsit-sti-lipa/highlight-01.jpg",
    alt: "BSIT President recognition graphic featuring a GWA of 1.19",
  },
  {
    src: "/images/education/bsit-sti-lipa/highlight-02.jpg",
    alt: "BSIT Chairman recognition graphic for second semester, GWA 1.23 and cumulative GWA 1.21",
  },
  {
    src: "/images/education/bsit-sti-lipa/highlight-03.jpg",
    alt: "Third year first semester recognition graphic, GWA 1.07 and cumulative GWA 1.18",
  },
  {
    src: "/images/education/bsit-sti-lipa/highlight-04.jpg",
    alt: "Second year second semester recognition graphic, GWA 1.16 and cumulative GWA 1.21",
  },
];

export function EducationHighlights() {
  const strip = (duplicate = false) => (
    <ul aria-hidden={duplicate || undefined} className="flex shrink-0 gap-3 pr-3">
      {highlights.map((highlight) => (
        <li
          key={highlight.src}
          className="relative h-40 w-56 shrink-0 overflow-hidden rounded-xl border border-line bg-surface sm:h-48 sm:w-72"
        >
          <MediaImage
            image={{ src: highlight.src, alt: highlight.alt }}
            placeholderLabel="Academic achievement"
            sizes="288px"
          />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="Education visual highlights" className="space-y-4">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
        Visual highlights
      </p>
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_5%,#000_95%,transparent)] motion-reduce:overflow-x-auto">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
          {strip()}
          {strip(true)}
        </div>
      </div>
    </section>
  );
}
