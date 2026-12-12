import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import { EducationCard } from "@/components/ui/EducationCard";
import { Section } from "@/components/ui/Section";
import { education } from "@/data";

export function Education() {
  return (
    <Section
      id="education" eyebrow="05 / Education"
      title="*Education*"
      description="Formal study and academic recognition."
      tone="alt"
    >
      <Stagger className="grid max-w-3xl gap-6">
        {education.map((item) => (
          <StaggerItem key={item.id} className="h-full">
            <EducationCard item={item} />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
