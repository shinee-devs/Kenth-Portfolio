"use client";

import { motion } from "motion/react";
import { easeOut } from "./variants";

interface MaskedHeadingProps {
  text: string;
  id?: string;
  className?: string;
  delay?: number;
}

const container = (delay: number) => ({
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: delay } },
});

const word = {
  hidden: { y: "110%" },
  visible: { y: "0%", transition: { duration: 0.8, ease: easeOut } },
};

/** H1 whose words slide up out of a mask, one after another, on page load. */
export function MaskedHeading({ text, id, className, delay = 0.15 }: MaskedHeadingProps) {
  const words = text.split(" ");

  return (
    <motion.h1
      id={id}
      className={className}
      variants={container(delay)}
      initial="hidden"
      animate="visible"
    >
      <span className="sr-only">{text}</span>
      {words.map((value, index) => (
        <span key={index} aria-hidden="true">
          <span className="-mb-[0.1em] inline-block overflow-hidden pb-[0.1em] align-bottom">
            <motion.span data-reveal className="inline-block" variants={word}>
              {value}
            </motion.span>
          </span>
          {index < words.length - 1 ? " " : null}
        </span>
      ))}
    </motion.h1>
  );
}
