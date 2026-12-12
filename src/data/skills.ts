import type { SkillCategory } from "@/types/portfolio";

const skills = (...names: string[]) => names.map((name) => ({ name }));

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages and backend",
    description: "Programming languages and server-side technologies I use.",
    icon: "code",
    skills: skills(
      "Java",
      "JavaScript",
      "TypeScript",
      "PHP",
      "C#",
      "Python",
      "SQL",
      "Node.js",
    ),
  },
  {
    id: "frontend",
    title: "Frontend development",
    description: "Interfaces, styling, and client-side tooling.",
    icon: "layout",
    skills: skills(
      "HTML",
      "CSS",
      "React",
      "Next.js",
      "React Native",
      "Tailwind CSS",
      "Bootstrap",
      "Vite",
    ),
  },
  {
    id: "databases",
    title: "Databases",
    description: "Data storage and platforms.",
    icon: "database",
    skills: skills("MySQL", "PostgreSQL", "SQLite", "Expo SQLite", "Supabase"),
  },
  {
    id: "tools",
    title: "Development tools",
    description: "Editors and version control.",
    icon: "wrench",
    skills: skills(
      "Git",
      "GitHub",
      "VS Code",
      "pnpm",
      "Expo",
      "Discord",
      "Microsoft Teams",
      "NetBeans",
      "Unity",
      "Unity Hub",
    ),
  },
  {
    id: "ai-machine-learning",
    title: "AI and Machine Learning",
    description: "AI frameworks and development assistants.",
    icon: "layers",
    skills: skills("TensorFlow", "Claude Code", "Codex"),
  },
  {
    id: "other",
    title: "Mobile and other skills",
    description: "Mobile development, 3D modeling, and enterprise systems.",
    icon: "layers",
    skills: skills(
      "Android (Java/XML)",
      "React Native",
      "Expo",
      "Vercel",
      "Blender (3D modeling)",
      "SAP S/4HANA",
    ),
  },
];
