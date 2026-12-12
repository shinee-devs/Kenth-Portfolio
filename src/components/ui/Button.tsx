import { cn } from "@/lib/cn";
import type { ReactNode } from "react";
import { ExternalLink } from "./ExternalLink";

export type Variant = "primary" | "secondary";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode;
  className?: string;
}

type LinkButtonProps = BaseProps & {
  href: string;
  external?: boolean;
  download?: boolean;
};

type DisabledButtonProps = BaseProps & { href?: undefined };

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-medium transition duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:active:scale-100";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-white shadow-glow hover:bg-primary/90 motion-safe:hover:-translate-y-0.5",
  secondary:
    "border border-line bg-white/5 text-ink hover:border-accent hover:bg-white/10 motion-safe:hover:-translate-y-0.5",
};

export function buttonStyles(variant: Variant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

/**
 * Renders a link when `href` is given. Without `href` it renders a disabled
 * button, which is how the resume button appears until a file is added.
 */
export function Button(props: LinkButtonProps | DisabledButtonProps) {
  const { children, variant = "primary", icon, className } = props;
  const classes = cn(base, variants[variant], className);

  if (props.href === undefined) {
    return (
      <button type="button" disabled className={classes}>
        {icon}
        {children}
      </button>
    );
  }

  const content = (
    <>
      {icon}
      {children}
    </>
  );

  if (props.external) {
    return (
      <ExternalLink href={props.href} className={classes}>
        {content}
      </ExternalLink>
    );
  }

  return (
    <a
      href={props.href}
      download={props.download ? "" : undefined}
      className={classes}
    >
      {content}
    </a>
  );
}
