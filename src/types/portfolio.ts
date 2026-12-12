/** Shared building blocks */
export interface ImageAsset {
  /** Path under /public, e.g. "/images/profile.jpg" */
  src: string;
  alt: string;
  objectFit?: "cover" | "contain";
  objectPosition?: string;
}

export interface DocumentAsset {
  /** Path under /public, e.g. "/documents/resume.pdf" */
  href: string;
  label: string;
}

export interface ProjectGalleryImage {
  id: string;
  title: string;
  caption?: string;
  image: ImageAsset;
}

/** Marks sample content. Remove the flag (or the record) when real content is added. */
export interface Placeholderable {
  isPlaceholder?: boolean;
}

/** Navigation */
export interface NavItem {
  label: string;
  /** Hash link to the first section the item covers */
  href: string;
  /** Section ids that keep this item highlighted while scrolling */
  sectionIds: readonly string[];
  children?: NavItem[];
}

/** Profile */
export type SocialPlatform =
  | "email"
  | "github"
  | "linkedin"
  | "instagram"
  | "facebook"
  | "website";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
  /** Short text shown instead of the raw URL, e.g. "@username" */
  handle?: string;
}

export interface Profile {
  name: string;
  initials: string;
  title: string;
  about: {
    introduction: string;
  };
  ribbonWords?: string[];
  image?: ImageAsset;
  resume?: DocumentAsset;
  email: string;
  socials: SocialLink[];
}

/** Skills */
export type SkillCategoryIcon =
  | "code"
  | "layout"
  | "server"
  | "database"
  | "wrench"
  | "layers";

export interface Skill {
  name: string;
}

export interface SkillCategory extends Placeholderable {
  id: string;
  title: string;
  description: string;
  icon: SkillCategoryIcon;
  skills: Skill[];
}

/** Projects */
export interface Project extends Placeholderable {
  id: string;
  title: string;
  summary?: string;
  recognition?: string;
  description: string;
  thumbnail?: ImageAsset;
  gallery?: ProjectGalleryImage[];
  /** Year or period, e.g. "2026" */
  period?: string;
  status?: string;
  technologies?: string[];
  repoUrl?: string;
  liveUrl?: string;
  /** Internal route or URL for a longer write-up */
  detailsUrl?: string;
}

/** Education */
export interface Education extends Placeholderable {
  id: string;
  institution: string;
  qualification: string;
  period: string;
  details: string[];
  semesterResults?: { year: string; semester: string; gwa: string }[];
  cumulativeGwa?: string;
  distinctions?: string[];
}

/** Experience */
export interface Experience extends Placeholderable {
  id: string;
  organization: string;
  position: string;
  period?: string;
  responsibilities: string[];
  contributions?: string[];
  technologies?: string[];
}

/** Certifications */
export interface Certification extends Placeholderable {
  id: string;
  name: string;
  issuer?: string;
  date?: string;
  credentialId?: string;
  credentialUrl?: string;
  document?: DocumentAsset;
  image?: ImageAsset;
}

/** Achievements */
export interface Achievement extends Placeholderable {
  id: string;
  competition: string;
  title: string;
  placement: string;
  issuer: string;
  date?: string;
  description: string;
  sourceUrl?: string;
  image?: ImageAsset;
}

/** Highlights: animated stats strip */
export interface Highlight {
  id: string;
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
}

/** Photo slideshow in the Achievements section */
export interface AchievementPhoto {
  id: string;
  competition: string;
  caption?: string;
  /** Leave out until you have the photo: a placeholder is shown instead */
  image?: ImageAsset;
}

/** Digital badges */
export interface Badge extends Placeholderable {
  id: string;
  name: string;
  issuer: string;
  /** e.g. "Trained" */
  level?: string;
  date?: string;
  image: ImageAsset;
  /** Link to the badge on the issuer's verification page */
  verifyUrl?: string;
}
