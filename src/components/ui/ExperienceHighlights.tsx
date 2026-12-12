import { MediaImage } from "@/components/ui/MediaImage";

const highlights = [
  { title: "Media team gathering", alt: "Media team together at a café" },
  { title: "Team at the court", alt: "Media team group photo in the school gym" },
  { title: "Team dinner", alt: "Media team sharing a meal" },
  { title: "Team celebration", alt: "Media team celebrating together" },
  { title: "Creative work session", alt: "Team gathered around a creative project" },
  { title: "Recognition ceremony", alt: "Team celebrating at a school ceremony" },
  { title: "Ceremony group photo", alt: "Media team posing together at a ceremony" },
  { title: "Campus event", alt: "Media team at a campus event" },
  { title: "Celebrating together", alt: "Team celebrating with flowers at a school event" },
  { title: "Event team", alt: "Media team with classmates after an event" },
  { title: "Behind the scenes", alt: "Media team gathered in a classroom" },
  { title: "Team portrait", alt: "Media team posing together" },
  { title: "Campus community", alt: "Students and media team at a campus gathering" },
  { title: "Welcome event", alt: "Media team gathered at a welcome event" },
  { title: "Holiday gathering", alt: "Media team celebrating beside a Christmas tree" },
  { title: "College fair", alt: "Media team at a college fair exhibit" },
].map((highlight, index) => ({
  ...highlight,
  src: `/images/experience/vice-president/highlight-${String(index + 1).padStart(2, "0")}.jpeg`,
}));

export function ExperienceHighlights() {
  const strip = (duplicate = false) => (
    <ul
      aria-hidden={duplicate || undefined}
      className="flex shrink-0 gap-3 pr-3"
    >
      {highlights.map((highlight) => (
        <li
          key={highlight.src}
          className="relative h-32 w-56 shrink-0 overflow-hidden rounded-xl border border-line bg-surface sm:h-40 sm:w-72"
        >
          <MediaImage
            image={{ src: highlight.src, alt: highlight.alt }}
            placeholderLabel={highlight.title}
            sizes="288px"
          />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="Vice President's visual highlights" className="space-y-4">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
        Vice President’s visual highlights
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
