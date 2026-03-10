"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { useSmoothScroll, useScrollToTopOnRouteChange } from "@/hooks/useSmoothScroll";

/**
 * Page transition variants
 * Fade and slide animation for smooth page transitions
 */
export const pageTransitionVariants: Variants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  enter: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

/**
 * Alternative slide transition variants
 * Slide from right to left
 */
export const slideTransitionVariants: Variants = {
  initial: {
    opacity: 0,
    x: 30,
  },
  enter: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  exit: {
    opacity: 0,
    x: -30,
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

/**
 * Fade only transition variants
 * Simple fade in/out animation
 */
export const fadeTransitionVariants: Variants = {
  initial: {
    opacity: 0,
  },
  enter: {
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.2,
      ease: "easeIn",
    },
  },
};

export interface PageTransitionProps {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
}

/**
 * PageTransition component
 * Wraps page content with Framer Motion animations
 * Includes smooth scroll functionality
 */
export default function PageTransition({
  children,
  className = "",
  variants = pageTransitionVariants,
}: PageTransitionProps) {
  // Initialize smooth scroll for anchor links
  useSmoothScroll();

  // Scroll to top on route change
  useScrollToTopOnRouteChange();

  return (
    <motion.div
      initial="initial"
      animate="enter"
      exit="exit"
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * PageTransitionWrapper component
 * Use this when you need a wrapper that doesn't include scroll functionality
 * Useful for nested page transitions
 */
export function PageTransitionWrapper({
  children,
  className = "",
  variants = pageTransitionVariants,
}: PageTransitionProps) {
  return (
    <motion.div
      initial="initial"
      animate="enter"
      exit="exit"
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}
