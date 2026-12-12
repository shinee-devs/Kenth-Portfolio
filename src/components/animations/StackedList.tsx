"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { createContext, useContext, useRef, type ReactNode } from "react";

const ProgressContext = createContext<MotionValue<number> | null>(null);

/** Wraps StackCard children: tracks how far the visitor has scrolled through the whole stack. */
export function StackedList({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <div ref={ref} className="relative">
      <ProgressContext.Provider value={scrollYProgress}>{children}</ProgressContext.Provider>
    </div>
  );
}

interface StackCardProps {
  index: number;
  count: number;
  children: ReactNode;
}

/** Sticks below the navbar; later cards slide over it while it shrinks a little. */
export function StackCard({ index, count, children }: StackCardProps) {
  const progress = useContext(ProgressContext);
  const fallback = useMotionValue(0);
  const reduce = useReducedMotion();
  const targetScale = 1 - (count - 1 - index) * 0.03;
  const scale = useTransform(progress ?? fallback, [index / count, 1], [1, targetScale]);

  return (
    <motion.div
      className="sticky mb-6 origin-top md:mb-10"
      style={{ top: `calc(5.5rem + ${index * 16}px)`, scale: reduce ? 1 : scale }}
    >
      {children}
    </motion.div>
  );
}
