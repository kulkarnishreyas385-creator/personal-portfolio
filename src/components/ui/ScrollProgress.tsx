"use client";

import { motion, useScroll, useSpring } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="from-accent-primary to-accent-secondary fixed top-0 right-0 left-0 z-50 h-[3px] origin-left bg-gradient-to-r"
      style={{ scaleX }}
    />
  );
}
