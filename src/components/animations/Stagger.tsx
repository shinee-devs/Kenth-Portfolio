"use client";

import { motion } from "motion/react";
import { useMemo, type ReactNode } from "react";
import { fadeUp, staggerContainer, viewportOnce } from "./variants";

interface StaggerProps {
  children: ReactNode;
  className?: string;
  /** "view" plays when scrolled into view; "mount" plays on page load. */
  trigger?: "view" | "mount";
  stagger?: number;
  delay?: number;
}

/** Container that reveals its StaggerItem descendants one after another. */
export function Stagger({
  children,
  className,
  trigger = "view",
  stagger = 0.08,
  delay = 0,
}: StaggerProps) {
  const variants = useMemo(() => staggerContainer(stagger, delay), [stagger, delay]);
  const play =
    trigger === "mount"
      ? { animate: "visible" }
      : { whileInView: "visible", viewport: viewportOnce };

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      {...play}
    >
      {children}
    </motion.div>
  );
}

const elements = { div: motion.div, li: motion.li } as const;

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  as?: keyof typeof elements;
}

export function StaggerItem({ children, className, as = "div" }: StaggerItemProps) {
  const Element = elements[as];
  return (
    <Element data-reveal className={className} variants={fadeUp}>
      {children}
    </Element>
  );
}
