"use client";

/**
 * Example animated component demonstrating Framer Motion usage
 * Shows how to use animation variants from the animations module
 */

import { motion, AnimatePresence } from "framer-motion";
import { fadeVariants, scaleVariants, slideLeftVariants } from "@/lib/animations";
import { useState } from "react";

interface AnimatedBoxProps {
  /**
   * Variant to use for animation
   */
  variant?: "fade" | "scale" | "slide";
  /**
   * Content to display inside the box
   */
  children?: React.ReactNode;
  /**
   * Additional CSS classes
   */
  className?: string;
  /**
   * Callback when box is clicked
   */
  onClick?: () => void;
}

/**
 * Get the animation variants based on the variant prop
 */
function getVariants(variant: AnimatedBoxProps["variant"]) {
  switch (variant) {
    case "fade":
      return fadeVariants;
    case "scale":
      return scaleVariants;
    case "slide":
      return slideLeftVariants;
    default:
      return fadeVariants;
  }
}

/**
 * AnimatedBox component
 * Demonstrates usage of Framer Motion with reusable animation variants
 */
export function AnimatedBox({
  variant = "fade",
  children = "Animated Content",
  className = "",
  onClick,
}: AnimatedBoxProps) {
  const variants = getVariants(variant);

  return (
    <motion.div
      className={`inline-block p-4 rounded-lg bg-primary text-white cursor-pointer ${className}`}
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}

/**
 * AnimatedList component
 * Demonstrates staggered animations with AnimatePresence
 */
interface AnimatedListProps {
  items: string[];
  className?: string;
}

export function AnimatedList({ items, className = "" }: AnimatedListProps) {
  const [visibleItems, setVisibleItems] = useState(items);

  const removeItem = (index: number) => {
    setVisibleItems(visibleItems.filter((_, i) => i !== index));
  };

  return (
    <ul className={`space-y-2 ${className}`}>
      <AnimatePresence mode="popLayout">
        {visibleItems.map((item, index) => (
          <motion.li
            key={item}
            className="p-3 rounded bg-secondary text-white cursor-pointer"
            variants={fadeVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            layout
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => removeItem(index)}
          >
            {item}
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

/**
 * AnimatedCounter component
 * Demonstrates number animations with motion
 */
interface AnimatedCounterProps {
  value: number;
  className?: string;
}

export function AnimatedCounter({ value, className = "" }: AnimatedCounterProps) {
  return (
    <motion.div
      className={`text-4xl font-bold text-primary ${className}`}
      key={value}
      initial={{ scale: 1.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {value}
    </motion.div>
  );
}

export default AnimatedBox;
