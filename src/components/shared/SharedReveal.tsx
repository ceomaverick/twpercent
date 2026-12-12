/**
 * @component SharedReveal
 * @page Shared
 * @description CSS + IntersectionObserver wrapper component for scroll-triggered reveal animations.
 * @shared true
 * @props children, direction, delay, duration
 */
"use client";

import { ReactNode } from "react";
import { useInView } from "@/hooks/useInView";

interface RevealProps {
  children?: ReactNode;
  direction?: "up" | "down" | "left" | "right";
  delay?: number;
  duration?: number;
  className?: string;
}

const getInitialTransform = (direction: RevealProps["direction"], distance: number) => {
  switch (direction) {
    case "up":
      return `translate3d(0, ${distance}px, 0)`;
    case "down":
      return `translate3d(0, -${distance}px, 0)`;
    case "left":
      return `translate3d(${distance}px, 0, 0)`;
    case "right":
      return `translate3d(-${distance}px, 0, 0)`;
    default:
      return `translate3d(0, ${distance}px, 0)`;
  }
};

export const SharedReveal = ({
  children,
  direction = "up",
  delay = 0,
  duration = 0.4,
  className = "",
}: RevealProps) => {
  const { ref, isInView } = useInView({ once: true, threshold: 0.01 });
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const distance = prefersReducedMotion ? 0 : 20;

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? "translate3d(0, 0, 0)" : getInitialTransform(direction, distance),
        transitionProperty: prefersReducedMotion ? "none" : "opacity, transform",
        transitionDuration: prefersReducedMotion ? "0s" : `${duration}s`,
        transitionDelay: prefersReducedMotion ? "0s" : `${delay}s`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      {children}
    </div>
  );
};

export default SharedReveal;
