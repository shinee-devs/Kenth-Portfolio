"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  FileText,
  Maximize2,
  X,
} from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import type { Certification } from "@/types/portfolio";
import { ExternalLink } from "./ExternalLink";
import { MediaImage } from "./MediaImage";
import { SampleBadge } from "./Tag";

const linkClass =
  "inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent transition hover:text-ink";

const meta = (item: Certification) =>
  [item.issuer, item.date].filter(Boolean).join(" · ");

export function CertificateGallery({ items }: { items: Certification[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const viewable = useMemo(() => items.filter((item) => item.image), [items]);
  const position = viewable.findIndex((item) => item.id === openId);
  const current = position >= 0 ? viewable[position] : null;

  const close = useCallback(() => {
    setOpenId(null);
    trigger.current?.focus();
  }, []);

  const step = useCallback(
    (direction: number) => {
      setOpenId((previous) => {
        const index = viewable.findIndex((item) => item.id === previous);
        if (index < 0) return previous;
        return viewable[(index + direction + viewable.length) % viewable.length].id;
      });
    },
    [viewable],
  );

  return (
    <>
      <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <StaggerItem key={item.id} className="h-full">
            <Tile
              item={item}
              onOpen={(element) => {
                trigger.current = element;
                setOpenId(item.id);
              }}
            />
          </StaggerItem>
        ))}
      </Stagger>

      <AnimatePresence>
        {current ? (
          <Lightbox
            key="lightbox"
            item={current}
            position={position + 1}
            total={viewable.length}
            onClose={close}
            onStep={step}
          />
        ) : null}
      </AnimatePresence>
    </>
  );
}

function Tile({
  item,
  onOpen,
}: {
  item: Certification;
  onOpen: (element: HTMLElement) => void;
}) {
  const caption = (
    <div className="px-1 pb-1 pt-4">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold leading-snug tracking-tight text-ink">
          {item.name}
        </h3>
        {item.isPlaceholder ? <SampleBadge /> : null}
      </div>
      {meta(item) ? <p className="mt-1 text-sm text-muted">{meta(item)}</p> : null}
    </div>
  );

  const media = (
    <div className="relative aspect-[1.414/1] overflow-hidden rounded-xl border border-line bg-surface group-hover:[&_img]:scale-105 [&_img]:transition-transform [&_img]:duration-500 motion-reduce:[&_img]:transition-none">
      <MediaImage
        image={item.image}
        placeholderLabel="Certificate image placeholder"
        sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
        objectFit="contain"
      />
      {item.image ? (
        <span
          aria-hidden="true"
          className="absolute right-3 top-3 grid size-9 place-items-center rounded-lg bg-background/70 text-ink"
        >
          <Maximize2 className="size-4" />
        </span>
      ) : null}
    </div>
  );

  const shell =
    "group flex h-full w-full flex-col rounded-2xl border border-line bg-card/50 p-3 text-left shadow-card transition duration-300 hover:border-accent/60 hover:shadow-lift motion-safe:hover:-translate-y-1";

  if (item.image) {
    return (
      <button
        type="button"
        aria-label={`View ${item.name} certificate full size`}
        onClick={(event) => onOpen(event.currentTarget)}
        className={shell}
      >
        {media}
        {caption}
      </button>
    );
  }

  return (
    <div className={shell}>
      {media}
      {caption}
      {item.credentialUrl || item.document ? (
        <div className="mt-auto flex flex-wrap gap-x-5 px-1">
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
    </div>
  );
}

interface LightboxProps {
  item: Certification;
  position: number;
  total: number;
  onClose: () => void;
  onStep: (direction: number) => void;
}

function Lightbox({ item, position, total, onClose, onStep }: LightboxProps) {
  const panel = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeButton.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowLeft") onStep(-1);
      else if (event.key === "ArrowRight") onStep(1);
      else if (event.key === "Tab") {
        const focusable = panel.current?.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled])",
        );
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, onStep]);

  const navButton =
    "absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-background/70 text-ink transition hover:bg-primary";

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.name}, certificate ${position} of ${total}`}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-background/90 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <motion.div
        ref={panel}
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 8 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        onClick={(event) => event.stopPropagation()}
        className="relative flex max-h-full w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-line bg-card shadow-lift"
      >
        <div className="relative h-[52vh] min-h-64 w-full bg-surface sm:h-[64vh]">
          {item.image ? (
            <Image
              key={item.id}
              src={item.image.src}
              alt={item.image.alt}
              fill
              sizes="(min-width: 1024px) 896px, 100vw"
              quality={100}
              className="object-contain"
            />
          ) : null}
          {total > 1 ? (
            <>
              <button
                type="button"
                aria-label="Previous certificate"
                onClick={() => onStep(-1)}
                className={`${navButton} left-3`}
              >
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Next certificate"
                onClick={() => onStep(1)}
                className={`${navButton} right-3`}
              >
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>
            </>
          ) : null}
        </div>

        <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3 p-5">
          <div className="min-w-0">
            <h3 className="text-lg font-semibold tracking-tight text-ink">{item.name}</h3>
            {meta(item) ? <p className="mt-1 text-sm text-muted">{meta(item)}</p> : null}
            {item.credentialId ? (
              <p className="mt-1 text-sm text-muted">Credential ID: {item.credentialId}</p>
            ) : null}
          </div>
          <div className="flex flex-wrap items-center gap-x-5">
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
            <span className="text-sm text-subtle" aria-hidden="true">
              {position} / {total}
            </span>
          </div>
        </div>

        <button
          ref={closeButton}
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-3 top-3 grid size-11 place-items-center rounded-full bg-background/70 text-ink transition hover:bg-primary"
        >
          <X aria-hidden="true" className="size-5" />
        </button>
      </motion.div>
    </motion.div>
  );
}
