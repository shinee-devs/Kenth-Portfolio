"use client";

import { motion, useReducedMotion, useScroll } from "motion/react";
import { useRef } from "react";

/** Vertical timeline rail that fills with color as the visitor scrolls down it. */
export function TimelineLine() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.5"],
  });

  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-line">
      <motion.div
        className="h-full w-full origin-top bg-gradient-to-b from-primary to-accent"
        style={{ scaleY: reduce ? 1 : scrollYProgress }}
      />
    </div>
  );
}
