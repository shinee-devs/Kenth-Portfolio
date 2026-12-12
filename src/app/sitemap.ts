import type { MetadataRoute } from "next";
import { certifications, education, experience, projects, siteConfig } from "@/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const detailUrls = [
    ...projects.map(({ id }) => `/projects/${id}`),
    ...experience.map(({ id }) => `/experience/${id}`),
    ...education.map(({ id }) => `/education/${id}`),
    ...certifications.map(({ id }) => `/certifications/${id}`),
  ];

  return [
    { url: siteConfig.url },
    ...detailUrls.map((path) => ({ url: new URL(path, siteConfig.url).toString() })),
  ];
}
