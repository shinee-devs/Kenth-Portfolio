"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef, type ReactNode } from "react";

type Range = [number, number];

/**
 * "through": progress runs while the element crosses the whole viewport.
 * "exit": progress runs while the element scrolls out of the top of the viewport.
 */
const offsets = {
  through: ["start end", "end start"],
  exit: ["start start", "end start"],
} as const;

interface ScrollEffectProps {
  children: ReactNode;
  className?: string;
  preset?: keyof typeof offsets;
  /** Each range maps scroll progress 0 to 1 onto [from, to]. */
  y?: Range;
  scale?: Range;
  opacity?: Range;
}

/** Scroll-linked parallax, scale, and fade. Does nothing for reduced-motion visitors. */
export function ScrollEffect({
  children,
  className,
  preset = "through",
  y = [0, 0],
  scale = [1, 1],
  opacity = [1, 1],
}: ScrollEffectProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: [...offsets[preset]] });

  const yValue = useTransform(scrollYProgress, [0, 1], y);
  const scaleValue = useTransform(scrollYProgress, [0, 1], scale);
  const opacityValue = useTransform(scrollYProgress, [0, 1], opacity);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={reduce ? undefined : { y: yValue, scale: scaleValue, opacity: opacityValue }}
    >
      {children}
    </motion.div>
  );
}
