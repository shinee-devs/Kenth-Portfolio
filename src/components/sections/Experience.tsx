import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import { TimelineLine } from "@/components/animations/TimelineLine";
import { ExperienceCard } from "@/components/ui/ExperienceCard";
import { Section } from "@/components/ui/Section";
import { experience } from "@/data";

export function Experience() {
  return (
    <Section
      id="experience" eyebrow="04 / Experience"
      title="Leadership and *experience*"
      description="Roles where I have led and supported teams."
    >
      <Stagger className="max-w-3xl">
        <ol className="relative ml-2">
          <TimelineLine />
          {experience.map((item) => (
            <StaggerItem
              as="li"
              key={item.id}
              className="relative pb-10 pl-8 last:pb-0"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[5px] top-7 size-[11px] rounded-full border-2 border-primary bg-background"
              />
              <ExperienceCard item={item} />
            </StaggerItem>
          ))}
        </ol>
      </Stagger>
    </Section>
  );
}
