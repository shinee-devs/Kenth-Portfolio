import type { Project } from "@/types/portfolio";

/**
 * Add `technologies`, `repoUrl`, `liveUrl`, `thumbnail`, or `detailsUrl`
 * to any project when you have them; the card shows whatever is present.
 */
export const projects: Project[] = [
  {
    id: "tindig-ai",
    title: "TINDIG.AI",
    period: "2026",
    recognition: "First Runner-Up · Winning MVP — DOST Hack4AProgress",
    summary:
      "A disaster-response decision-support prototype for prioritizing critical infrastructure restoration.",
    description:
      "A simulated municipal decision-support prototype for disaster preparedness and recovery. It identifies critical infrastructure, prioritizes restoration after verified incidents, and keeps LGU officials in control of incident verification and response decisions.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Radix UI",
      "Wouter",
      "TanStack Query",
      "pnpm",
    ],
    repoUrl: "https://github.com/devbynielll/TINDIG.AI",
    liveUrl: "https://tindig-ai.vercel.app",
    thumbnail: {
      src: "/images/projects/tindig-ai.png",
      alt: "TINDIG.AI presentation cover",
      objectFit: "contain",
    },
    gallery: [
      {
        id: "citizen-reports",
        title: "Citizen reports and incident submission",
        image: {
          src: "/images/projects/tindig-ai/01-citizen-reports.png",
          alt: "TINDIG.AI citizen dashboard, report list, and incident submission screens",
        },
      },
      {
        id: "report-location",
        title: "Incident location and report details",
        image: {
          src: "/images/projects/tindig-ai/02-report-location.png",
          alt: "TINDIG.AI report form with map-based incident location selection",
        },
      },
      {
        id: "overview",
        title: "Municipal overview dashboard",
        image: {
          src: "/images/projects/tindig-ai/03-overview.png",
          alt: "TINDIG.AI municipal overview dashboard with incident and infrastructure metrics",
        },
      },
      {
        id: "report-inbox",
        title: "Report inbox and LGU review",
        image: {
          src: "/images/projects/tindig-ai/04-report-inbox.png",
          alt: "TINDIG.AI report inbox for reviewing and verifying citizen reports",
        },
      },
      {
        id: "preparedness-brief",
        title: "Preparedness brief",
        image: {
          src: "/images/projects/tindig-ai/05-preparedness-brief.png",
          alt: "TINDIG.AI preparedness brief editor and generated municipal report",
        },
      },
      {
        id: "critical-infrastructure",
        title: "Critical infrastructure ranking",
        image: {
          src: "/images/projects/tindig-ai/06-critical-infrastructure.png",
          alt: "TINDIG.AI critical infrastructure rankings and impact analysis",
        },
      },
      {
        id: "infrastructure-network",
        title: "Infrastructure network",
        image: {
          src: "/images/projects/tindig-ai/07-network.png",
          alt: "TINDIG.AI infrastructure network map and simulated disruptions",
        },
      },
    ],
  },
  {
    id: "auscultaplus",
    title: "AUSCULTA+",
    period: "2026",
    recognition: "1st Place · Best in Capstone — STI College Lipa",
    summary:
      "A connected lung-health platform linking a patient app with tools for clinician review.",
    description:
      "An integrated lung-health platform connecting patients and pulmonologists through a mobile app, clinician dashboard, and shared secure backend. It supports respiratory recording workflows, appointments, messaging, longitudinal history, and clinician review with a clear separation from medical diagnosis.",
    technologies: [
      "React Native",
      "Expo",
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Drizzle ORM",
    ],
    repoUrl: "https://github.com/devbynielll/AUSCULTA-Platform",
    liveUrl: "https://auscultaplus.vercel.app",
    thumbnail: {
      src: "/images/projects/ausculta-plus.png",
      alt: "AUSCULTA+ smart vest and lung health application presentation",
      objectFit: "contain",
    },
    gallery: [
      {
        id: "splash-login",
        title: "Application splash and login",
        image: {
          src: "/images/projects/ausculta-plus/01-splash-login.png",
          alt: "AUSCULTA+ application splash and login screens",
        },
      },
      {
        id: "registration-dashboard",
        title: "Registration and dashboard",
        image: {
          src: "/images/projects/ausculta-plus/02-registration-dashboard.png",
          alt: "AUSCULTA+ registration and lung-health dashboard screens",
        },
      },
      {
        id: "recording-patient-info",
        title: "Breathing recording and patient information",
        image: {
          src: "/images/projects/ausculta-plus/03-recording-patient-info.png",
          alt: "AUSCULTA+ breathing recording and patient information screens",
        },
      },
      {
        id: "analysis-history",
        title: "Lung analysis and breathing history",
        image: {
          src: "/images/projects/ausculta-plus/04-analysis-history.png",
          alt: "AUSCULTA+ lung analysis result and breathing check history screens",
        },
      },
      {
        id: "healthcare-map-list",
        title: "Healthcare map and facility list",
        image: {
          src: "/images/projects/ausculta-plus/05-healthcare-map-list.png",
          alt: "AUSCULTA+ nearby healthcare map and facility list screens",
        },
      },
      {
        id: "facility-profile",
        title: "Facility details and user profile",
        image: {
          src: "/images/projects/ausculta-plus/06-facility-profile.png",
          alt: "AUSCULTA+ healthcare facility details and user profile screens",
        },
      },
    ],
  },
  {
    id: "catherines-portfolio",
    title: "Photographer Portfolio with CMS",
    period: "2026",
    summary:
      "An editorial photography portfolio with dynamic galleries and a content-management workflow.",
    description:
      "A professionally designed photography portfolio with an editorial visual style, dynamic galleries, smooth animations, and centralized content management for showcasing creative work and maintaining portfolio updates.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Lenis",
      "Custom CSS",
    ],
    liveUrl: "https://cthrnaquino.vercel.app",
    thumbnail: {
      src: "/images/projects/photographer-portfolio.png",
      alt: "Catherine Aquino photography portfolio website",
      objectFit: "contain",
    },
    gallery: [
      {
        id: "portraits",
        title: "Portrait collection",
        image: {
          src: "/images/projects/photographer-cms/01-portraits.png",
          alt: "Catherine Aquino photographer portfolio showing the portraits collection",
        },
      },
      {
        id: "landscapes",
        title: "Landscape collection",
        image: {
          src: "/images/projects/photographer-cms/02-landscapes.png",
          alt: "Catherine Aquino photographer portfolio showing the Success landscape collection",
        },
      },
      {
        id: "contact",
        title: "Contact page",
        image: {
          src: "/images/projects/photographer-cms/03-contact.png",
          alt: "Catherine Aquino photographer portfolio contact page",
        },
      },
    ],
  },
  {
    id: "arachnos",
    title: "ARACHNOS",
    period: "2025",
    recognition: "Regional Qualifier — DICT Philippine Startup Challenge X",
    summary:
      "An AI-enabled spider-robot concept for post-earthquake search and rescue.",
    status: "Ideation Phase · DICT Philippine Startup Challenge X Regional Qualifier",
    description:
      "ARACHNOS was not a developed product, but an ideation-phase project submitted to DICT Philippine Startup Challenge X. The concept proposed an AI-powered spider robot for post-earthquake search and rescue, using sensors, voice interaction, agile mobility, and real-time visual feedback to help locate survivors faster and reduce risk to responders. It qualified for the regional competition.",
    technologies: [
      "AI",
      "Robotics",
      "Computer Vision",
      "Search and Rescue",
    ],
    thumbnail: {
      src: "/images/projects/arachnos.png",
      alt: "ARACHNOS AI-powered spider robot concept",
      objectFit: "contain",
    },
  },
  {
    id: "pawndo",
    title: "Pawndo",
    period: "2026",
    summary:
      "Pawndo is an offline-first personal finance and budgeting application designed to make money management simple, organized, and accessible. It features a friendly cat-themed experience that helps users track their finances, manage budgets, and build better financial habits.",
    status: "Ongoing development",
    description:
      "Pawndo brings essential financial tools into one intuitive platform, allowing users to track transactions, manage multiple wallets, set budgets, monitor savings goals, and gain insights into their spending habits. Designed with an offline-first approach, it keeps financial records locally while supporting receipt attachments, reminders, and encrypted backups. Its friendly interface and PawPal assistant make managing money more engaging, accessible, and convenient.",
    technologies: [
      "React Native",
      "Expo SDK 58",
      "TypeScript",
      "Expo SQLite",
      "Expo Vector Icons",
    ],
  },
];
