import { BadgeCheck, FileText } from "lucide-react";
import type { Certification } from "@/types/portfolio";
import { Card } from "./Card";
import { ExternalLink } from "./ExternalLink";
import { MediaImage } from "./MediaImage";
import { SampleBadge } from "./Tag";

const linkClass =
  "inline-flex min-h-11 items-center gap-1.5 text-primary transition hover:text-ink";

export function CertificationCard({ item }: { item: Certification }) {
  const hasLinks = item.credentialUrl || item.document;

  return (
    <Card as="article" className="flex h-full flex-col">
      {item.image ? (
        <div className="relative -mx-6 -mt-6 mb-5 aspect-[16/10] overflow-hidden rounded-t-2xl border-b border-line">
          <MediaImage
            image={item.image}
            placeholderLabel="Certificate image placeholder"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      ) : null}
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-lavender text-primary">
          <BadgeCheck aria-hidden="true" className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-lg font-medium text-ink">{item.name}</h3>
            {item.isPlaceholder ? <SampleBadge /> : null}
          </div>
          {item.issuer || item.date ? (
            <p className="mt-1 text-sm text-muted">
              {[item.issuer, item.date].filter(Boolean).join(" · ")}
            </p>
          ) : null}
          {item.credentialId ? (
            <p className="mt-1 text-sm text-muted">Credential ID: {item.credentialId}</p>
          ) : null}
        </div>
      </div>
      {hasLinks ? (
        <div className="mt-auto flex flex-wrap gap-x-5 pt-4 text-sm font-medium">
          {item.credentialUrl ? (
            <ExternalLink href={item.credentialUrl} className={linkClass}>
              <BadgeCheck aria-hidden="true" className="size-4" />
              Verify credential
            </ExternalLink>
          ) : null}
          {item.document ? (
            <ExternalLink href={item.document.href} className={linkClass}>
              <FileText aria-hidden="true" className="size-4" />
              {item.document.label}
            </ExternalLink>
          ) : null}
        </div>
      ) : null}
    </Card>
  );
}
