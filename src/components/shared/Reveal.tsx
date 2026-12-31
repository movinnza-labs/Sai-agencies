"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  /** Direction the element travels from. */
  from?: "up" | "left" | "right" | "none";
  distance?: number;
  /** Render as a list item when used directly inside <ul>/<ol>. */
  as?: "div" | "li";
};

/** Scroll-triggered fade/slide-in. Runs once and respects reduced-motion settings. */
export function Reveal({ delay = 0, from = "up", distance = 28, as = "div", children, ...rest }: RevealProps) {
  const reduce = useReducedMotion();
  const offset =
    reduce || from === "none"
      ? {}
      : from === "up"
        ? { y: distance }
        : { x: from === "left" ? -distance : distance };

  const Comp = (as === "li" ? motion.li : motion.div) as typeof motion.div;

  return (
    <Comp
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Comp>
  );
}
