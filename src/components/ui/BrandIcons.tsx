import { Globe, Mail } from "lucide-react";
import type { SocialPlatform } from "@/types/portfolio";

interface IconProps {
  className?: string;
}

/** lucide-react no longer ships brand icons, so these outline marks are inlined. */
function Outline({ className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export function SocialIcon({
  platform,
  className,
}: IconProps & { platform: SocialPlatform }) {
  switch (platform) {
    case "github":
      return (
        <Outline className={className}>
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
        </Outline>
      );
    case "linkedin":
      return (
        <Outline className={className}>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </Outline>
      );
    case "instagram":
      return (
        <Outline className={className}>
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </Outline>
      );
    case "facebook":
      return (
        <Outline className={className}>
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </Outline>
      );
    case "email":
      return <Mail aria-hidden="true" className={className} strokeWidth={1.8} />;
    default:
      return <Globe aria-hidden="true" className={className} strokeWidth={1.8} />;
  }
}

/** Soft brand tint shown on hover so each account is recognisable. */
export const socialTint: Record<SocialPlatform, { self: string; group: string }> = {
  email: { self: "hover:text-[#ff9a8f]", group: "group-hover:text-[#ff9a8f]" },
  github: { self: "hover:text-white", group: "group-hover:text-white" },
  linkedin: { self: "hover:text-[#6db6f0]", group: "group-hover:text-[#6db6f0]" },
  instagram: { self: "hover:text-[#f58fb6]", group: "group-hover:text-[#f58fb6]" },
  facebook: { self: "hover:text-[#7fa8ff]", group: "group-hover:text-[#7fa8ff]" },
  website: { self: "hover:text-accent", group: "group-hover:text-accent" },
};
