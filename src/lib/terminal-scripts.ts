import {
  achievements,
  badges,
  certifications,
  education,
  experience,
  profile,
  projects,
  skillCategories,
} from "@/data";

export interface TerminalLine {
  text: string;
  href?: string;
  external?: boolean;
  download?: boolean;
  tone?: "accent" | "muted";
}

export type TerminalScripts = Record<string, TerminalLine[]>;

/** Everything the terminal can say, built from the same data files as the rest of the site. */
export function buildTerminalScripts(): TerminalScripts {
  const uniqueCompetitions = Array.from(
    new Map(achievements.map((item) => [item.competition, item])).values(),
  );
  const school = education[0];
  const scripts: TerminalScripts = {
    whoami: [
      { text: profile.name, tone: "accent" },
      { text: profile.title },
      ...(school ? [{ text: `${school.qualification}, ${school.institution}`, tone: "muted" as const }] : []),
      { text: 'Type "help" to see what else I can show you.', tone: "muted" },
    ],
    skills: skillCategories.map((category) => ({
      text: `${category.title}: ${category.skills.map((skill) => skill.name).join(", ")}`,
    })),
    projects: projects.flatMap((project) => [
      { text: `→ ${project.title} (${project.period ?? "n/a"})`, href: `/projects/${project.id}`, tone: "accent" as const },
      { text: `  ${project.summary ?? project.description}`, tone: "muted" as const },
    ]),
    experience: experience.map((item) => ({
      text: `→ ${item.position}, ${item.organization} (${item.period ?? "n/a"})`,
      href: `/experience/${item.id}`,
    })),
    education: education.map((item) => ({
      text: `→ ${item.qualification}, ${item.institution} (${item.period})`,
    })),
    achievements: uniqueCompetitions.map((item) => ({
      text: `→ ${item.competition}: ${item.placement}`,
    })),
    certificates: certifications.map((item) => ({
      text: `→ ${item.name}`,
      href: `/certifications/${item.id}`,
    })),
    badges: badges.map((item) => ({
      text: `→ ${item.issuer}: ${item.name}${item.level ? ` (${item.level})` : ""}`,
      href: item.verifyUrl,
      external: Boolean(item.verifyUrl),
    })),
    contact: [
      { text: `Email: ${profile.email}`, href: `mailto:${profile.email}`, tone: "accent" },
      ...profile.socials.map((social) => ({
        text: `${social.label}: ${social.handle ?? social.href}`,
        href: social.href,
        external: true,
      })),
    ],
  };

  if (profile.resume) {
    scripts.resume = [
      { text: `→ ${profile.resume.label} (PDF)`, href: profile.resume.href, download: true, tone: "accent" },
    ];
  }

  return scripts;
}

export const terminalChips = ["whoami", "skills", "projects", "achievements", "contact"];
