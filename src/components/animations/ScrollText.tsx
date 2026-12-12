"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";

interface ScrollTextProps {
  text: string;
  className?: string;
}

/** Text whose words light up one by one as the visitor scrolls past it. */
export function ScrollText({ text, className }: ScrollTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.5"],
  });
  const words = text.split(" ");

  return (
    <p ref={ref} className={className}>
      {words.map((word, index) => (
        <Word
          key={index}
          progress={scrollYProgress}
          range={[index / words.length, (index + 1) / words.length]}
          animated={!reduce}
        >
          {word}
        </Word>
      ))}
    </p>
  );
}

interface WordProps {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  animated: boolean;
}

function Word({ children, progress, range, animated }: WordProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <>
      <motion.span className="inline-block" style={animated ? { opacity } : undefined}>
        {children}
      </motion.span>{" "}
    </>
  );
}
