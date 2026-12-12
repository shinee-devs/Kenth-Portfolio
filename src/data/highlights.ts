import type { Highlight } from "@/types/portfolio";
import { achievements } from "./achievements";
import { certifications } from "./certifications";
import { projects } from "./projects";

/** Stats shown under the hero. Counts that follow other data files update automatically. */
export const highlights: Highlight[] = [
  { id: "gwa", value: 1.17, decimals: 2, label: "Cumulative GWA" },
  {
    id: "achievements",
    value: new Set(achievements.map(({ competition }) => competition)).size,
    label: "Competition recognitions",
  },
  { id: "projects", value: projects.length, label: "Featured projects" },
  { id: "certificates", value: certifications.length, label: "Certificates earned" },
];
