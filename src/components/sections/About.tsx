import { Reveal } from "@/components/animations/Reveal";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import { Section } from "@/components/ui/Section";
import { Terminal } from "@/components/ui/Terminal";
import { achievements, education, profile, projects } from "@/data";
import { buildTerminalScripts, terminalChips } from "@/lib/terminal-scripts";

export function About() {
  const scripts = buildTerminalScripts();
  const building = projects.filter((project) => project.status === "Ongoing development");
  const competitions = new Set(achievements.map((item) => item.competition)).size;
  const school = education[0];

  const now = [
    school && { label: "Studying", value: `${school.qualification}, ${school.institution}` },
    building.length > 0 && { label: "Building", value: building.map((project) => project.title).join(", ") },
    { label: "Competing", value: `${competitions} competitions and counting` },
  ].filter((row): row is { label: string; value: string } => Boolean(row));

  return (
    <Section
      id="about"
      eyebrow="01 / About"
      title="Curious about *what I do*?"
      description="Skip the scrolling and ask my terminal."
      tone="alt"
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <Stagger className="space-y-8">
          <StaggerItem>
            <p className="text-lg leading-relaxed text-muted sm:text-xl">
              {profile.about.introduction}
            </p>
          </StaggerItem>
          <StaggerItem>
            <dl className="border-t border-line">
              {now.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col gap-1 border-b border-line py-3 sm:flex-row sm:gap-6"
                >
                  <dt className="font-mono text-xs uppercase tracking-[0.16em] text-accent sm:w-28 sm:shrink-0 sm:pt-0.5">
                    {row.label}
                  </dt>
                  <dd className="text-sm text-ink">{row.value}</dd>
                </div>
              ))}
            </dl>
          </StaggerItem>
        </Stagger>
        <Reveal>
          <Terminal
            scripts={scripts}
            chips={terminalChips}
            email={profile.email}
            host={`${profile.name.split(" ")[0].toLowerCase()}@portfolio`}
          />
        </Reveal>
      </div>
    </Section>
  );
}
