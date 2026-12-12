import type { Variants } from "motion/react";

/** Shared easing: quick start, soft landing. */
export const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Opacity, a rise, and a slight scale-up: transform and opacity only. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: easeOut },
  },
};

export function staggerContainer(stagger = 0.08, delay = 0): Variants {
  return {
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
}

/** Reveal once, slightly before the element is fully in view. */
export const viewportOnce = { once: true, margin: "0px 0px -80px 0px" } as const;
