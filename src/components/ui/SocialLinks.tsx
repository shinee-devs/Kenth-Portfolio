import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import type { ContactLink } from "@/lib/contact-links";
import { SocialIcon, socialTint } from "./BrandIcons";
import { ExternalLink } from "./ExternalLink";

/** Square icon-only button. */
export function SocialIconLink({ link, className }: { link: ContactLink; className?: string }) {
  const classes = cn(
    "grid size-11 place-items-center rounded-lg border border-line bg-white/5 text-muted transition duration-200 hover:border-accent/60 hover:bg-white/10 motion-safe:hover:-translate-y-0.5",
    socialTint[link.platform].self,
    className,
  );
  const icon = <SocialIcon platform={link.platform} className="size-5" />;

  return link.external ? (
    <ExternalLink href={link.href} aria-label={link.label} className={classes}>
      {icon}
    </ExternalLink>
  ) : (
    <a href={link.href} aria-label={link.label} className={classes}>
      {icon}
    </a>
  );
}

/** Larger card with the account name and handle. */
export function SocialCard({ link }: { link: ContactLink }) {
  const classes =
    "group flex flex-col gap-5 rounded-2xl border border-line bg-card/50 p-5 shadow-card transition duration-300 hover:border-accent/60 hover:shadow-lift motion-safe:hover:-translate-y-1";
  const content = (
    <>
      <div className="flex items-center justify-between">
        <span
          className={cn(
            "grid size-11 place-items-center rounded-lg bg-primary/15 text-accent transition group-hover:bg-white/10",
            socialTint[link.platform].group,
          )}
        >
          <SocialIcon platform={link.platform} className="size-5" />
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 text-subtle transition group-hover:text-accent"
        />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-ink">{link.label}</p>
        <p className="mt-0.5 truncate text-sm text-muted">{link.value}</p>
      </div>
    </>
  );

  return link.external ? (
    <ExternalLink href={link.href} className={classes}>
      {content}
    </ExternalLink>
  ) : (
    <a href={link.href} className={classes}>
      {content}
    </a>
  );
}
