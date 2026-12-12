"use client";

import { motion } from "motion/react";
import { Trash2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import type { TerminalLine, TerminalScripts } from "@/lib/terminal-scripts";
import { cn } from "@/lib/cn";
import { ExternalLink } from "./ExternalLink";

interface Entry {
  id: number;
  command: string;
  lines: TerminalLine[];
}

interface TerminalProps {
  scripts: TerminalScripts;
  chips: string[];
  email: string;
  /** Shown in the title bar, e.g. "kenth@portfolio" */
  host: string;
}

const aliases: Record<string, string> = {
  about: "whoami",
  exp: "experience",
  edu: "education",
  awards: "achievements",
  certs: "certificates",
  cv: "resume",
  email: "contact",
};

/** A small, friendly terminal: type a command or tap a suggestion to learn about me. */
export function Terminal({ scripts, chips, email, host }: TerminalProps) {
  const [entries, setEntries] = useState<Entry[]>(() => [
    { id: 0, command: "whoami", lines: scripts.whoami ?? [] },
  ]);
  const [value, setValue] = useState("");
  const [recall, setRecall] = useState(-1);
  const nextId = useRef(1);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const element = log.current;
    if (element) element.scrollTop = element.scrollHeight;
  }, [entries]);

  const available = Object.keys(scripts);

  function answer(raw: string): TerminalLine[] | "clear" {
    const command = raw.trim().toLowerCase().replace(/\s+/g, " ");
    const key = aliases[command] ?? command;

    if (key === "clear") return "clear";
    if (key === "help") {
      return [
        { text: "Available commands:", tone: "accent" },
        { text: available.join("  ") + "  clear" },
        { text: "Tip: use ↑ to bring back a previous command.", tone: "muted" },
      ];
    }
    if (scripts[key]) return scripts[key];
    if (key === "hello" || key === "hi") return [{ text: "Hello, World! 👋", tone: "accent" }];
    if (key === "coffee") return [{ text: "Brewing… done. Productivity +10%. ☕" }];
    if (key.startsWith("sudo")) {
      return [
        { text: "[sudo] password for guest: ********", tone: "muted" },
        { text: "Access granted. Good taste is all the permission you need.", tone: "accent" },
        { text: `→ Say hi: ${email}`, href: `mailto:${email}` },
      ];
    }
    return [{ text: `command not found: ${raw.trim()}. Try "help".`, tone: "muted" }];
  }

  function run(raw: string) {
    if (!raw.trim()) return;
    const result = answer(raw);
    setRecall(-1);
    if (result === "clear") {
      resetConversation();
      return;
    }
    setEntries((current) => [...current, { id: nextId.current++, command: raw.trim(), lines: result }]);
  }

  function resetConversation() {
    setEntries([{ id: 0, command: "whoami", lines: scripts.whoami ?? [] }]);
    setValue("");
    setRecall(-1);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    run(value);
    setValue("");
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
    const history = entries.map((entry) => entry.command);
    if (history.length === 0) return;
    const next =
      event.key === "ArrowUp"
        ? Math.min(recall + 1, history.length - 1)
        : Math.max(recall - 1, -1);
    setRecall(next);
    setValue(next === -1 ? "" : history[history.length - 1 - next]);
  }

  const lineClass = (tone?: TerminalLine["tone"]) =>
    cn("leading-relaxed", tone === "accent" ? "text-accent" : tone === "muted" ? "text-muted" : "text-ink");

  function renderLine(line: TerminalLine) {
    if (!line.href) return line.text;
    const linkClass = "underline decoration-accent/40 underline-offset-4 transition hover:decoration-accent";
    if (line.external) {
      return (
        <ExternalLink href={line.href} className={linkClass}>
          {line.text}
        </ExternalLink>
      );
    }
    if (line.href.startsWith("/")) {
      return (
        <Link href={line.href} className={linkClass}>
          {line.text}
        </Link>
      );
    }
    return (
      <a href={line.href} download={line.download ? "" : undefined} className={linkClass}>
        {line.text}
      </a>
    );
  }

  return (
    <div className="glow-card overflow-hidden rounded-2xl border border-line bg-background/80 shadow-lift">
      <div className="flex items-center gap-3 border-b border-line bg-card/60 px-4 py-3">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-primary/60" />
          <span className="size-2.5 rounded-full bg-accent/80" />
        </span>
        <p className="font-mono text-xs text-muted">{host} ~ %</p>
        <button
          type="button"
          onClick={resetConversation}
          className="ml-auto inline-flex min-h-8 items-center gap-1.5 rounded-md border border-line px-2.5 font-mono text-[11px] text-muted transition hover:border-accent/60 hover:text-ink"
          aria-label="Clear conversation"
        >
          <Trash2 aria-hidden="true" className="size-3.5" />
          Clear conversation
        </button>
      </div>

      <div
        ref={log}
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
        tabIndex={0}
        className="h-72 overflow-y-auto px-4 py-4 font-mono text-[13px] sm:h-80 sm:px-5"
      >
        {entries.map((entry) => (
          <div key={entry.id} className="mb-4 last:mb-0">
            <p className="text-accent">
              <span aria-hidden="true" className="text-subtle">$ </span>
              {entry.command}
            </p>
            {entry.lines.map((line, index) => (
              <motion.p
                key={index}
                data-reveal
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: Math.min(index, 12) * 0.045 }}
                className={cn("break-words whitespace-pre-wrap", lineClass(line.tone))}
              >
                {renderLine(line)}
              </motion.p>
            ))}
          </div>
        ))}
      </div>

      <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-line px-4 py-3 transition-colors focus-within:bg-white/[0.04] sm:px-5">
        <span aria-hidden="true" className="font-mono text-sm text-accent">
          $
        </span>
        <label className="sr-only" htmlFor="terminal-input">
          Terminal command
        </label>
        <input
          id="terminal-input"
          ref={input}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={onKeyDown}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          placeholder='type "help"'
          className="bare-input min-w-0 flex-1 bg-transparent font-mono text-base text-ink placeholder:text-subtle sm:text-sm"
        />
        <button
          type="submit"
          className="rounded-md border border-line px-3 py-1.5 font-mono text-xs text-muted transition hover:border-accent/60 hover:text-ink"
        >
          Run
        </button>
      </form>

      <div className="flex flex-wrap gap-2 border-t border-line bg-card/30 px-4 py-3 sm:px-5">
        {chips.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => {
              run(chip);
              input.current?.focus({ preventScroll: true });
            }}
            className="rounded-md border border-line bg-white/5 px-2.5 py-1 font-mono text-xs text-muted transition hover:border-accent/60 hover:bg-primary/15 hover:text-ink"
          >
            {chip}
          </button>
        ))}
      </div>
    </div>
  );
}
