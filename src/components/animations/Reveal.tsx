"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { fadeUp, viewportOnce } from "./variants";

interface RevealProps {
  children: ReactNode;
  className?: string;
}

/** Fades and lifts its content into place once it scrolls into view. */
export function Reveal({ children, className }: RevealProps) {
  return (
    <motion.div
      data-reveal
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {children}
    </motion.div>
  );
}
