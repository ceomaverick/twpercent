/**
 * @component SharedReveal
 * @page Shared
 * @description Framer Motion wrapper component for scroll-triggered reveal animations.
 * @shared true
 * @props children, direction, delay, duration
 */
"use client";

import { motion, useReducedMotion, Variants } from "framer-motion";
import { ReactNode } from "react";

interface RevealProps {
  children?: ReactNode;
  direction?: "up" | "down" | "left" | "right";
  delay?: number;
  duration?: number;
  className?: string;
}

export const SharedReveal = ({
  children,
  direction = "up",
  delay = 0,
  duration = 0.4,
  className = "",
}: RevealProps) => {
  const shouldReduceMotion = useReducedMotion();
  const distance = shouldReduceMotion ? 0 : 20;

  const variants: Variants = {
    hidden: {
      opacity: 0,
      y: direction === "up" ? distance : direction === "down" ? -distance : 0,
      x: direction === "left" ? distance : direction === "right" ? -distance : 0,
      transition: {
        duration: 0.25,
        ease: "easeIn",
      },
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : duration,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default SharedReveal;


