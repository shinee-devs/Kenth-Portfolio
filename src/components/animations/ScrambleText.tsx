"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

const glyphs = "01<>/_#*+";

/** Decodes into its final text, left to right, the first time it scrolls into view. */
export function ScrambleText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!inView || reduce || !node) return;

    let step = 0;
    const total = text.length * 2;
    const timer = window.setInterval(() => {
      step += 1;
      const resolved = Math.floor((step / total) * text.length);
      node.textContent = text
        .split("")
        .map((char, index) =>
          index < resolved || char === " " || char === "/"
            ? char
            : glyphs[Math.floor(Math.random() * glyphs.length)],
        )
        .join("");
      if (step >= total) {
        node.textContent = text;
        window.clearInterval(timer);
      }
    }, 32);

    return () => {
      window.clearInterval(timer);
      node.textContent = text;
    };
  }, [inView, reduce, text]);

  return (
    <>
      <span ref={ref} aria-hidden="true" className={className}>
        {text}
      </span>
      <span className="sr-only">{text}</span>
    </>
  );
}
