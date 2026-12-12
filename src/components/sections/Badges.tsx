import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import { BadgeCard } from "@/components/ui/BadgeCard";
import { Section } from "@/components/ui/Section";
import { badges } from "@/data";

export function Badges() {
  if (badges.length === 0) return null;

  return (
    <Section
      id="badges"
      eyebrow="07 / Badges"
      title="Digital *badges*"
      description="Skill badges earned through learning programs."
      tone="alt"
    >
      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {badges.map((badge) => (
          <StaggerItem key={badge.id} className="h-full">
            <BadgeCard badge={badge} />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
