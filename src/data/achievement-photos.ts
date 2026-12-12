import type { AchievementPhoto } from "@/types/portfolio";

/**
 * Photos for the Achievements slideshow, in display order.
 * To add a photo: save it in public/images/achievements/ and add
 *   image: { src: "/images/achievements/codefest-2025.jpg", alt: "Describe the photo" }
 * to the entry. Add, remove, or reorder entries freely.
 */
export const achievementPhotos: AchievementPhoto[] = [
  {
    id: "college-fair-2026",
    competition: "College Fair 2026",
    caption: "Best in Research/Capstone — 1st Place | Best in Implementation — 2nd Place | Best in Communication — 2nd Place",
    image: {
      src: "/images/achievements/college-fair-best-research.jpeg",
      alt: "Best in Research award photo from College Fair 2026",
    },
  },
  {
    id: "college-fair-pitch",
    competition: "College Fair 2026",
    caption: "Best in Symposium/Pitch Presenter — 1st Place",
    image: {
      src: "/images/achievements/college-fair-symposium-pitch.jpeg",
      alt: "Best in Symposium/Pitch Presenter award photo from College Fair 2026",
    },
  },
  {
    id: "hack4aprogress",
    competition: "DOST Hack4AProgress",
    caption: "First Runner-Up, RSTW Hack4AProgress",
    image: {
      src: "/images/achievements/dost-hack4aprogress-winner.jpeg",
      alt: "TINDIG.AI team receiving a Hack4AProgress award",
    },
  },
  {
    id: "hack4aprogress-stage",
    competition: "DOST Hack4AProgress",
    caption: "Team presentation at Hack4AProgress",
    image: {
      src: "/images/achievements/dost-hack4aprogress-stage.jpeg",
      alt: "Kenth Russel Balajadia presenting at Hack4AProgress",
    },
  },
  {
    id: "codefest",
    competition: "CodeFest",
    caption: "First Place · 2024–2025, 2025–2026, and 2026–2027",
    image: {
      src: "/images/achievements/codefest.jpg",
      alt: "CodeFest champions with faculty members",
    },
  },
  {
    id: "tron-cup",
    competition: "TRON CUP Cyber Defense Exercise Qualifiers",
    caption: "First Place",
    image: {
      src: "/images/achievements/tron-cyber-defense.jpg",
      alt: "TRON CUP Cyber Defense Exercise qualifier team",
    },
  },
  {
    id: "psc-x",
    competition: "DICT Philippine Startup Challenge X",
    caption: "Regional Qualifier, CALABARZON",
    image: {
      src: "/images/achievements/philippine-startup-challenge-x.jpeg",
      alt: "DICT Philippine Startup Challenge X team presentation",
    },
  },
  {
    id: "hackforgov-5",
    competition: "DICT Hack4GOV 5",
    caption: "Regional Qualifier, Capture-the-Flag",
    image: {
      src: "/images/achievements/dict-hack4gov-5.jpeg",
      alt: "DICT Hack4GOV 5 regional qualifier team",
    },
  },
];
