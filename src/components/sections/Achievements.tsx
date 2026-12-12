import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import { AchievementCard } from "@/components/ui/AchievementCard";
import { Section } from "@/components/ui/Section";
import { achievements } from "@/data";

export function Achievements() {
  return (
    <Section
      id="achievements" eyebrow="08 / Achievements"
      title="Notable *achievements*"
      description="Selected awards and competition results."
    >
      <Stagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {achievements.map((item) => (
          <StaggerItem key={item.id} className="h-full">
            <AchievementCard item={item} />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
