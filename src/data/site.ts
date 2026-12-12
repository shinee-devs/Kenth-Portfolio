/** Site-wide SEO configuration. */
export const siteConfig = {
  name: "Kenth Russel S. Balajadia",
  title: "Kenth Balajadia | Full-Stack Developer",
  description:
    "Portfolio of Kenth Russel S. Balajadia, a BS Information Technology student at STI College Lipa building full-stack, Android, and database projects.",
  /** Set NEXT_PUBLIC_SITE_URL in Vercel once a domain is connected. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_PH",
  /** Switch to true when the site is deployed and ready to be found in search. */
  indexable: false,
} as const;
