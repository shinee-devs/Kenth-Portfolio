import type { Profile } from "@/types/portfolio";

export const profile: Profile = {
  name: "Kenth Balajadia",
  initials: "KB",
  title: "Full-Stack Developer",
  about: {
    introduction:
      "Hi, I'm Kenth. I like turning rough ideas into software people actually enjoy using: web platforms, mobile apps, and the occasional AI-powered tool. I'm happiest when I'm learning something new, which is probably why I keep signing up for hackathons, coding contests, and cyber-defense exercises.",
  },
  image: {
    src: "/images/profile-2026.jpg",
    alt: "Kenth Russel S. Balajadia",
  },
  resume: { href: "/documents/resume.pdf", label: "Download resume" },
  email: "kenth.balajadia@gmail.com",
  socials: [
    {
      platform: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/kenth-russel-balajadia-19206a218/",
      handle: "Kenth Russel Balajadia",
    },
    {
      platform: "github",
      label: "GitHub",
      href: "https://github.com/shinee-devs",
      handle: "shinee-devs",
    },
    {
      platform: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/_shine.ia/",
      handle: "@_shine.ia",
    },
    {
      platform: "facebook",
      label: "Facebook",
      href: "https://www.facebook.com/kenthrussel.balajadia.39",
      handle: "Kenth Russel Balajadia",
    },
  ],
};
