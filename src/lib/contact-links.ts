import type { Profile, SocialPlatform } from "@/types/portfolio";

export interface ContactLink {
  platform: SocialPlatform;
  label: string;
  href: string;
  /** Human-readable value shown beside the label */
  value: string;
  external: boolean;
}

/** Combines the profile email and social profiles into one list. */
export function getContactLinks(profile: Profile): ContactLink[] {
  const email: ContactLink = {
    platform: "email",
    label: "Gmail",
    href: `mailto:${profile.email}`,
    value: profile.email,
    external: false,
  };

  const socials = profile.socials.map<ContactLink>((social) => ({
    platform: social.platform,
    label: social.label,
    href: social.href,
    value: social.handle ?? social.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
    external: true,
  }));

  return [email, ...socials];
}
