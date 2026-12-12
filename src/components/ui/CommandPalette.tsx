"use client";

import { AnimatePresence, motion } from "motion/react";
import { CornerDownLeft, Search, X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";

export interface PaletteItem {
  id: string;
  label: string;
  group: string;
  href: string;
  external?: boolean;
  download?: boolean;
  keywords?: string;
}

/** Quick navigation: press Ctrl+K (or Cmd+K), type, press Enter. */
export function CommandPalette({ items }: { items: PaletteItem[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpen);
    };
  }, []);

  return (
    <AnimatePresence>
      {open ? <Dialog key="palette" items={items} onClose={() => setOpen(false)} /> : null}
    </AnimatePresence>
  );
}

function Dialog({ items, onClose }: { items: PaletteItem[]; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const router = useRouter();
  const pathname = usePathname();
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return items;
    return items.filter((item) =>
      `${item.label} ${item.group} ${item.keywords ?? ""}`.toLowerCase().includes(needle),
    );
  }, [items, query]);

  useEffect(() => {
    const trigger = document.activeElement as HTMLElement | null;
    input.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      trigger?.focus?.();
    };
  }, []);

  useEffect(() => {
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [active]);

  function run(item: PaletteItem) {
    onClose();
    if (item.external) {
      window.open(item.href, "_blank", "noopener,noreferrer");
    } else if (item.download) {
      const link = document.createElement("a");
      link.href = item.href;
      link.download = "";
      link.click();
    } else if (item.href.startsWith("mailto:")) {
      window.location.href = item.href;
    } else if (item.href.startsWith("#")) {
      if (pathname === "/") {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.querySelector(item.href)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      } else {
        router.push(`/${item.href}`);
      }
    } else {
      router.push(item.href);
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((value) => Math.min(value + 1, results.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((value) => Math.max(value - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (results[active]) run(results[active]);
    } else if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    }
  }

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-start justify-center bg-background/70 px-4 pt-[12vh] backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Quick navigation"
        initial={{ opacity: 0, y: -12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.98 }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-card shadow-lift"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search aria-hidden="true" className="size-4 shrink-0 text-subtle" />
          <input
            ref={input}
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={results[active] ? `palette-${results[active].id}` : undefined}
            aria-label="Search pages, projects, and links"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            autoComplete="off"
            spellCheck={false}
            placeholder="Jump to a section, project, or link…"
            className="bare-input h-14 min-w-0 flex-1 bg-transparent text-base text-ink placeholder:text-subtle sm:text-sm"
          />
          <button
            type="button"
            aria-label="Close quick navigation"
            onClick={onClose}
            className="hidden size-8 shrink-0 place-items-center rounded-md text-muted transition hover:bg-white/5 hover:text-ink sm:grid"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>

        <div ref={list} id="palette-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-muted">Nothing matches “{query}”.</p>
          ) : null}
          {results.map((item, index) => {
            const header = index === 0 || results[index - 1].group !== item.group;
            return (
              <div key={item.id}>
                {header ? (
                  <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                    {item.group}
                  </p>
                ) : null}
                <div
                  id={`palette-${item.id}`}
                  role="option"
                  aria-selected={index === active}
                  onMouseMove={() => setActive(index)}
                  onClick={() => run(item)}
                  className={cn(
                    "flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm",
                    index === active ? "bg-primary/20 text-ink" : "text-muted",
                  )}
                >
                  <span className="truncate">{item.label}</span>
                  {index === active ? (
                    <CornerDownLeft aria-hidden="true" className="size-3.5 shrink-0 text-accent" />
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-4 border-t border-line px-4 py-2.5 font-mono text-[10px] text-subtle">
          <span>↑↓ navigate</span>
          <span>↵ open</span>
          <span>esc close</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
