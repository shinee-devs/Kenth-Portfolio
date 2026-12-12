import { certifications, experience, profile, projects } from "@/data";
import type { PaletteItem } from "@/components/ui/CommandPalette";

export const railSections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certificates" },
  { id: "badges", label: "Badges" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export function buildPaletteItems(): PaletteItem[] {
  const items: PaletteItem[] = [
    ...railSections.map((section) => ({
      id: `go-${section.id}`,
      label: section.label,
      group: "Go to",
      href: `#${section.id}`,
    })),
    ...projects.map((project) => ({
      id: `project-${project.id}`,
      label: project.title,
      group: "Projects",
      href: `/projects/${project.id}`,
      keywords: project.summary,
    })),
    ...experience.map((item) => ({
      id: `experience-${item.id}`,
      label: `${item.position}, ${item.organization}`,
      group: "Experience",
      href: `/experience/${item.id}`,
    })),
    ...certifications.map((item) => ({
      id: `certificate-${item.id}`,
      label: item.name,
      group: "Certificates",
      href: `/certifications/${item.id}`,
    })),
    {
      id: "email",
      label: "Send an email",
      group: "Links",
      href: `mailto:${profile.email}`,
      keywords: "contact hello gmail",
    },
  ];

  if (profile.resume) {
    items.push({
      id: "resume",
      label: "Download resume",
      group: "Links",
      href: profile.resume.href,
      download: true,
      keywords: "cv pdf",
    });
  }

  for (const social of profile.socials) {
    items.push({
      id: `social-${social.platform}`,
      label: social.label,
      group: "Links",
      href: social.href,
      external: true,
    });
  }

  return items;
}
