import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import { Section } from "@/components/ui/Section";
import { SkillRow } from "@/components/ui/SkillRow";
import { skillCategories } from "@/data";

export function Skills() {
  return (
    <Section
      id="skills" eyebrow="03 / Skills"
      title="Technical *skills*"
      description="A quick snapshot of the tools I use across the stack."
      tone="alt"
    >
      <Stagger>
        <ol className="border-b border-line">
          {skillCategories.map((category, index) => (
            <StaggerItem as="li" key={category.id}>
              <SkillRow category={category} index={index} />
            </StaggerItem>
          ))}
        </ol>
      </Stagger>
    </Section>
  );
}
