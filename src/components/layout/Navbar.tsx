"use client";

import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { buttonStyles } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { useActiveSection } from "@/lib/use-active-section";
import type { NavItem } from "@/types/portfolio";

interface NavbarProps {
  items: NavItem[];
  initials: string;
  name: string;
  /** Optional call-to-action shown at the right on wide screens */
  cta?: { label: string; href: string; download?: boolean };
}

/** Hash links point at the home page when the visitor is on a detail page. */
function useToHref() {
  const pathname = usePathname();
  return (href: string) => (pathname === "/" ? href : `/${href}`);
}

export function Navbar({ items, initials, name, cta }: NavbarProps) {
  const pathname = usePathname();
  const toHref = useToHref();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const scrollSection = useActiveSection(
    items.flatMap((item) => [
      ...item.sectionIds,
      ...(item.children?.flatMap((child) => child.sectionIds) ?? []),
    ]),
  );
  const activeSection = pathname === "/" ? scrollSection : "";

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled || open
          ? "border-line bg-background/75 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href={toHref("#home")}
          aria-label={`${name}, back to top`}
          className="grid size-10 place-items-center rounded-lg bg-primary/15 text-base font-semibold text-accent transition hover:bg-primary hover:text-white"
        >
          {initials}
        </a>

        <div className="hidden items-center gap-3 md:flex">
          <ul className="flex items-center gap-1">
            {items.map((item) => {
              const isActive = item.sectionIds.includes(activeSection);
              return (
                <li key={item.href}>
                  {item.children?.length ? (
                    <ExploreDropdown
                      item={item}
                      activeSection={activeSection}
                    />
                  ) : (
                    <a
                      href={toHref(item.href)}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "relative isolate block rounded-md px-3 py-2 text-sm font-medium transition-colors",
                        isActive ? "text-accent" : "text-muted hover:text-ink",
                      )}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="nav-indicator"
                          aria-hidden="true"
                          className="absolute inset-0 -z-10 rounded-md bg-primary/15"
                          transition={{ type: "spring", stiffness: 380, damping: 34 }}
                        />
                      ) : null}
                      {item.label}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
            aria-label="Open quick search"
            title="Quick search"
            className="hidden items-center gap-2 rounded-lg border border-line bg-white/5 px-3 py-1.5 text-xs text-muted transition hover:border-accent/60 hover:text-ink lg:inline-flex"
          >
            <Search aria-hidden="true" className="size-3.5" />
            Quick jump
          </button>
          {cta ? (
            <a
              href={cta.href}
              download={cta.download ? "" : undefined}
              className={buttonStyles("primary", "hidden min-h-10 px-4 lg:inline-flex")}
            >
              {cta.label}
            </a>
          ) : null}
        </div>

        <div className="flex items-center md:hidden">
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
          aria-label="Open quick navigation"
          title="Quick search"
          className="grid size-11 place-items-center rounded-lg text-ink transition hover:bg-white/10"
        >
          <Search aria-hidden="true" className="size-5" />
        </button>
        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
          className="grid size-11 place-items-center rounded-lg text-ink transition hover:bg-white/10"
        >
          {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
        </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="border-t border-line md:hidden"
          >
            <ul className="mx-auto max-w-6xl px-5 py-3 sm:px-8">
              {items.map((item) => {
                const isActive = item.sectionIds.includes(activeSection);
                return (
                  <li key={item.href}>
                    {item.children?.length ? (
                      <ExploreDropdown
                        item={item}
                        activeSection={activeSection}
                        mobile
                        onNavigate={() => setOpen(false)}
                      />
                    ) : (
                      <a
                        href={toHref(item.href)}
                        aria-current={isActive ? "location" : undefined}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex min-h-12 items-center rounded-lg px-3 text-base font-medium transition-colors",
                          isActive ? "bg-primary/15 text-accent" : "text-ink hover:bg-white/5",
                        )}
                      >
                        {item.label}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}

function ExploreDropdown({
  item,
  activeSection,
  mobile = false,
  onNavigate,
}: {
  item: NavItem;
  activeSection: string;
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const toHref = useToHref();
  const [expanded, setExpanded] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const menuId = `nav-${mobile ? "mobile" : "desktop"}-explore`;
  const isActive = item.sectionIds.includes(activeSection);

  useEffect(() => {
    if (!expanded || mobile) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setExpanded(false);
    };
    const closeOnEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setExpanded(false);
      triggerRef.current?.focus();
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [expanded, mobile]);

  const handleTriggerKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "ArrowDown") return;
    event.preventDefault();
    setExpanded(true);
    requestAnimationFrame(() => listRef.current?.querySelector("a")?.focus());
  };

  return (
    <div
      ref={rootRef}
      className={cn("relative", mobile && "w-full")}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={expanded}
        aria-controls={menuId}
        aria-current={isActive ? "location" : undefined}
        onClick={() => setExpanded((value) => !value)}
        onKeyDown={handleTriggerKeyDown}
        className={cn(
          mobile
            ? "flex min-h-12 w-full items-center justify-between rounded-lg px-3 text-base font-medium transition-colors"
            : "relative isolate flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors",
          isActive
            ? mobile
              ? "bg-primary/15 text-accent"
              : "text-accent"
            : mobile
              ? "text-ink hover:bg-white/5"
              : "text-muted hover:text-ink",
        )}
      >
        {!mobile && isActive ? (
          <motion.span
            layoutId="nav-indicator"
            aria-hidden="true"
            className="absolute inset-0 -z-10 rounded-md bg-primary/15"
            transition={{ type: "spring", stiffness: 380, damping: 34 }}
          />
        ) : null}
        {item.label}
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "size-4 transition-transform duration-200",
            expanded && "rotate-180",
          )}
        />
      </button>

      <AnimatePresence initial={false}>
        {expanded ? (
          <motion.ul
            ref={listRef}
            id={menuId}
            initial={
              mobile
                ? { opacity: 0, height: 0, y: -4 }
                : { opacity: 0, y: -8, scale: 0.97 }
            }
            animate={
              mobile
                ? { opacity: 1, height: "auto", y: 0 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              mobile
                ? { opacity: 0, height: 0, y: -4 }
                : { opacity: 0, y: -8, scale: 0.97 }
            }
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              mobile
                ? "ml-3 overflow-hidden border-l border-line py-1 pl-3"
                : "absolute right-0 top-full z-50 mt-2 min-w-48 origin-top-right rounded-xl border border-line bg-background/95 p-2 shadow-card backdrop-blur-md",
            )}
          >
            {item.children?.map((child) => {
              const childActive = child.sectionIds.includes(activeSection);
              return (
                <li key={child.href}>
                  <a
                    href={toHref(child.href)}
                    aria-current={childActive ? "location" : undefined}
                    onClick={() => {
                      setExpanded(false);
                      onNavigate?.();
                    }}
                    className={cn(
                      "flex min-h-11 items-center rounded-md px-3 text-sm transition-colors",
                      childActive
                        ? "bg-primary/15 text-accent"
                        : "text-muted hover:bg-white/5 hover:text-ink",
                    )}
                  >
                    {child.label}
                  </a>
                </li>
              );
            })}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
