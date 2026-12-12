"use client";

import { AnimatePresence, motion } from "motion/react";
import { BadgeCheck, ChevronLeft, ChevronRight, FileText, Maximize2 } from "lucide-react";
import { useMemo, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import type { Certification } from "@/types/portfolio";
import { ExternalLink } from "./ExternalLink";
import { ImageLightbox } from "./ImageLightbox";
import { MediaImage } from "./MediaImage";

export interface CertificateGroup {
  id: string;
  label: string;
  items: Certification[];
}

const meta = (item: Certification) => [item.issuer, item.date].filter(Boolean).join(" · ");

const linkClass =
  "inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent transition hover:text-ink";

/**
 * One compact viewer instead of a long page of cards: a big preview on one side,
 * a scrollable list on the other, tabs to switch between groups.
 */
export function CertificateViewer({ groups }: { groups: CertificateGroup[] }) {
  const [groupId, setGroupId] = useState(groups[0]?.id ?? "");
  const [selection, setSelection] = useState<Record<string, string>>({});
  const [zoomed, setZoomed] = useState(false);

  const group = groups.find((item) => item.id === groupId) ?? groups[0];
  const items = useMemo(() => group?.items ?? [], [group]);
  const selectedId = selection[group?.id ?? ""] ?? items[0]?.id;
  const index = Math.max(0, items.findIndex((item) => item.id === selectedId));
  const current = items[index];

  if (!group || !current) return null;

  const select = (id: string) => setSelection((value) => ({ ...value, [group.id]: id }));
  const step = (direction: number) =>
    select(items[(index + direction + items.length) % items.length].id);

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      step(1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      step(-1);
    }
  };

  const nav =
    "absolute top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-background/70 text-ink transition hover:bg-primary";

  return (
    <div>
      <div role="tablist" aria-label="Certificate groups" className="mb-5 flex flex-wrap gap-2">
        {groups.map((item) => {
          const active = item.id === group.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setGroupId(item.id)}
              className={cn(
                "inline-flex min-h-11 items-center gap-2 rounded-lg border px-4 text-sm font-medium transition",
                active
                  ? "border-accent/60 bg-primary/20 text-ink"
                  : "border-line bg-white/5 text-muted hover:border-accent/40 hover:text-ink",
              )}
            >
              {item.label}
              <span className="rounded-md bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-muted">
                {item.items.length}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-6">
        <div onKeyDown={onKeyDown}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface shadow-lift">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <MediaImage
                  image={current.image}
                  placeholderLabel="Certificate preview"
                  sizes="(min-width: 1024px) 660px, 100vw"
                  objectFit="contain"
                />
              </motion.div>
            </AnimatePresence>

            {current.image ? (
              <button
                type="button"
                aria-label="View certificate full screen"
                onClick={() => setZoomed(true)}
                className="absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-lg border border-line bg-background/70 text-ink transition hover:bg-primary"
              >
                <Maximize2 aria-hidden="true" className="size-4" />
              </button>
            ) : null}

            {items.length > 1 ? (
              <>
                <button type="button" aria-label="Previous certificate" onClick={() => step(-1)} className={cn(nav, "left-3")}>
                  <ChevronLeft aria-hidden="true" className="size-5" />
                </button>
                <button type="button" aria-label="Next certificate" onClick={() => step(1)} className={cn(nav, "right-3")}>
                  <ChevronRight aria-hidden="true" className="size-5" />
                </button>
              </>
            ) : null}
          </div>

          <div className="mt-4 flex flex-wrap items-start justify-between gap-x-6 gap-y-2" aria-live="polite">
            <div className="min-w-0">
              <h3 className="text-lg font-semibold tracking-tight text-ink">{current.name}</h3>
              {meta(current) ? <p className="mt-1 text-sm text-muted">{meta(current)}</p> : null}
              {current.credentialId ? (
                <p className="mt-1 text-sm text-muted">
                  Credential ID: <span className="font-mono text-ink">{current.credentialId}</span>
                </p>
              ) : null}
            </div>
            <p className="font-mono text-xs text-muted" aria-hidden="true">
              {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </p>
          </div>
          {current.credentialUrl || current.document ? (
            <div className="mt-1 flex flex-wrap gap-x-5">
              {current.credentialUrl ? (
                <ExternalLink href={current.credentialUrl} className={linkClass}>
                  <BadgeCheck aria-hidden="true" className="size-4" />
                  Verify credential
                </ExternalLink>
              ) : null}
              {current.document ? (
                <ExternalLink href={current.document.href} className={linkClass}>
                  <FileText aria-hidden="true" className="size-4" />
                  {current.document.label}
                </ExternalLink>
              ) : null}
            </div>
          ) : null}
        </div>

        <ul
          aria-label={`${group.label} list`}
          onKeyDown={onKeyDown}
          className="theme-scrollbar flex max-h-72 flex-col gap-1.5 overflow-y-auto overscroll-contain rounded-2xl border border-line bg-card/40 p-2 lg:max-h-[34.5rem]"
        >
          {items.map((item, itemIndex) => {
            const active = item.id === current.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  aria-current={active ? "true" : undefined}
                  onClick={() => select(item.id)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl border p-2 text-left transition",
                    active
                      ? "border-accent/50 bg-primary/15"
                      : "border-transparent hover:border-line hover:bg-white/5",
                  )}
                >
                  <span className="relative h-12 w-16 shrink-0 overflow-hidden rounded-md border border-line bg-surface">
                    <MediaImage
                      image={item.image}
                      placeholderLabel=""
                      sizes="64px"
                      objectFit="cover"
                      objectPosition="50% 20%"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="line-clamp-2 text-sm font-medium leading-snug text-ink">{item.name}</span>
                    <span className="mt-0.5 block font-mono text-[11px] text-muted">
                      {String(itemIndex + 1).padStart(2, "0")}
                      {item.date ? ` · ${item.date}` : ""}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {zoomed && current.image ? (
        <ImageLightbox
          image={current.image}
          title={current.name}
          countLabel={`${index + 1} / ${items.length}`}
          onClose={() => setZoomed(false)}
          onPrevious={items.length > 1 ? () => step(-1) : undefined}
          onNext={items.length > 1 ? () => step(1) : undefined}
        />
      ) : null}
    </div>
  );
}
