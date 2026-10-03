import type { Transition, Variants } from "motion/react";

export const sectionRevealVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

export const sectionRevealTransition: Transition = {
  duration: 0.45,
  ease: "easeOut",
};
