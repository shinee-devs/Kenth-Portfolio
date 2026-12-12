import { StackCard, StackedList } from "@/components/animations/StackedList";
import { ProjectStackCard } from "@/components/ui/ProjectStackCard";
import { Section } from "@/components/ui/Section";
import { projects } from "@/data";

const latestYear = (period?: string) => {
  const years = period?.match(/\d{4}/g);
  return Number(years?.[years.length - 1] ?? 0);
};

export function Projects() {
  const orderedProjects = [...projects].sort(
    (first, second) => latestYear(second.period) - latestYear(first.period),
  );
  const arachnosIndex = orderedProjects.findIndex((project) => project.id === "arachnos");
  const pawndoIndex = orderedProjects.findIndex((project) => project.id === "pawndo");

  if (arachnosIndex !== -1 && pawndoIndex !== -1) {
    const arachnos = orderedProjects[arachnosIndex];
    orderedProjects[arachnosIndex] = orderedProjects[pawndoIndex];
    orderedProjects[pawndoIndex] = arachnos;
  }

  return (
    <Section
      id="projects" eyebrow="02 / Projects"
      title="Featured *projects*"
      description="Scroll through a few projects, then open any of them for the full overview."
      tone="default"
    >
      <StackedList>
        {orderedProjects.map((project, index) => (
          <StackCard key={project.id} index={index} count={orderedProjects.length}>
            <ProjectStackCard project={project} index={index} />
          </StackCard>
        ))}
      </StackedList>
    </Section>
  );
}
